/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  Description: This component displays the recipe list page. It allows users
  to search, filter, and sort recipes, and shows the matching results using
  the reusable ItemCard component.
*/

import React, { useContext } from 'react'
import ItemCard from '../components/ItemCard'
import { ItemsContext } from '../context/ItemsContext'

export default function ListView() {
  // Get shared state and handlers from Context
  const {
    derived,
    search,
    setSearch,
    category,
    setCategory,
    minValue,
    setMinValue,
    maxValue,
    setMaxValue,
    sortKey,
    setSortKey,
    sortDir,
    setSortDir,
    categories
  } = useContext(ItemsContext)

  return (
    <div>
      {/* Search, filter, and sort controls */}
      <div className="row g-2 align-items-end mb-3">
        <div className="col-md-3">
          <label className="form-label">Search</label>
          <input
            type="text"
            className="form-control"
            placeholder="Search by recipe name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Min Rating</label>
          <input
            type="number"
            className="form-control"
            min="0"
            max="5"
            step="0.1"
            placeholder="0 - 5"
            value={minValue}
            onChange={(e) => setMinValue(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <label className="form-label">Max Cook Time</label>
          <input
            type="number"
            className="form-control"
            min="0"
            placeholder="Minutes"
            value={maxValue}
            onChange={(e) => setMaxValue(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <label className="form-label">Sort By</label>
          <select
            className="form-select"
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value)}
          >
            <option value="name">Name</option>
            <option value="rating">Rating</option>
            <option value="cookTime">Cook Time</option>
          </select>
        </div>

        <div className="col-md-1">
          <label className="form-label">Order</label>
          <select
            className="form-select"
            value={sortDir}
            onChange={(e) => setSortDir(e.target.value)}
          >
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
        </div>
      </div>

      {/* Empty state or recipe results */}
      {derived.length === 0 ? (
        <div className="alert alert-info">
          No recipes found.
        </div>
      ) : (
        <div className="row g-3">
          {derived.map(item => (
            <div className="col-md-6 col-lg-4" key={item.id}>
              <ItemCard item={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}