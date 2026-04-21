/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  File: ItemForm.jsx
  Description: This component displays the recipe form for creating and editing
  recipes. It uses controlled inputs, validates required and numeric fields,
  shows inline error messages, and sends valid data to the parent component.
*/

import React, { useState } from 'react'

export default function ItemForm({ initial, onSave, onCancel }) {
  // Initial form state
  const [form, setForm] = useState({
    name: initial ? initial.name : '',
    category: initial ? initial.category : '',
    cookTime: initial ? initial.cookTime : '',
    rating: initial ? initial.rating : '',
    description: initial ? initial.description : ''
  })

  // Validation error state
  const [errors, setErrors] = useState({})

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target

    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Validate one field
  function validateField(name, value) {
    let error = ''

    if (name === 'name') {
      if (!value.trim()) {
        error = 'Recipe name is required.'
      }
    }

    if (name === 'category') {
      if (!value.trim()) {
        error = 'Category is required.'
      }
    }

    if (name === 'cookTime') {
      if (value === '') {
        error = 'Cook time is required.'
      } else if (isNaN(value) || Number(value) < 1 || Number(value) > 300) {
        error = 'Cook time must be a number between 1 and 300.'
      }
    }

    if (name === 'rating') {
      if (value === '') {
        error = 'Rating is required.'
      } else if (isNaN(value) || Number(value) < 0 || Number(value) > 5) {
        error = 'Rating must be a number between 0 and 5.'
      }
    }

    return error
  }

  // Validate the whole form
  function validateForm() {
    const newErrors = {
      name: validateField('name', form.name),
      category: validateField('category', form.category),
      cookTime: validateField('cookTime', form.cookTime),
      rating: validateField('rating', form.rating)
    }

    setErrors(newErrors)

   if (
  newErrors.name ||
  newErrors.category ||
  newErrors.cookTime ||
  newErrors.rating
) {
  return false
}

return true
  }

  // Validate field on blur
  function handleBlur(e) {
    const { name, value } = e.target

    setErrors(prev => ({
      ...prev,
      [name]: validateField(name, value)
    }))
  }

  // Handle form submission
  function onSubmit(e) {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    onSave({
      name: form.name,
      category: form.category,
      cookTime: form.cookTime,
      rating: form.rating,
      description: form.description
    })
  }

  return (
    <form className="row g-3" onSubmit={onSubmit} noValidate>
      {/* Recipe name input */}
      <div className="col-md-6">
        <label htmlFor="name" className="form-label">
          Recipe Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      {/* Category input */}
      <div className="col-md-6">
        <label htmlFor="category" className="form-label">
          Category
        </label>
        <select
          id="category"
          name="category"
          className={`form-select ${errors.category ? 'is-invalid' : ''}`}
          value={form.category}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="">Select a category</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Lunch">Lunch</option>
          <option value="Dinner">Dinner</option>
          <option value="Dessert">Dessert</option>
          <option value="Snack">Snack</option>
        </select>
        {errors.category && <div className="invalid-feedback">{errors.category}</div>}
      </div>

      {/* Cook time input */}
      <div className="col-md-6">
        <label htmlFor="cookTime" className="form-label">
          Cook Time (minutes)
        </label>
        <input
          id="cookTime"
          name="cookTime"
          type="number"
          min="1"
          max="300"
          className={`form-control ${errors.cookTime ? 'is-invalid' : ''}`}
          value={form.cookTime}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.cookTime && <div className="invalid-feedback">{errors.cookTime}</div>}
      </div>

      {/* Rating input */}
      <div className="col-md-6">
        <label htmlFor="rating" className="form-label">
          Rating (0 to 5)
        </label>
        <input
          id="rating"
          name="rating"
          type="number"
          min="0"
          max="5"
          step="0.1"
          className={`form-control ${errors.rating ? 'is-invalid' : ''}`}
          value={form.rating}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.rating && <div className="invalid-feedback">{errors.rating}</div>}
      </div>

      {/* Description input */}
      <div className="col-12">
        <label htmlFor="description" className="form-label">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows="4"
          className="form-control"
          value={form.description}
          onChange={handleChange}
        />
      </div>

      {/* Form buttons */}
      <div className="col-12 d-flex gap-2">
        <button className="btn btn-primary" type="submit">
          Save
        </button>
        <button
          className="btn btn-outline-secondary"
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}