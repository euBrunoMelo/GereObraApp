
const sqlite3 = require('sqlite3').verbose();
const DB_SOURCE = "gereobra.db";

const db = new sqlite3.Database(DB_SOURCE, (err) => {
    if (err) {
      console.error(err.message);
      throw err;
    } else {
        console.log('Connected to the SQLite database.');
        // Turn on foreign key support
        db.run('PRAGMA foreign_keys = ON;', (err) => {
          if (err) {
            console.error("Could not enable foreign keys", err);
          } else {
            console.log("Foreign keys enabled.");
          }
        });

        const createProjectsTable = `
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            status TEXT NOT NULL CHECK(status IN ('Prospecção', 'Orçamento Enviado', 'Em Execução', 'Pós-Obra/Garantia')),
            client_id INTEGER,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (client_id) REFERENCES contacts (id) ON DELETE SET NULL
        );`;

        const createContactsTable = `
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT,
            phone TEXT,
            type TEXT NOT NULL CHECK(type IN ('Cliente', 'Fornecedor'))
        );`;

        const createMaterialsTable = `
        CREATE TABLE IF NOT EXISTS materials (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            unit TEXT NOT NULL,
            price REAL NOT NULL
        );`;

        const createLaborTable = `
        CREATE TABLE IF NOT EXISTS labor (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            unit TEXT NOT NULL,
            price REAL NOT NULL
        );`;

        const createQuotesTable = `
        CREATE TABLE IF NOT EXISTS quotes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            project_id INTEGER NOT NULL,
            total_material_cost REAL,
            total_labor_cost REAL,
            tax_percent REAL,
            profit_margin REAL,
            final_price REAL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE
        );`;

        db.run(createContactsTable, (err) => {
            if (err) console.error("Error creating contacts table", err);
        });
        db.run(createProjectsTable, (err) => {
            if (err) console.error("Error creating projects table", err);
        });
        db.run(createMaterialsTable, (err) => {
            if (err) console.error("Error creating materials table", err);
        });
        db.run(createLaborTable, (err) => {
            if (err) console.error("Error creating labor table", err);
        });
        db.run(createQuotesTable, (err) => {
            if (err) console.error("Error creating quotes table", err);
        });
    }
});

module.exports = db;
