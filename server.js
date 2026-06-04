require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const mysql = require('mysql2/promise');

const NoSQLController = require('./controllers/NoSQLcontroller');
const SQLController = require('./controllers/SQLcontroller');

const server = express();
server.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/products_db';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error', err));

const mysqlPool = mysql.createPool({
    host: process.env.MYSQL_HOST || 'localhost',
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'products_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

server.use('/nosql', NoSQLController);
server.use('/sql', SQLController(mysqlPool));

server.get('/', (req, res) => res.send('Product CRUD demo. Use /nosql/products or /sql/products'));

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
