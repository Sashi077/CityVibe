// Reusable search/filter form used on Home and Explore pages.
// The location field is now a free-text input with autocomplete suggestions
// from the LOCATIONS array (via <datalist>).
import { useState } from 'react';
import { CATEGORIES, LOCATIONS } from '../services/events.js';

export default function SearchBar({ initial = {}, onSearch }) {
  const [f, setF] = useState({ q: '', date: 'any', location: '', category: '', ...initial });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); onSearch(f); }}>
      <div className="f">
        <label htmlFor="q">Search</label>
        <input id="q" type="search" placeholder="Event name or type"
               value={f.q} onChange={set('q')} />
      </div>

      <div className="f">
        <label htmlFor="d">Date</label>
        <select id="d" value={f.date} onChange={set('date')}>
          <option value="any">Any date</option>
          <option value="today">Today</option>
          <option value="weekend">This weekend</option>
          <option value="week">Next 7 days</option>
        </select>
      </div>

      <div className="f">
        <label htmlFor="l">Location</label>
        {/* Free-text input with suggestions from LOCATIONS via datalist */}
        <input
          id="l"
          type="text"
          list="cv-locations"
          placeholder="Type a location"
          value={f.location}
          onChange={set('location')}
        />
        <datalist id="cv-locations">
          {LOCATIONS.map((l) => <option key={l} value={l} />)}
        </datalist>
      </div>

      <div className="f">
        <label htmlFor="c">Category</label>
        <select id="c" value={f.category} onChange={set('category')}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <button className="go" type="submit">Search</button>
    </form>
  );
}