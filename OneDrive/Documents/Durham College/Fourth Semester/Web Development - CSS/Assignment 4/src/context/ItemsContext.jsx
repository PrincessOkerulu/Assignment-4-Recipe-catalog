/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  File: ItemsContext.jsx
  Description: This file creates the ItemsContext and provides shared recipe
  data and functions to the rest of the application.
*/

import React, { createContext } from 'react'
import useItems from '../hooks/useItems'

// Create the shared context
export const ItemsContext = createContext(null)

// Provide shared state and actions to all child components
export function ItemsProvider({ children }) {
  const itemsData = useItems()

  return (
    <ItemsContext.Provider value={itemsData}>
      {children}
    </ItemsContext.Provider>
  )
}