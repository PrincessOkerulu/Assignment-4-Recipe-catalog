/*
  Name: Princess Okerulu
  Assignment: Assignment 4 – Capstone SPA
  Description: This component displays a 404 message when the user visits a route that does not exist.
*/

import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFoundView() {
  return (
    <div className="text-center p-5">
      {/* 404 page message */}
      <h2>404 - Not Found</h2>
      <p className="text-muted">The page you requested does not exist.</p>

      {/* Return to home page */}
      <Link to="/" className="btn btn-primary mt-3">
        Go Home
      </Link>
    </div>
  )
}