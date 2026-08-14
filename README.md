# Student Assignment Template

Express.js + libsql + Drizzle ORM starter for building your own API and frontend feature.

This template now starts without any sample MVC feature routes. Only infrastructure endpoints are pre-wired:

- `GET /api/health`
- `GET /api-docs`

## Setup

```bash
npm install
npm run db
npm run dev
```

Open http://localhost:3000 after the server starts.

## Instructions
1. Create a new user by sending a POST request to http://localhost:3000/users with the following JSON body:
{
"username":"This",
"password": "IsAnExample"
}
2. Afterwards, send a GET request to http://localhost:3000/orders/customer/1 to obtain your first customer's order.
3. Complete and serve the order by sending a POST request to http://localhost:3000/orders/{order_id}/complete with the following JSON body:
{
"item_name":"Example",
"quantity":2
} 
4. You should earn money and xp if you served the right item! Afterwards, continue serving customers until you level up! You can check the different menu items by sending a GET request to http://localhost:3000/menu. Additionally, you can filter them by level with " ?level=" Example: http://localhost:3000/menu?level=3


## Assumptions
The maximum player level is Level 10, after which no additional menu items can be unlocked.
Only one pending customer order can exist at any given time. A new order is generated only after the current order has been completed.




## Build Your Feature

1. Add tables in `src/db/schema.js`
2. Add seed data in `src/db/seed.js`
3. Create model files in `src/models/`
4. Create controller files in `src/controllers/`
5. Create route files in `src/routes/`
6. Register routes in `index.js` before `app.use(errorHandler)`
7. Build/update pages in `src/frontend/`

## Key Files

| File | Purpose |
|---|---|
| `index.js` | App setup, middleware, route registration, global error handler |
| `src/db/schema.js` | Drizzle table schemas |
| `src/db/seed.js` | Database reset and seed script |
| `src/models/` | Data access layer |
| `src/controllers/` | Request validation and response formatting |
| `src/routes/` | Route to controller mapping |
| `src/utils/_errors.js` | `AppError`, `ERROR_CODES`, and `errorHandler` |
| `_extras/tests/` | Infrastructure and baseline tests |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with auto-reload |
| `npm run db` | Recreate DB and seed data |
| `npm test` | Run test suite |
| `npm run export` | Export project zip (without node_modules) |
