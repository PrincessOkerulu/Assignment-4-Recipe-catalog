/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  File: main.jsx
  Description: This file is the entry point of the Recipe Catalog application.
  It renders the app, applies Bootstrap styling, sets up HashRouter, and wraps
  the application with the ItemsProvider for shared state management.
*/

import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'
import { ItemsProvider } from './context/ItemsContext.jsx'

const root = document.getElementById('root')

createRoot(root).render(
  <React.StrictMode>
    <HashRouter>
      <ItemsProvider>
        <App />
      </ItemsProvider>
    </HashRouter>
  </React.StrictMode>
)