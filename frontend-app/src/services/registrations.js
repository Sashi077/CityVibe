// Global registration store + ticket encode/verify helpers.
// Stored in localStorage under 'cv_all_regs' as: [{ id, eventId, name, email, paid, date }]

import { EVENTS } from '../services/events.js';

const KEY = 'cv_all_regs';

const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? []; }
  catch { return []; }
};

const write = (regs) => localStorage.setItem(KEY, JSON.stringify(regs));

export const getAllRegistrations = () => read();

export const getRegistrationsForEvent = (eventId) =>
  read().filter((r) => r.eventId === Number(eventId));

export const getRegistrationCount = (eventId) =>
  getRegistrationsForEvent(eventId).length;

export const addRegistration = ({ eventId, name, email, paid }) => {
  const regs = read();
  if (regs.some((r) => r.eventId === Number(eventId) && r.email === email)) return regs;
  const next = [
    ...regs,
    { id: Date.now(), eventId: Number(eventId), name, email, paid, date: new Date().toISOString() },
  ];
  write(next);
  return next;
};

// ---------- Ticket (QR) helpers ----------
// Pack a registration into a base64 string that gets embedded in the QR code.
export const encodeTicket = (reg) => btoa(JSON.stringify({
  eventId: reg.eventId,
  regId: reg.id,
  name: reg.name,
  email: reg.email,
  paid: reg.paid,
}));

// Reverse: decode + look up. Returns { ok, reg, event } or { ok: false, error }.
export const verifyTicket = (payload) => {
  try {
    const data = JSON.parse(atob(payload));
    const reg = read().find(
      (r) => r.id === Number(data.regId) && r.eventId === Number(data.eventId)
    );
    if (!reg) return { ok: false, error: 'Ticket not found in registration records.' };
    const event = EVENTS.find((e) => e.id === reg.eventId);
    return { ok: true, reg, event };
  } catch {
    return { ok: false, error: 'Invalid ticket code.' };
  }
};