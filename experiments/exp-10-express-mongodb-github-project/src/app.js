const express = require("express");
const studentRoutes = require("./routes/studentRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    service: "Student Management REST API (Express + MongoDB)",
    status: "OK",
    endpoints: {
      list: "GET /students",
      getById: "GET /students/:id",
      create: "POST /students",
      update: "PUT /students/:id",
      remove: "DELETE /students/:id",
    },
  });
});

app.use("/students", studentRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
