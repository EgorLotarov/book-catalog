export default function Filters({ filters, setFilters, genres, totalBooks }) {
  return (
    <div className="filters">
      <div className="filter-group">
        <label>Жанр</label>
        <select
          value={filters.genre}
          onChange={e => setFilters(f => ({ ...f, genre: e.target.value }))}
        >
          {genres.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div className="filter-group">
        <label>Сортування</label>
        <select
          value={filters.sortBy}
          onChange={e => setFilters(f => ({ ...f, sortBy: e.target.value }))}
        >
          <option value="rating">За рейтингом</option>
          <option value="year">За роком видання</option>
          <option value="pages">За кількістю сторінок</option>
          <option value="title">За назвою</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Мін. рейтинг</label>
        <div className="stars-filter">
          {[1, 2, 3, 4, 5].map(star => (
            <svg
              key={star}
              viewBox="0 0 24 24"
              fill={star <= filters.minRating ? "var(--gold)" : "none"}
              stroke={star <= filters.minRating ? "var(--gold)" : "var(--gold-empty)"}
              strokeWidth="1.5"
              onClick={() => setFilters(f => ({ ...f, minRating: f.minRating === star ? 0 : star }))}
              style={{ cursor: "pointer", width: 28, height: 28 }}
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          ))}
        </div>
      </div>

      <div className="results-count">
        Знайдено: <strong>{totalBooks}</strong> книг
      </div>
    </div>
  );
}