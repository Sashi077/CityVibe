// Sample event data + helper functions.
// TODO: replace getEvents / getEvent / filterEvents with fetch() calls
// to the Express backend once it's ready.
const day = (n) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };

export const CATEGORIES = ['Music', 'Festival', 'Sports', 'Food', 'Art', 'Workshop'];
export const LOCATIONS = ['Riverside Park', 'Lakeside Café', 'City Sports Hall', 'Old Bazaar', 'Town Square', 'City Hall'];

// Per-category gradient used on the event artwork
export const GRADIENTS = {
  Music: 'linear-gradient(135deg,#7b2cff,#ff4d8d)',
  Festival: 'linear-gradient(135deg,#ff8a00,#e52e71)',
  Sports: 'linear-gradient(135deg,#0bb07b,#0a5c8f)',
  Food: 'linear-gradient(135deg,#f6b73c,#e4572e)',
  Art: 'linear-gradient(135deg,#00b4d8,#5a44e0)',
  Workshop: 'linear-gradient(135deg,#3d2cb0,#16122e)',
};

// Raw rows: [id, title, category, location, dayOffset, time, price, description]
const raw = [
  [1, 'Citywide Art Festival', 'Festival', 'Riverside Park', 0, '4:00 PM', 0, 'Three days of exhibitions, live performances and a handmade crafts market.'],
  [2, 'Lakeside Open Mic Night', 'Music', 'Lakeside Café', 1, '7:00 PM', 300, 'Local bands and solo artists take the stage.'],
  [3, 'Inter-College Futsal Cup', 'Sports', 'City Sports Hall', 2, '9:00 AM', 0, 'Sixteen teams, one trophy. Free entry for spectators.'],
  [4, 'Street Food Carnival', 'Food', 'Old Bazaar', 2, '12:00 PM', 150, 'Over 40 local vendors with live cooking demos.'],
  [5, 'Open-Air Cinema Night', 'Art', 'Town Square', 3, '6:30 PM', 200, 'A classic film under the stars. Bring a blanket.'],
  [6, 'Intro to Web Design', 'Workshop', 'City Hall', 4, '10:00 AM', 500, 'A hands-on beginner workshop. Laptops required.'],
  [7, 'Sunrise Charity Run', 'Sports', 'Riverside Park', 6, '6:00 AM', 0, 'A 5 km community run supporting local schools.'],
  [8, 'Indie Music Festival', 'Music', 'Town Square', 9, '3:00 PM', 800, 'Six acts across two stages with food stalls.'],
  [9, 'Photography Walk', 'Art', 'Old Bazaar', 0, '5:00 PM', 0, 'Guided golden-hour walk through the old town.'],
];

// Convert raw rows into proper event objects (with computed Date)
export const EVENTS = raw.map(([id, title, category, location, offset, time, price, description]) => ({
  id, title, category, location, offset, time, price, description, date: day(offset),
}));

export const getEvents = () => EVENTS;
export const getEvent = (id) => EVENTS.find((e) => e.id === Number(id));
// Format date like "12 Nov"
export const fmtDate = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
export const isWeekend = (d) => d.getDay() === 0 || d.getDay() === 6;

// Apply the user's search/filter selections to the EVENTS list.
export function filterEvents({ q = '', date = 'any', location = '', category = '' }) {
  const s = q.trim().toLowerCase();
  const loc = location.trim().toLowerCase();
  return EVENTS.filter((e) =>
    (!s || (e.title + e.category + e.location).toLowerCase().includes(s)) &&
    (!loc || e.location.toLowerCase().includes(loc)) &&    // ← substring match
    (!category || e.category === category) &&
    (date === 'any' ||
      (date === 'today' && e.offset === 0) ||
      (date === 'tomorrow' && e.offset === 1) ||
      (date === 'weekend' && isWeekend(e.date) && e.offset <= 7) ||
      (date === 'week' && e.offset <= 7))
  );
}