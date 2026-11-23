const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const dataFile = path.join(__dirname, "requests.json");

app.use(express.json());
app.use(express.static("public"));

function readRequests() {
    try {
        const data = fs.readFileSync(dataFile, "utf-8");

        if (!data.trim()) {
            return [];
        }

        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

function saveRequests(requests) {
    fs.writeFileSync(
        dataFile,
        JSON.stringify(requests, null, 2)
    );
}

app.get("/api/requests", (req, res) => {

    const requests = readRequests();

    res.json(requests);
});

app.get("/api/requests/:id", (req, res) => {

    const requests = readRequests();

    const request = requests.find(
        r => r.id == req.params.id
    );

    if (!request) {
        return res.status(404).json({
            message: "Request not found"
        });
    }

    res.json(request);
});

app.post("/api/requests", (req, res) => {

    const requests = readRequests();

    const {
        studentName,
        email,
        category,
        description,
        priority
    } = req.body;

    if (
        !studentName ||
        !email ||
        !category ||
        !description ||
        !priority
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newRequest = {
        id: Date.now(),
        studentName,
        email,
        category,
        description,
        priority
    };

    requests.push(newRequest);

    saveRequests(requests);

    res.status(201).json(newRequest);
});

app.put("/api/requests/:id", (req, res) => {

    const requests = readRequests();

    const index = requests.findIndex(
        r => r.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Request not found"
        });
    }

    const {
        studentName,
        email,
        category,
        description,
        priority
    } = req.body;

    requests[index] = {
        id: requests[index].id,
        studentName,
        email,
        category,
        description,
        priority
    };

    saveRequests(requests);

    res.json(requests[index]);
});

app.delete("/api/requests/:id", (req, res) => {

    const requests = readRequests();

    const newRequests = requests.filter(
        r => r.id != req.params.id
    );

    if (newRequests.length === requests.length) {
        return res.status(404).json({
            message: "Request not found"
        });
    }

    saveRequests(newRequests);

    res.json({
        message: "Request deleted successfully"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});