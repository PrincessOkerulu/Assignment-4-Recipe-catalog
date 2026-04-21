/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  Description: This component displays the home page of the Recipe Catalog app.
  It introduces the application and provides navigation buttons to view recipes
  or add a new recipe.
*/

import React from 'react'
import { Link } from 'react-router-dom'

export default function HomeView() {
  return (
    <div className="p-4 bg-light rounded">
      {/* Home page heading */}
      <h2 className="h4 mb-3">Welcome to Recipe Catalog</h2>

      {/* App description */}
      <p>
        Recipe Catalog is a simple single-page app for storing and managing recipes.
        You can browse recipes, search and filter them, and add your own new recipes.
      </p>

      {/* Description of recipe fields */}
      <p className="mb-4">
        Each recipe includes a name, category, cook time, rating, and description.
      </p>

      {/* Navigation buttons */}
      <div className="d-flex gap-2">
        <Link to="/list" className="btn btn-outline-secondary">
          View Recipes
        </Link>
        <Link to="/new" className="btn btn-primary">
          Add Recipe
        </Link>
      </div>
    </div>
  )
}