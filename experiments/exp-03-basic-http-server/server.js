/**
 * Experiment 3: Basic HTTP server using http.createServer().
 * Responds with "Hello World" and sets custom headers and HTTP status code.
 */
const http = require("http");

const PORT = process.env.PORT || 3003;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    const responseHeaders = {
      "Content-Type": "text/plain",
      "X-Powered-By": "Node.js-HTTP",
      "X-Experiment": "Experiment-03-Basic-HTTP-Server",
      "Cache-Control": "no-cache",
    };

    res.writeHead(200, responseHeaders);
    res.end("Hello World");
    return;
  }

  if (req.method === "GET" && req.url === "/headers") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.setHeader("X-Experiment", "Experiment-03-Basic-HTTP-Server");

    res.end(
      JSON.stringify(
        {
          message: "Hello World",
          statusCode: res.statusCode,
          responseHeaders: res.getHeaders(),
          requestHeaders: req.headers,
        },
        null,
        2
      )
    );
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 Not Found");
});

server.listen(PORT, () => {
  console.log(`Experiment 3 HTTP server listening at http://localhost:${PORT}`);
});
