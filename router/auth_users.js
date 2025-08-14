const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username) => {
    return users.some(user => user.username === username);
}

const authenticatedUser = (username, password) => {
    return users.some(user => user.username === username && user.password === password);
}

// Task 6: Register new user
regd_users.post("/register", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).send(JSON.stringify({ message: "Username and password required" }, null, 4));
    }
    if (isValid(username)) {
        return res.status(400).send(JSON.stringify({ message: "User already exists" }, null, 4));
    }
    users.push({ username, password });
    return res.status(200).send(JSON.stringify({ message: "User registered successfully" }, null, 4));
});

// Task 7: Login
regd_users.post("/login", (req, res) => {
    const { username, password } = req.body;
    if (!authenticatedUser(username, password)) {
        return res.status(403).send(JSON.stringify({ message: "Invalid credentials" }, null, 4));
    }
    let accessToken = jwt.sign({ data: username }, 'access', { expiresIn: 60 * 60 });
    req.session.authorization = { accessToken, username };
    return res.status(200).send(JSON.stringify({ message: "Login successful" }, null, 4));
});

// Task 8: Add/modify review
regd_users.put("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const review = req.query.review;
    const username = req.session.authorization.username;
    if (!books[isbn]) return res.status(404).send(JSON.stringify({ message: "Book not found" }, null, 4));

    books[isbn].reviews[username] = review;
    return res.status(200).send(JSON.stringify({ message: "Review added/modified", reviews: books[isbn].reviews }, null, 4));
});

// Task 9: Delete review
regd_users.delete("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const username = req.session.authorization.username;
    if (books[isbn]?.reviews[username]) {
        delete books[isbn].reviews[username];
        return res.status(200).send(JSON.stringify({ message: "Review deleted" }, null, 4));
    }
    return res.status(404).send(JSON.stringify({ message: "Review not found" }, null, 4));
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
