// Global store for organizer verification profiles.
// Stored in localStorage under 'cv_organizers' as an array of:
//   { id, yourName, email, orgName, address, orgPhone, yourPhone,
//     description, verified, verifiedAt, verifiedBy, appliedAt }

const KEY = 'cv_organizers';

const SEED = [
  {
    id: 1,
    yourName: 'Alice Tamang',
    email: 'hello@lakeside.example',
    orgName: 'Lakeside Collective',
    address: 'Lakeside Road, Pokhara-6',
    orgPhone: '+977-1-4441111',
    yourPhone: '+977-98-1111111',
    description: 'Music events — open mic nights and live bands around Lakeside.',
    verified: false, verifiedAt: null, verifiedBy: null,
    appliedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: 2,
    yourName: 'Bishnu Shrestha',
    email: 'info@bazaar.example',
    orgName: 'Old Bazaar Traders',
    address: 'Asan Tol, Kathmandu',
    orgPhone: '+977-1-4442222',
    yourPhone: '+977-98-2222222',
    description: 'Food and cultural markets — vendor association hosting carnivals.',
    verified: true,
    verifiedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    verifiedBy: 'admin',
    appliedAt: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
  {
    id: 3,
    yourName: 'Carol Gurung',
    email: 'run@riverside.example',
    orgName: 'Riverside Runners',
    address: 'Bagmati River Front, Thapathali, Kathmandu',
    orgPhone: '+977-1-4443333',
    yourPhone: '+977-98-3333333',
    description: 'Sports — community running club organizing charity runs.',
    verified: false, verifiedAt: null, verifiedBy: null,
    appliedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
];

const read = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(SEED));
      return SEED;
    }
    return JSON.parse(raw);
  } catch {
    return SEED;
  }
};

const write = (orgs) => localStorage.setItem(KEY, JSON.stringify(orgs));

export const getAllOrganizers = () => read();
export const getOrganizer = (id) => read().find((o) => o.id === Number(id));

// Add a new organizer application from the signup form.
export const addOrganizer = (profile) => {
  const orgs = read();
  if (orgs.some((o) => o.email === profile.email)) {
    return orgs.find((o) => o.email === profile.email);
  }
  const next = {
    id: Date.now(),
    yourName: profile.yourName || '',
    email: profile.email,
    orgName: profile.orgName || '',
    address: profile.address || '',
    orgPhone: profile.orgPhone || '',
    yourPhone: profile.yourPhone || '',
    description: profile.description || '',
    verified: false,
    verifiedAt: null,
    verifiedBy: null,
    appliedAt: new Date().toISOString(),
  };
  write([...orgs, next]);
  return next;
};

// Toggle verification status (called from admin dashboard).
export const setVerified = (id, verified, verifiedByEmail = 'admin') => {
  const orgs = read();
  const next = orgs.map((o) =>
    o.id === Number(id)
      ? {
          ...o,
          verified,
          verifiedAt: verified ? new Date().toISOString() : null,
          verifiedBy: verified ? verifiedByEmail : null,
        }
      : o
  );
  write(next);
  return next;
};