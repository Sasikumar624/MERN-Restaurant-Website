# Restaurant MERN App

Features:
- POS: Click item to add to cart, totals, Clear Cart, Pay Now (QR), Print bill.
- Menu CRUD: Add/update/delete items, toggle availability.
- Monthly report: revenue, orders, per-item stats.

## Prerequisites
- Node.js 18+
- MongoDB running locally (default: mongodb://127.0.0.1:27017)

## Setup (Windows)

1. Backend
```
cd server
copy .env.example .env  (or create .env with MONGO_URI and PORT)
npm install
npm run seed
npm run dev
```
API: http://localhost:4000

2. Frontend
```
cd client
npm install
npm run dev
```
UI: http://localhost:5173

## Notes
- QR uses UPI deep link with the cart total; scanning in UPI app will populate amount.
- Printing uses browser print of a receipt view.
- Images use online placeholders; replace with your own URLs if needed.
