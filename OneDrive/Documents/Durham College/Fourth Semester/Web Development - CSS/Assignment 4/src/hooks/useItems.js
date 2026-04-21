/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  File: useItems.js
  Description: This custom hook manages recipe data, filtering, sorting,
  and localStorage persistence for the Recipe Catalog application.
*/

import { useEffect, useMemo, useState } from 'react'

// localStorage key
const STORAGE_KEY = 'recipe_catalog_items'

// starter recipe data
const starterItems = [
  {
    id: '1',
    name: 'Jollof Rice',
    category: 'Dinner',
    cookTime: 60,
    rating: 4.8,
    description: 'A flavorful tomato-based rice dish cooked with spices.'
  },
  {
    id: '2',
    name: 'Pancakes',
    category: 'Breakfast',
    cookTime: 20,
    rating: 4.3,
    description: 'Soft and fluffy pancakes served with syrup.'
  },
  {
    id: '3',
    name: 'Caesar Salad',
    category: 'Lunch',
    cookTime: 15,
    rating: 4.1,
    description: 'Fresh salad with lettuce, croutons, and Caesar dressing.'
  }
]

export default function useItems() {
  // recipe list state
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)

      if (!raw) {
        return starterItems
      }

      const parsed = JSON.parse(raw)

      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }

      return starterItems
    } catch (error) {
      console.error('Failed to load items from localStorage:', error)
      return starterItems
    }
  })

  // filter and sort state
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sortKey, setSortKey] = useState('name')
  const [sortDir, setSortDir] = useState('asc')
  const [minValue, setMinValue] = useState('')
  const [maxValue, setMaxValue] = useState('')

  // save items to localStorage whenever items change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch (error) {
      console.error('Failed to save items to localStorage:', error)
    }
  }, [items])

  // add a new recipe
  function addItem(data) {
    const newItem = {
      id: Date.now().toString(),
      name: data.name.trim(),
      category: data.category.trim(),
      cookTime: Number(data.cookTime),
      rating: Number(data.rating),
      description: data.description.trim()
    }

    setItems(prev => [...prev, newItem])
  }

  // update an existing recipe
  function updateItem(id, patch) {
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              ...patch,
              name: patch.name.trim(),
              category: patch.category.trim(),
              cookTime: Number(patch.cookTime),
              rating: Number(patch.rating),
              description: patch.description.trim()
            }
          : item
      )
    )
  }

  // delete a recipe
  function deleteItem(id) {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  // get unique recipe categories
  const categories = useMemo(() => {
    return [...new Set(items.map(item => item.category))].sort()
  }, [items])

  // apply search, filters, and sorting
  const derived = useMemo(() => {
    let result = [...items]

    if (search.trim()) {
      const term = search.toLowerCase()
      result = result.filter(item => item.name.toLowerCase().includes(term))
    }

    if (category) {
      result = result.filter(item => item.category === category)
    }

    if (minValue !== '') {
      result = result.filter(item => item.rating >= Number(minValue))
    }

    if (maxValue !== '') {
      result = result.filter(item => item.cookTime <= Number(maxValue))
    }

    result.sort((a, b) => {
      let comparison = 0

      if (sortKey === 'name') {
        comparison = a.name.localeCompare(b.name)
      } else {
        comparison = Number(a[sortKey]) - Number(b[sortKey])
      }

      if (sortDir === 'asc') {
        return comparison
      } else {
        return -comparison
      }
    })

    return result
  }, [items, search, category, minValue, maxValue, sortKey, sortDir])

  return {
    items,
    setItems,
    search,
    setSearch,
    category,
    setCategory,
    sortKey,
    setSortKey,
    sortDir,
    setSortDir,
    minValue,
    setMinValue,
    maxValue,
    setMaxValue,
    categories,
    derived,
    addItem,
    updateItem,
    deleteItem
  }
}