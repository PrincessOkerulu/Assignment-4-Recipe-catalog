// student name: Princess Okerulu
import React, { useEffect, useMemo, useState } from 'react'
import Toolbar from './components/Toolbar'
import Message from './components/Message'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'

/**
 * Shell-only app. Students must implement:
 * - localStorage read/write with try/catch (see storage.js)
 * - create, edit, delete flows
 * - search & sort (in memory)
 * - confirmation banners that auto-dismiss
 */

const STORAGE_KEY = 'products_v1'

export default function App() {
  // Products
  const [products, setProducts] = useState([])

  // UI
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  // Toolbar
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState('name')
  const [sortDir, setSortDir] = useState('asc')

  // Banners
  const [banner, setBanner] = useState(null)

  // Load from localStorage safely
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return

      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        setProducts(parsed)
      } else {
        throw new Error('Malformed data')
      }
    } catch (err) {
      console.error('Storage read error:', err)
      setBanner({ type: 'danger', text: 'Storage corrupted. Reset recommended.' })
    }
  }, [])

  // Persist safely
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
    } catch (err) {
      console.error('Storage write error:', err)
      setBanner({ type: 'danger', text: 'Failed to save to storage.' })
    }
  }, [products])

  // Derived list (filter + sort)
  const visible = useMemo(() => {
    let filtered = products.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase())
    )

    filtered.sort((a, b) => {
      let compare = 0

      if (sortKey === 'name') {
        compare = a.name.localeCompare(b.name)
      } else if (sortKey === 'price') {
        compare = a.price - b.price
      }

      return sortDir === 'asc' ? compare : -compare
    })

    return filtered
  }, [products, query, sortKey, sortDir])

  // Auto-dismiss banner
  useEffect(() => {
    if (banner) {
      const timer = setTimeout(() => setBanner(null), 2000)
      return () => clearTimeout(timer)
    }
  }, [banner])

  function handleSave(product) {
    if (editingId) {
      // Update
      setProducts(prev =>
        prev.map(p => (p.id === editingId ? { ...product, id: editingId } : p))
      )
      setBanner({ type: 'success', text: 'Product updated successfully.' })
    } else {
      // Create
      const newProduct = { ...product, id: Date.now().toString() }
      setProducts(prev => [...prev, newProduct])
      setBanner({ type: 'success', text: 'Product created successfully.' })
    }

    setEditingId(null)
    setShowForm(false)
  }

  function handleDelete(id) {
    setProducts(prev => prev.filter(p => p.id !== id))
    setBanner({ type: 'success', text: 'Product deleted.' })
  }

  function handleResetStorage() {
    try {
      localStorage.removeItem(STORAGE_KEY)
      setProducts([])
      setBanner({ type: 'success', text: 'Storage cleared.' })
    } catch (err) {
      setBanner({ type: 'danger', text: 'Failed to clear storage.' })
    }
  }

  function startEdit(id) {
    setEditingId(id)
    setShowForm(true)
  }

  function startCreate() {
    setEditingId(null)
    setShowForm(true)
  }

  const editingProduct = products.find(p => p.id === editingId) || null

  return (
    <div className="container py-3">
      <header className="mb-3 d-flex justify-content-between align-items-center">
        <h1 className="h3 m-0">Product Manager</h1>

        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={handleResetStorage}
        >
          Reset Storage
        </button>
      </header>

      <Toolbar
        query={query}
        setQuery={setQuery}
        sortKey={sortKey}
        setSortKey={setSortKey}
        sortDir={sortDir}
        setSortDir={setSortDir}
        showForm={showForm}
        setShowForm={setShowForm}
      />

      {banner && <Message type={banner.type} text={banner.text} />}

      {showForm ? (
        <div className="mb-3">
          <ProductForm
            initialValues={editingProduct}
            onSave={handleSave}
            onCancel={() => {
              setShowForm(false)
              setEditingId(null)
            }}
          />
        </div>
      ) : (
        <div className="mb-3">
          <button className="btn btn-primary" onClick={startCreate}>
            Add Product
          </button>
        </div>
      )}

      <ProductList
        products={visible}
        onEdit={startEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}