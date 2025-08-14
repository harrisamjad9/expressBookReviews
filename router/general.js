const express = require('express');
let books = require("./booksdb.js");
let public_users = express.Router();
const axios = require('axios');

// Task 1: Get all books
public_users.get('/', function (req, res) {
    return res.status(200).send(JSON.stringify(books, null, 4));
});

// Task 2: Get book by ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).send(JSON.stringify(books[isbn] || { message: "Book not found" }, null, 4));
});

// Task 3: Get books by Author
public_users.get('/author/:author', function (req, res) {
    let author = req.params.author;
    let result = {};
    for (let key in books) {
        if (books[key].author.toLowerCase() === author.toLowerCase()) {
            result[key] = books[key];
        }
    }
    return res.status(200).send(JSON.stringify(result, null, 4));
});

// Task 4: Get books by Title
public_users.get('/title/:title', function (req, res) {
    let title = req.params.title;
    let result = {};
    for (let key in books) {
        if (books[key].title.toLowerCase() === title.toLowerCase()) {
            result[key] = books[key];
        }
    }
    return res.status(200).send(JSON.stringify(result, null, 4));
});

// Task 5: Get book reviews
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).send(JSON.stringify(books[isbn]?.reviews || { message: "No reviews found" }, null, 4));
});

/** ====== Tasks 10–13 using Axios with async/await or Promises ====== */

// Task 10: Async callback
public_users.get('/async/books', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:5000/');
        res.status(200).send(JSON.stringify(response.data, null, 4));
    } catch (err) {
        res.status(500).send(JSON.stringify({ error: err.message }, null, 4));
    }
});

// Task 11: Promises - get book by ISBN
public_users.get('/promise/isbn/:isbn', (req, res) => {
    axios.get(`http://localhost:5000/isbn/${req.params.isbn}`)
        .then(response => res.status(200).send(JSON.stringify(response.data, null, 4)))
        .catch(err => res.status(500).send(JSON.stringify({ error: err.message }, null, 4)));
});

// Task 12: Promises - get books by Author
public_users.get('/promise/author/:author', (req, res) => {
    axios.get(`http://localhost:5000/author/${req.params.author}`)
        .then(response => res.status(200).send(JSON.stringify(response.data, null, 4)))
        .catch(err => res.status(500).send(JSON.stringify({ error: err.message }, null, 4)));
});

// Task 13: Promises - get books by Title
public_users.get('/promise/title/:title', (req, res) => {
    axios.get(`http://localhost:5000/title/${req.params.title}`)
        .then(response => res.status(200).send(JSON.stringify(response.data, null, 4)))
        .catch(err => res.status(500).send(JSON.stringify({ error: err.message }, null, 4)));
});

module.exports.general = public_users;
