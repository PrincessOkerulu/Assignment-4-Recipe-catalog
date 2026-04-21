/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  Description: This file defines the main application routes for the Recipe Catalog app.
  It connects the layout, home page, list page, detail page, create/edit page, and 404 page.
*/

import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import HomeView from './views/HomeView'
import ListView from './views/ListView'
import DetailView from './views/DetailView'
import CreateEditView from './views/CreateEditView'
import NotFoundView from './views/NotFoundView'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomeView />} />
        <Route path="list" element={<ListView />} />
        <Route path="item/:id" element={<DetailView />} />
        <Route path="new" element={<CreateEditView />} />
        <Route path="edit/:id" element={<CreateEditView />} />
        <Route path="*" element={<NotFoundView />} />
      </Route>
    </Routes>
  )
}