# Product CRUD demo (MongoDB + MySQL)

This project demonstrates equivalent CRUD controllers for MongoDB (Mongoose) and MySQL (mysql2) in Node.js.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Prepare databases:

- MongoDB: run a local MongoDB instance or set `MONGO_URI` in `.env`.
- MySQL: run the SQL in `sql/init.sql` to create the `products` table.

3. Copy `.env.example` to `.env` and adjust values.

4. Start the app:

```bash
node server.js
```

Endpoints

- NoSQL (Mongoose): `/nosql/products` (POST, GET, GET/:id, PUT/:id, DELETE/:id)
- SQL (mysql2): `/sql/products` (same verbs and routes)

Files

- [server.js](server.js)
- [controllers/NoSQLcontroller.js](controllers/NoSQLcontroller.js)
- [controllers/SQLcontroller.js](controllers/SQLcontroller.js)
- [models/mongo/Product.js](models/mongo/Product.js)
- [sql/init.sql](sql/init.sql)
