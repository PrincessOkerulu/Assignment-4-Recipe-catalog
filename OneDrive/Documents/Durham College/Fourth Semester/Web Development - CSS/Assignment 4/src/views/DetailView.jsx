/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  Description: This component displays the full details of one selected recipe.
  It uses the recipe id from the URL to find the correct item and shows a
  message if the recipe cannot be found.
*/

import React, { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ItemsContext } from '../context/ItemsContext'

export default function DetailView() {
  // Get the recipe id from the URL and the recipe list from Context
  const { id } = useParams()
  const { items } = useContext(ItemsContext)

  // Find the matching recipe
  const item = items.find(recipe => recipe.id === id)

  // Show a warning if the recipe does not exist
  if (!item) {
    return (
      <div>
        <div className="mb-3">
          <Link className="btn btn-sm btn-outline-secondary" to="/list">
            ← Back to list
          </Link>
        </div>
        <div className="alert alert-warning">Recipe not found.</div>
      </div>
    )
  }

  return (
    <div>
      {/* Navigation buttons */}
      <div className="mb-3 d-flex gap-2">
        <Link className="btn btn-sm btn-outline-secondary" to="/list">
           Back to list
        </Link>
        <Link className="btn btn-sm btn-outline-primary" to={`/edit/${item.id}`}>
          Edit
        </Link>
      </div>

      {/* Recipe detail card */}
      <div className="card">
        <div className="card-body">
          <h2 className="h4 mb-3">{item.name}</h2>
          <p>
            <span className="fw-semibold">Category:</span> {item.category}
          </p>
          <p>
            <span className="fw-semibold">Cook Time:</span> {item.cookTime} minutes
          </p>
          <p>
            <span className="fw-semibold">Rating:</span> {item.rating}
          </p>
          <p className="mb-0">
            <span className="fw-semibold">Description:</span>{' '}
            {item.description || 'No description provided.'}
          </p>
        </div>
      </div>
    </div>
  )
}