
const express = require('express');
const cors = require('cors');
const db = require('./database.js');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

// --- API ENDPOINTS ---

// PROJECTS (KANBAN)
app.get("/api/projects", (req, res) => {
    const sql = "SELECT * FROM projects ORDER BY created_at DESC";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({ data: rows });
    });
});

app.post("/api/projects", (req, res) => {
    const { name, description, status, client_id } = req.body;
    const sql = 'INSERT INTO projects (name, description, status, client_id) VALUES (?, ?, ?, ?)';
    const params = [name, description, status, client_id];
    db.run(sql, params, function(err) {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({ id: this.lastID });
    });
});

app.put("/api/projects/:id/status", (req, res) => {
    const { status } = req.body;
    const sql = 'UPDATE projects SET status = ? WHERE id = ?';
    db.run(sql, [status, req.params.id], function(err) {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({ changes: this.changes });
    });
});

// CONTACTS
app.get("/api/contacts", (req, res) => {
    const sql = "SELECT * FROM contacts ORDER BY name";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({ data: rows });
    });
});

app.post("/api/contacts", (req, res) => {
    const { name, email, phone, type } = req.body;
    const sql = 'INSERT INTO contacts (name, email, phone, type) VALUES (?, ?, ?, ?)';
    const params = [name, email, phone, type];
    db.run(sql, params, function(err) {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({ id: this.lastID });
    });
});


// Default response for any other request
app.use(function(req, res){
    res.status(404);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
