// Auth context: stores the logged-in user, their registrations,
// AND pushes new registrations into the global store (so organizers/admins can see them).
import { createContext, useContext, useState } from 'react';
import { addRegistration } from '../services/registrations.js';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('cv_user', null));
  const [regs, setRegs] = useState(() => read('cv_regs', []));

  const login = (u) => { setUser(u); localStorage.setItem('cv_user', JSON.stringify(u)); };
  const logout = () => { setUser(null); localStorage.removeItem('cv_user'); };

  const register = (event) => {
    // Skip if this user already registered
    if (regs.some((r) => r.id === event.id)) return;
    const paid = event.price > 0;

    // 1. Save to this user's personal list (shown in User dashboard)
    const next = [...regs, { id: event.id, paid }];
    setRegs(next);
    localStorage.setItem('cv_regs', JSON.stringify(next));

    // 2. Also push to the global store so the organizer & admin can see who registered
    if (user) {
      addRegistration({
        eventId: event.id,
        name: user.name,
        email: user.email,
        paid,
      });
    }
  };

  const homePath = { user: '/dashboard', organizer: '/organizer', admin: '/admin' };

  return <Ctx.Provider value={{ user, login, logout, regs, register, homePath }}>{children}</Ctx.Provider>;
}