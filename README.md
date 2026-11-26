## Cafe Management Game - Project Overview
**Technologies:** JavaScript, Node.js, Express.js, Drizzle ORM, SQLite, JWT, bcrypt
- Developed RESTful API endpoints using Express.js to handle user profiles, menu items and customer orders.
- Implemented JWT-based authentication and reusable middleware to secure protected API endpoints.
- Integrated SQLite with Drizzle ORM to manage user data and game-related entities.
- Implemented bcrypt password hashing to securely store user credentials.
- Developed input validation and centralised error handling with appropriate HTTP status codes to handle invalid requests, unauthorised access and duplicate records.

## Game Theme and Description
Welcome! This is a cafe-themed game where the player takes on the role of a cafe owner. The aim of the game is to take customers' orders and serve them the correct food and drinks to earn money and XP. The money earned can be used to purchase cafe upgrades, such as improving the drink machine, ingredients and tray capacity. As they gain XP, they level up and unlock new recipes, allowing them to expand their menu and grow their cafe into a more successful business!

## Setup

```bash
npm install
npm run db
npm run dev
```

## Instructions
1. Open http://localhost:3000/create-account.html after the server starts.
2. Create a new account by entering a username and password, then click the Create Account button to proceed to the login page.
3. Log in with your credentials to access the homepage! You can choose to immediately start the game or explore and view the menu and the upgrades shop.
4. When you enter the game, the customer will display their order. Click on either the drink machine or food display to select your item, then click the "Brew selected drink" or "Take selected food" button.
5. After selecting all the required items, click the Serve Customer button to give them their order! If the order is correct, you will receive a message with the amount of money and XP you earn. If the order is wrong, try again! Additionally, if you accidentally click a wrong item, you can scroll down to your tray and click the "Clear Tray" option!
6. Continue serving customers to earn money and XP. Use your money to upgrade your cafe and grow your business into a successful one!


## Assumptions
1. Only one pending customer order can exist at any given time. A new order is generated only after the current order has been completed.
2. Players start off with a tray capacity of 3 items. This means the orders they get will only be up to 3 items, until they buy the tray capacity upgrade, where they can serve up to 5 items.
3. Players are responsible for remembering their own usernames and passwords.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with auto-reload |
| `npm run db` | Recreate DB and seed data |
| `npm test` | Run test suite |
| `npm run export` | Export project zip (without node_modules) |
