// Explore page: search + filter chips + result grid.
// Filter state lives in the URL (search params), so users can share/bookmark a filtered view.
import { useSearchParams } from 'react-router-dom';
import SearchBar from "../components/SearchBar.jsx";
import EventCard from '../components/EventCard.jsx';
import { filterEvents, CATEGORIES } from '../services/events.js';

// Quick date-filter chips
const QUICK = [
  ['any', 'All dates'],
  ['today', 'Today'],
  ['tomorrow', 'Tomorrow'],
  ['weekend', 'This weekend'],
  ['week', 'This week'],
];

export default function ExploreEvents() {
  const [params, setParams] = useSearchParams();

  // Read current filter values from the URL
  const f = {
    q: params.get('q') || '',
    date: params.get('date') || 'any',
    location: params.get('location') || '',
    category: params.get('category') || '',
  };

  // Write a new filter set back into the URL (drop empty values)
  const update = (next) =>
    setParams(Object.fromEntries(
      Object.entries(next).filter(([, v]) => v && v !== 'any')
    ));

  // Compute the filtered list
  const list = filterEvents(f);

  return (
    <main className="wrap page">
      <h1 className="h1">Explore events</h1>

      {/* key on params string → forces remount so initial values refresh on URL change */}
      <SearchBar key={params.toString()} initial={f} onSearch={update} />

      {/* Quick date chips */}
      <div className="chips">
        {QUICK.map(([k, label]) => (
          <button
            key={k}
            className="chip"
            aria-pressed={f.date === k}
            onClick={() => update({ ...f, date: k })}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Category pills */}
      <div className="cats">
        {['', ...CATEGORIES].map((c) => (
          <button
            key={c}
            className="cat"
            aria-pressed={f.category === c}
            onClick={() => update({ ...f, category: c })}
          >
            {c || 'All'}
          </button>
        ))}
      </div>

      {/* Result count */}
      <h2 className="count">
        {list.length} event{list.length === 1 ? '' : 's'} found
      </h2>

      {/* Results grid (or empty-state message) */}
      <div className="grid">
        {list.length
          ? list.map((e) => <EventCard key={e.id} event={e} />)
          : <p className="empty">No events match these filters. Try another date or category.</p>}
      </div>
    </main>
  );
}