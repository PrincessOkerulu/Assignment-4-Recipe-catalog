# Recipe Catalog

Recipe Catalog is a React single page application built for Assignment 4.  
It allows users to create, view, edit, delete, search, filter, and sort recipe records.  
The app uses React Router, Context API, a custom hook, and localStorage for persistent client side data.

# Project Overview

This project was created to demonstrate:

multi-route navigation
shared state with Context API
custom hooks
controlled forms with validation
dynamic filtering and sorting
localStorage persistence
GitHub Pages compatible routing with HashRouter

## Features

Home page with app introduction
List page with:

  search by recipe name
  category filter
  minimum rating filter
  maximum cook time filter
  sorting by name, rating, or cook time
  ascending and descending order
Detail page for each recipe
Create recipe form
Edit recipe form
Delete recipe
404 fallback page
Persistent data using localStorage

## Routing Map

 = Home page
 list = Recipe list
 item/:id = Recipe detail page
 new = Create new recipe
 edit/:id = Edit existing recipe
 * = 404 page

## Data Model

Each recipe record includes:

  id: "string",
  name: "string",
  category: "string",
  cookTime: number,
  rating: number,
  description: "string"


## Storage Key Used

recipe_catalog_items

## Technology Used

React
React Router v6
Context API
Custom Hook
Bootstrap 5
localStorage
Vite

## Setup Instructions

```bash
npm install
npm run dev

## Live URL

https://princessokerulu.github.io/Assignment-4-Recipe-catalog

## GitHub Repository

https://github.com/PrincessOkerulu/Assignment-4-Recipe-catalog