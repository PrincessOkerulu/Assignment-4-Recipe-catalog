// student name: Princess Okerulu
import React from 'react'

/**
 * Toolbar with:
 * - Search input (filters by name as user types)
 * - Sort dropdown (name A–Z/Z–A, price low–high/high–low)
 * - Toggle button to show/hide the form
 *
 * Receive props for current values and onChange handlers.
 */
export default function Toolbar({
  query,
  setQuery,
  sortKey,
  setSortKey,
  sortDir,
  setSortDir,
  showForm,
  setShowForm
}) {
  return (
    <div className="d-flex flex-column flex-md-row gap-2 align-items-md-center mb-3">
      
      {/* Search */}
      <input
        type="text"
        className="form-control"
        placeholder="Search by name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {/* Sort Key */}
      <select
        className="form-select"
        value={sortKey}
        onChange={(e) => setSortKey(e.target.value)}
      >
        <option value="name">Sort by Name</option>
        <option value="price">Sort by Price</option>
      </select>

      {/* Sort Direction */}
      <select
        className="form-select"
        value={sortDir}
        onChange={(e) => setSortDir(e.target.value)}
      >
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>

      {/* Toggle Form */}
      <button
        className="btn btn-outline-primary"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? 'Hide Form' : 'Show Form'}
      </button>

    </div>
  )
}
