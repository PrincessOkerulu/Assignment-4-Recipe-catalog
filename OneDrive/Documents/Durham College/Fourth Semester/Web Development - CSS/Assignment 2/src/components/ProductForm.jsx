// student name: Princess Okerulu
import React, { useEffect, useState } from 'react'

/**
 * Controlled form with inline validation.
 * Fields: name, price, stock, description.
 * - Show errors under inputs (on blur and on submit).
 * - On valid submit, call onSave(product). Parent decides create vs edit.
 * - Support Edit mode: parent provides initial values and a cancel action.
 */
export default function ProductForm({ initialValues, onSave, onCancel }) {

  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '',
    description: ''
  })

  const [errors, setErrors] = useState({})

  // If editing, preload values
  useEffect(() => {
    if (initialValues) {
      setForm({
        name: initialValues.name || '',
        price: initialValues.price || '',
        stock: initialValues.stock || '',
        description: initialValues.description || ''
      })
    }
  }, [initialValues])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  function validateField(name, value) {
    let error = ''

    if (name === 'name') {
      if (!value.trim()) {
        error = 'Product name is required.'
      }
    }

    if (name === 'price') {
      if (!value.trim()) {
        error = 'Price is required.'
      } else if (isNaN(value) || Number(value) < 0) {
        error = 'Price must be a number ≥ 0.'
      } else if (!/^\d+(\.\d{1,2})?$/.test(value)) {
        error = 'Max two decimal places allowed.'
      }
    }

    if (name === 'stock') {
      if (!value.trim()) {
        error = 'Stock is required.'
      } else if (!Number.isInteger(Number(value)) || Number(value) < 0) {
        error = 'Stock must be an integer ≥ 0.'
      }
    }

    if (name === 'description') {
      if (!value.trim()) {
        error = 'Description is required.'
      }
    }

    return error
  }

  function handleBlur(e) {
    const { name, value } = e.target
    const error = validateField(name, value)

    setErrors(prev => ({
      ...prev,
      [name]: error
    }))
  }

  function validateForm() {
    const newErrors = {}

    Object.keys(form).forEach(key => {
      const error = validateField(key, form[key])
      if (error) {
        newErrors[key] = error
      }
    })

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!validateForm()) return

    const normalizedProduct = {
      name: form.name.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      description: form.description.trim()
    }

    onSave(normalizedProduct)
  }

  return (
    <form className="row g-3" onSubmit={handleSubmit} noValidate>

      <div className="col-md-6">
        <label className="form-label">Product Name</label>
        <input
          type="text"
          name="name"
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.name && (
          <div className="invalid-feedback">
            {errors.name}
          </div>
        )}
      </div>

      <div className="col-md-3">
        <label className="form-label">Price</label>
        <input
          type="text"
          name="price"
          className={`form-control ${errors.price ? 'is-invalid' : ''}`}
          value={form.price}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.price && (
          <div className="invalid-feedback">
            {errors.price}
          </div>
        )}
        <div className="form-text">Format: 12.34</div>
      </div>

      <div className="col-md-3">
        <label className="form-label">Stock</label>
        <input
          type="text"
          name="stock"
          className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
          value={form.stock}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.stock && (
          <div className="invalid-feedback">
            {errors.stock}
          </div>
        )}
      </div>

      <div className="col-12">
        <label className="form-label">Description</label>
        <textarea
          name="description"
          className={`form-control ${errors.description ? 'is-invalid' : ''}`}
          rows="3"
          value={form.description}
          onChange={handleChange}
          onBlur={handleBlur}
        ></textarea>
        {errors.description && (
          <div className="invalid-feedback">
            {errors.description}
          </div>
        )}
      </div>

      <div className="col-12 d-flex gap-2">
        <button className="btn btn-primary" type="submit">
          Save
        </button>

        {initialValues && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>

    </form>
  )
}
