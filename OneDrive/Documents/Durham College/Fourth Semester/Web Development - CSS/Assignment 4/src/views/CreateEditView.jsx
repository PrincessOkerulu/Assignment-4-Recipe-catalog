/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  File: CreateEditView.jsx
  Description: This component handles both creating a new recipe and editing an
  existing recipe. It loads the correct recipe when editing and sends form data
  to the appropriate add or update function.
*/

import React, { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ItemForm from '../components/ItemForm'
import { ItemsContext } from '../context/ItemsContext'

export default function CreateEditView() {
  // Get the route id, navigation function, and shared recipe actions
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, addItem, updateItem } = useContext(ItemsContext)

  // Find the existing recipe if the page is in edit mode
  const existingItem = id ? items.find(item => item.id === id) : null

  // Save either a new recipe or an updated recipe
  function handleSave(data) {
    if (id) {
      updateItem(id, data)
    } else {
      addItem(data)
    }

    navigate('/list')
  }

  // Show message if the recipe does not exist
  if (id && !existingItem) {
    return (
      <div className="alert alert-warning">
        Recipe not found.
      </div>
    )
  }

  return (
    <div>
      {/* Page heading changes based on create or edit mode */}
      <h2 className="h5 mb-3">{id ? 'Edit Recipe' : 'Add Recipe'}</h2>

      {/* Reusable recipe form */}
      <ItemForm
        initial={existingItem}
        onSave={handleSave}
        onCancel={() => navigate(-1)}
      />
    </div>
  )
}