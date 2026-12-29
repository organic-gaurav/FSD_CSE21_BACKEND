# Experiment 5: Node.js HTTP CRUD Routes (`GET`, `POST`, `PUT`, `DELETE`)

## Objective
Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests in pure Node.js using the built-in `http` module.

## Routes
- `GET /items` — Retrieve all items
- `GET /items/:id` — Retrieve a single item by ID
- `POST /items` — Create a new item (`{ "title": "...", "completed": false }`)
- `PUT /items/:id` — Update an existing item by ID
- `DELETE /items/:id` — Delete an item by ID

## How to Run
```bash
npm start
# or
node server.js
```
Server runs at `http://localhost:3005`.
