import './FilterButtons.css'

function FilterButtons({ filters, activeFilter, onFilterChange }) {
  return (
    <div className="filter-buttons">
      {filters.map((filter) => (
        <button
          key={filter.id}
          className={`filter-button ${activeFilter === filter.id ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.id)}
        >
          {filter.label} <span className="filter-button-count">{filter.count}</span>
        </button>
      ))}
    </div>
  )
}

export default FilterButtons
