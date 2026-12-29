# Experiment 3: Basic HTTP Server

## Objective
Create a basic HTTP server using `http.createServer()` that responds with `"Hello World"` along with HTTP headers and status code.

## Endpoints
- `GET /` — Returns status `200 OK`, custom response headers (`Content-Type`, `X-Powered-By`, `X-Experiment`, `Cache-Control`), and body `"Hello World"`.
- `GET /headers` — Returns JSON showing the status code, response headers, and incoming request headers.

## How to Run
```bash
npm start
# or
node server.js
```
Server runs on `http://localhost:3003` (override with `PORT` environment variable).
