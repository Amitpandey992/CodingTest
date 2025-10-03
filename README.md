MERN Product Management App

Overview
Simple MERN app with authentication and product CRUD with pagination and search.

Requirements
- Node.js 18+
- MongoDB running locally or a MongoDB URI

Environment
Create `server/.env`:
```
MONGO_URI=mongodb://127.0.0.1:27017/mern_products
JWT_SECRET=change_me
PORT=5000
```

Install
```
# in server
cd server
npm install

# in client
cd ../client
npm install
```

Run
```
# terminal 1
cd server
npm start

# terminal 2
cd client
npm run dev
```
Client runs at `http://localhost:5173`, proxying API to `http://localhost:5000`.

API Summary
- POST `/api/auth/signup` { name, email, password }
- POST `/api/auth/signin` { email, password }
- GET `/api/products?search=&page=1&limit=10`
- POST `/api/products` (Bearer token)
- PUT `/api/products/:id` (Bearer token)
- DELETE `/api/products/:id` (Bearer token)

Approach
- Backend: Express with MongoDB via Mongoose; JWT auth; middleware for protected routes; products CRUD with pagination and regex search.
- Frontend: React with `react-router-dom`; context for auth state; simple API helper; products list with search and paging; basic create/update/delete with prompts.


