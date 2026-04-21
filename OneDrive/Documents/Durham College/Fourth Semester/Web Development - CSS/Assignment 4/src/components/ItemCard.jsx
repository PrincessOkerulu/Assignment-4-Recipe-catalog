/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  Description: This component displays a single recipe in card format.
  It shows recipe information and provides buttons to view, edit, or delete
  the selected recipe.
*/

import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ItemsContext } from '../context/ItemsContext'

export default function ItemCard({ item }) {
  // Get the delete function from Context
  const { deleteItem } = useContext(ItemsContext)

  // Ask for confirmation before deleting a recipe
  function handleDelete() {
    const confirmed = window.confirm(`Delete "${item.name}"?`)

    if (!confirmed) return

    deleteItem(item.id)
  }

  return (
    <div className="card h-100">
      {/* Recipe details */}
      <div className="card-body">
        <h3 className="h5 card-title">{item.name}</h3>
        <p className="mb-2">
          <span className="fw-semibold">Category:</span> {item.category}
        </p>
        <p className="mb-2">
          <span className="fw-semibold">Cook Time:</span> {item.cookTime} minutes
        </p>
        <p className="mb-2">
          <span className="fw-semibold">Rating:</span> {item.rating}
        </p>
        <p className="card-text text-muted mb-0">{item.description}</p>
      </div>

      {/* Card action buttons */}
      <div className="card-footer d-flex justify-content-end gap-2">
        <Link to={`/item/${item.id}`} className="btn btn-sm btn-outline-secondary">
          View
        </Link>
        <Link to={`/edit/${item.id}`} className="btn btn-sm btn-outline-primary">
          Edit
        </Link>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  )
}