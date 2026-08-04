# Day 4 Notes - REST APIs & Fetch

## What is an API?

API (Application Programming Interface) is a bridge that allows two applications to communicate.

Example:

Frontend
↓

Backend
↓

Database

The frontend never talks directly to the database.

----------------------------------------

## REST API

REST is a standard way of designing APIs.

Common HTTP Methods:

GET     → Read Data

POST    → Create Data

PUT     → Replace Data

PATCH   → Update Part of Data

DELETE  → Delete Data

----------------------------------------

## HTTP Status Codes

200 → Success

201 → Created

400 → Bad Request

401 → Unauthorized

403 → Forbidden

404 → Not Found

500 → Internal Server Error

----------------------------------------

## Fetch API

fetch() is JavaScript's built-in function used to call APIs.

Example:

fetch("/products")

↓

Backend

↓

Returns JSON

↓

Display on Screen

----------------------------------------

## Async / Await

Makes asynchronous code easier to read.

Instead of using multiple .then() calls, async/await lets us write code that looks sequential.

----------------------------------------

## Real Project Example (LaunchPilot)

User clicks "Generate Project"

↓

Frontend sends POST request

↓

FastAPI receives request

↓

Gemini AI generates result

↓

Backend returns JSON

↓

React updates the UI

----------------------------------------

Today's Key Learning

React does NOT access the database directly.

React → API → Backend → Database

This is how almost every modern web application works.
