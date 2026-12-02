import db from "./connection.js";
import { hashPassword } from "../util/passwordUtil.js"

const createMode = process.argv.includes('--create-database')

if (createMode) {
    db.exec("DROP TABLE IF EXISTS admins;")
    db.exec("DROP TABLE IF EXISTS users;")
}


db.exec(
`CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL
);
`);

// Seeding
if (createMode) {
    db.prepare("INSERT INTO admins (username, password) VALUES (?, ?)")
      .run('admin123', await hashPassword('admin123'))
    db.prepare("INSERT INTO users (username, password) VALUES (?, ?)")
      .run('user123', await hashPassword('user123'))
}
