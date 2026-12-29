/**
 * Experiment 5: Create routes that handle GET, POST, PUT, and DELETE in Node.js (core http module).
 */
const http = require("http");

const PORT = process.env.PORT || 3005;

let nextId = 3;
const items = [
  { id: 1, title: "Learn Node.js Events", completed: true },
  { id: 2, title: "Build HTTP CRUD Routes", completed: false },
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload, null, 2));
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
      if (body.length > 1e6) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      if (!body.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const method = req.method;

  // Root endpoint
  if (pathname === "/" && method === "GET") {
    return sendJson(res, 200, {
      message: "Experiment 5: Node.js HTTP CRUD Routes",
      endpoints: [
        "GET /items",
        "GET /items/:id",
        "POST /items",
        "PUT /items/:id",
        "DELETE /items/:id",
      ],
    });
  }

  // Collection route: /items
  if (pathname === "/items") {
    if (method === "GET") {
      return sendJson(res, 200, items);
    }

    if (method === "POST") {
      try {
        const body = await parseJsonBody(req);
        if (!body.title || typeof body.title !== "string") {
          return sendJson(res, 400, { error: "Field 'title' (string) is required" });
        }

        const newItem = {
          id: nextId++,
          title: body.title.trim(),
          completed: Boolean(body.completed),
        };
        items.push(newItem);
        return sendJson(res, 201, newItem);
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }
    }

    res.setHeader("Allow", "GET, POST");
    return sendJson(res, 405, { error: `Method ${method} not allowed on /items` });
  }

  // Item route: /items/:id
  const itemMatch = pathname.match(/^\/items\/(\d+)$/);
  if (itemMatch) {
    const id = Number(itemMatch[1]);
    const index = items.findIndex((item) => item.id === id);

    if (method === "GET") {
      if (index === -1) {
        return sendJson(res, 404, { error: "Item not found" });
      }
      return sendJson(res, 200, items[index]);
    }

    if (method === "PUT") {
      if (index === -1) {
        return sendJson(res, 404, { error: "Item not found" });
      }
      try {
        const body = await parseJsonBody(req);
        items[index] = {
          ...items[index],
          title: typeof body.title === "string" ? body.title.trim() : items[index].title,
          completed:
            typeof body.completed === "boolean" ? body.completed : items[index].completed,
        };
        return sendJson(res, 200, items[index]);
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }
    }

    if (method === "DELETE") {
      if (index === -1) {
        return sendJson(res, 404, { error: "Item not found" });
      }
      const [deleted] = items.splice(index, 1);
      return sendJson(res, 200, { message: "Item deleted", deleted });
    }

    res.setHeader("Allow", "GET, PUT, DELETE");
    return sendJson(res, 405, { error: `Method ${method} not allowed on ${pathname}` });
  }

  return sendJson(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Experiment 5 Node.js CRUD server running at http://localhost:${PORT}`);
});
