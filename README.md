## Game Theme and Description
Welcome! This is a cafe themed game where the player is the owner of a cafe, the aim of the game is to take customers' orders and serve them the correct food and drink to earn money and xp. The money earned can be used to purchase cafe upgrades, such as improving the drink machine, ingredients, and tray capacity. As they gain xp, they level up and unlock new recipes, allowing them to expand their menu and grow their cafe into a more successful business!

## Setup

```bash
npm install
npm run db
npm run dev
```

## Instructions
1. Open http://localhost:3000/create-account.html after the server starts.
2. Create a new account by entering a username and password, then click create account and it will redirect you to the login page.
3. Login with your details and you will be brought to the homepage! You can choose to immediately start the game by pressing the button below, or explore and view the menu or the upgrades shop.
4. When you enter the game, the customer will display their order to you, click on either the drink machine or food display and select your item, then press the "brew selected drink" or "take selected food" button below.
5. After you are done selecting all the food/drink items, click the serve customer button to give them their order! If the order is correct, you will receive a message with the amount of money and xp you earn. If the order is wrong, try again! Additionally, if you accidentally click a wrong item, you can scroll down to your tray and click the "clear tray" option!
6. Afterwards, continue serving customers until you level up and get more money. You can use your money to upgrade your cafe and grow your business into a successful one!


## Assumptions
1. Only one pending customer order can exist at any given time. A new order is generated only after the current order has been completed.
2. Players start off with a tray capacity of 3 items, this means the orders they get will only be up to 3 items, until they buy the tray capacity upgrade, where they can serve up to 5 items.
3. The player will not forget their own username/password.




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
