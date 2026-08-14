// =========================
// API
// =========================

const API_URL = "http://localhost:3000";


// =========================
// AUTHENTICATION
// =========================

function getAuthHeaders() {

    const token =
        localStorage.getItem("token");

    return token
        ? {
            Authorization:
                `Bearer ${token}`
        }
        : {};
}


// =========================
// ITEM DATA
// =========================

const drinkItems = [
    {
        name: "Americano",
        level: 1,
        price: 3,
        icon: "☕"
    },
    {
        name: "Latte",
        level: 2,
        price: 4,
        icon: "🥛"
    },
    {
        name: "Espresso",
        level: 3,
        price: 4,
        icon: "☕"
    },
    {
        name: "Iced Americano",
        level: 4,
        price: 5,
        icon: "🧊"
    },
    {
        name: "Mocha",
        level: 5,
        price: 5,
        icon: "☕"
    },
    {
        name: "Cappuccino",
        level: 6,
        price: 5,
        icon: "☕"
    },
    {
        name: "Matcha Latte",
        level: 7,
        price: 8,
        icon: "🍵"
    },
    {
        name: "Caramel Macchiato",
        level: 8,
        price: 8,
        icon: "☕"
    },
    {
        name: "Affogato",
        level: 9,
        price: 10,
        icon: "🍨"
    },
    {
        name: "Milkshake",
        level: 10,
        price: 12,
        icon: "🥤"
    }
];


const foodItems = [
    {
        name: "Sandwich",
        level: 1,
        price: 2,
        icon: "🥪"
    },
    {
        name: "Croissant",
        level: 2,
        price: 3,
        icon: "🥐"
    },
    {
        name: "Chocolate Muffin",
        level: 3,
        price: 4,
        icon: "🌰"
    },
    {
        name: "Brownie",
        level: 4,
        price: 5,
        icon: "🍫"
    },
    {
        name: "Red Velvet Cake",
        level: 5,
        price: 10,
        icon: "🍰"
    },
    {
        name: "Lemon Tart",
        level: 6,
        price: 10,
        icon: "🍋"
    },
    {
        name: "Tiramisu",
        level: 7,
        price: 12,
        icon: "🍰"
    },
    {
        name: "Macarons",
        level: 8,
        price: 12,
        icon: "🫓"
    },
    {
        name: "Cheesecake",
        level: 9,
        price: 13,
        icon: "🍰"
    },
    {
        name: "Strawberry Shortcake",
        level: 10,
        price: 15,
        icon: "🍰"
    }
];


// =========================
// LEVEL THRESHOLDS
// =========================

const levelThresholds = [
    0,
    25,
    50,
    100,
    150,
    225,
    300,
    400,
    525,
    675
];


// =========================
// GET LEVEL THRESHOLD
// =========================

function getLevelThreshold(level) {

    if (
        level <=
        levelThresholds.length
    ) {

        return levelThresholds[
            level - 1
        ];
    }


    let requiredXp = 675;

    let increase = 175;

    let currentLevel = 10;


    while (
        currentLevel < level
    ) {

        requiredXp += increase;

        increase += 25;

        currentLevel++;
    }


    return requiredXp;
}


// =========================
// GET LEVEL FROM XP
// =========================

function getLevelFromXP(xp) {

    let level = 1;


    while (
        xp >=
        getLevelThreshold(
            level + 1
        )
    ) {

        level++;
    }


    return level;
}


// =========================
// UPDATE XP PROGRESS BAR
// =========================

function updateXPProgress(
    xp,
    level
) {

    const progressFill =
        document.getElementById(
            "homeXpProgress"
        );


    const progressText =
        document.getElementById(
            "homeXpText"
        );


    if (
        !progressFill ||
        !progressText
    ) {

        return;
    }


    const calculatedLevel =
        getLevelFromXP(xp);


    const currentLevel =
        calculatedLevel;


    const currentThreshold =
        getLevelThreshold(
            currentLevel
        );


    const nextThreshold =
        getLevelThreshold(
            currentLevel + 1
        );


    const xpIntoLevel =
        xp -
        currentThreshold;


    const xpNeededForLevel =
        nextThreshold -
        currentThreshold;


    let progress =
        (
            xpIntoLevel /
            xpNeededForLevel
        ) * 100;


    progress =
        Math.max(
            0,
            Math.min(
                progress,
                100
            )
        );


    progressFill.style.width =
        `${progress}%`;


    progressText.textContent =
        `${xpIntoLevel} / ${xpNeededForLevel} XP`;
}


// =========================
// MENU
// =========================

const menuButton =
    document.getElementById(
        "menuButton"
    );

const menuPanel =
    document.getElementById(
        "menuPanel"
    );


if (
    menuButton &&
    menuPanel
) {

    menuButton.addEventListener(
        "click",
        function () {

            menuPanel.classList.toggle(
                "show"
            );

        }
    );
}


// =========================
// CREATE ACCOUNT
// =========================

const createAccountForm =
    document.getElementById(
        "createAccountForm"
    );


if (createAccountForm) {

    createAccountForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const username =
                document.getElementById(
                    "username"
                ).value;

            const password =
                document.getElementById(
                    "password"
                ).value;

            const confirmPassword =
                document.getElementById(
                    "confirmPassword"
                ).value;


            if (
                password !==
                confirmPassword
            ) {

                alert(
                    "Passwords do not match!"
                );

                return;
            }


            try {

                const response =
                    await fetch(
                        `${API_URL}/users`,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify({
                                    username,
                                    password
                                })
                        }
                    );


                const result =
                    await response.json();


                if (response.ok) {

                    alert(
                        "Account created successfully!"
                    );

                    window.location.href =
                        "login.html";

                } else {

                    alert(
                        result.message ||
                        "Failed to create account."
                    );
                }

            } catch (error) {

                console.error(error);

                alert(
                    "Unable to connect to the server."
                );
            }
        }
    );
}


// =========================
// LOGIN
// =========================

const loginForm =
    document.getElementById(
        "loginForm"
    );


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const username =
                document.getElementById(
                    "username"
                ).value;

            const password =
                document.getElementById(
                    "password"
                ).value;


            try {

                const response =
                    await fetch(
                        `${API_URL}/users/login`,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify({
                                    username,
                                    password
                                })
                        }
                    );


                const result =
                    await response.json();


                if (response.ok) {

                    localStorage.setItem(
                        "token",
                        result.token
                    );


                    localStorage.setItem(
                        "userId",
                        result.user.user_id
                    );


                    window.location.href =
                        "homepage.html";

                } else {

                    alert(
                        result.message ||
                        "Invalid username or password."
                    );
                }

            } catch (error) {

                console.error(error);

                alert(
                    "Unable to connect to the server."
                );
            }
        }
    );
}


// =========================
// HOMEPAGE
// =========================

const homeContainer =
    document.querySelector(
        ".home-container"
    );


if (homeContainer) {

    const userId =
        localStorage.getItem(
            "userId"
        );


    const token =
        localStorage.getItem(
            "token"
        );


    if (
        !userId ||
        !token
    ) {

        window.location.href =
            "login.html";

    } else {

        loadHomepage();
    }


    // =========================
    // LOAD HOMEPAGE
    // =========================

    async function loadHomepage() {

        try {

            const response =
                await fetch(
                    `${API_URL}/users/${userId}`,
                    {
                        headers:
                            getAuthHeaders()
                    }
                );


            if (!response.ok) {

                if (
                    response.status === 401 ||
                    response.status === 403
                ) {

                    localStorage.removeItem(
                        "token"
                    );

                    localStorage.removeItem(
                        "userId"
                    );

                    window.location.href =
                        "login.html";

                    return;
                }


                throw new Error(
                    "Failed to load user information"
                );
            }


            const user =
                await response.json();


            const userLevel =
                Number(user.level);

            const userXP =
                Number(user.xp);


            const homeLevel =
                document.getElementById(
                    "homeLevel"
                );


            if (homeLevel) {

                homeLevel.textContent =
                    userLevel;
            }


            updateXPProgress(
                userXP,
                userLevel
            );


            const homeMoney =
                document.getElementById(
                    "homeMoney"
                );


            if (homeMoney) {

                homeMoney.textContent =
                    `$${user.money}`;
            }


            renderHomepageMenu(
                userLevel
            );

        } catch (error) {

            console.error(error);
        }
    }


    // =========================
    // RENDER HOMEPAGE MENU
    // =========================

    function renderHomepageMenu(level) {

        const menuCategories =
            document.querySelectorAll(
                ".menu-category"
            );


        if (
            menuCategories.length < 2
        ) {

            return;
        }


        const drinksContainer =
            menuCategories[0].querySelector(
                ".menu-scroll"
            );


        const foodContainer =
            menuCategories[1].querySelector(
                ".menu-scroll"
            );


        if (drinksContainer) {

            renderMenuItems(
                drinksContainer,
                drinkItems,
                level
            );
        }


        if (foodContainer) {

            renderMenuItems(
                foodContainer,
                foodItems,
                level
            );
        }
    }


    // =========================
    // CREATE HOMEPAGE MENU CARDS
    // =========================

    function renderMenuItems(
        container,
        items,
        level
    ) {

        container.innerHTML = "";


        items.forEach(
            function (item) {

                const unlocked =
                    level >=
                    item.level;


                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "food-card";


                if (!unlocked) {

                    card.classList.add(
                        "locked"
                    );
                }


                card.innerHTML = `

                    <div class="food-icon">
                        ${item.icon}
                    </div>

                    <h4>
                        ${item.name}
                    </h4>

                    <p>
                        $${item.price}
                    </p>

                    ${
                        unlocked
                            ? `
                                <span class="unlocked">
                                    ✓ Unlocked
                                </span>
                            `
                            : `
                                <span>
                                    🔒 Unlock at Level ${item.level}
                                </span>
                            `
                    }

                `;


                container.appendChild(
                    card
                );
            }
        );
    }


    // =========================
    // LOG OUT
    // =========================

    const logoutButton =
        document.querySelector(
            ".logout-btn"
        );


    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            function () {

                localStorage.removeItem(
                    "userId"
                );

                localStorage.removeItem(
                    "token"
                );


                window.location.href =
                    "login.html";
            }
        );
    }


    // =========================
    // START GAME
    // =========================

    const startButton =
        document.querySelector(
            ".start-btn"
        );


    if (startButton) {

        startButton.addEventListener(
            "click",
            function () {

                window.location.href =
                    "game.html";

            }
        );
    }
}


// =========================
// GAME
// =========================

let customerImageIndex = 0;


const customerImages = [
    "images/customer1.jpg",
    "images/customer2.jpg",
    "images/customer3.jpg"
];


const gameContainer =
    document.querySelector(
        ".game-container"
    );


if (gameContainer) {

    let currentOrder = null;

    let trayItems = [];

    let playerLevel = 1;

    let trayCapacity = 3;


    const userId =
        localStorage.getItem(
            "userId"
        );


    const token =
        localStorage.getItem(
            "token"
        );


    // =========================
    // CHECK LOGIN
    // =========================

    if (
        !userId ||
        !token
    ) {

        window.location.href =
            "login.html";

    } else {

        loadGame();
    }


    // =========================
    // LOAD GAME
    // =========================

    async function loadGame() {

        try {

            const userResponse =
                await fetch(
                    `${API_URL}/users/${userId}`,
                    {
                        headers:
                            getAuthHeaders()
                    }
                );


            if (!userResponse.ok) {

                if (
                    userResponse.status === 401 ||
                    userResponse.status === 403
                ) {

                    localStorage.removeItem(
                        "token"
                    );

                    localStorage.removeItem(
                        "userId"
                    );

                    window.location.href =
                        "login.html";

                    return;
                }


                throw new Error(
                    "Failed to load user"
                );
            }


            const user =
                await userResponse.json();


            playerLevel =
                Number(user.level);


            trayCapacity =
                Number(
                    user.tray_capacity
                ) || 3;


            console.log(
                "Tray capacity:",
                trayCapacity
            );


            document.getElementById(
                "gameLevel"
            ).textContent =
                `Level ${playerLevel}`;


            document.getElementById(
                "gameMoney"
            ).textContent =
                `$${user.money}`;


            renderGameItems(
                playerLevel
            );


            await loadOrder();

        } catch (error) {

            console.error(error);


            document.getElementById(
                "gameMessage"
            ).textContent =
                "Unable to load the game.";
        }
    }


    // =========================
    // RENDER GAME ITEMS
    // =========================

    function renderGameItems(level) {

        const drinkContainer =
            document.getElementById(
                "drinkItemOptions"
            );


        const foodContainer =
            document.getElementById(
                "foodItemOptions"
            );


        if (drinkContainer) {

            drinkContainer.innerHTML = "";


            drinkItems.forEach(
                function (item) {

                    if (
                        level >=
                        item.level
                    ) {

                        const button =
                            createItemButton(
                                item
                            );


                        drinkContainer.appendChild(
                            button
                        );
                    }
                }
            );
        }


        if (foodContainer) {

            foodContainer.innerHTML = "";


            foodItems.forEach(
                function (item) {

                    if (
                        level >=
                        item.level
                    ) {

                        const button =
                            createItemButton(
                                item
                            );


                        foodContainer.appendChild(
                            button
                        );
                    }
                }
            );
        }


        attachItemButtonEvents();
    }


    // =========================
    // CREATE ITEM BUTTON
    // =========================

    function createItemButton(item) {

        const button =
            document.createElement(
                "button"
            );


        button.className =
            "item-button";


        button.dataset.item =
            item.name;


        button.innerHTML = `

            <span class="item-button-icon">
                ${item.icon}
            </span>

            <span>
                ${item.name}
            </span>

        `;


        return button;
    }


    // =========================
    // LOAD ORDER
    // =========================

    async function loadOrder() {

        try {

            const response =
                await fetch(
                    `${API_URL}/orders/customer/${userId}`,
                    {
                        headers:
                            getAuthHeaders()
                    }
                );


            if (!response.ok) {

                if (
                    response.status === 401 ||
                    response.status === 403
                ) {

                    localStorage.removeItem(
                        "token"
                    );

                    localStorage.removeItem(
                        "userId"
                    );

                    window.location.href =
                        "login.html";

                    return;
                }


                throw new Error(
                    "Failed to get customer order"
                );
            }


            currentOrder =
                await response.json();


            trayItems = [];


            renderTray();


            // =========================
            // CUSTOMER IMAGE
            // =========================

            const customerImage =
                document.getElementById(
                    "customerImage"
                );


            if (customerImage) {

                customerImage.src =
                    customerImages[
                        customerImageIndex
                    ];


                customerImageIndex =
                    (
                        customerImageIndex + 1
                    ) %
                    customerImages.length;
            }


            // =========================
            // CUSTOMER NAME
            // =========================

            const customerName =
                document.getElementById(
                    "customerName"
                );


            if (customerName) {

                customerName.textContent =
                    currentOrder.customer_name;
            }


            // =========================
            // CUSTOMER ORDER MESSAGE
            // =========================

            const customerMessage =
                document.getElementById(
                    "customerMessage"
                );


            if (customerMessage) {

                customerMessage.textContent =
                    formatCustomerOrder(
                        currentOrder.items
                    );
            }


            const gameMessage =
                document.getElementById(
                    "gameMessage"
                );


            if (gameMessage) {

                gameMessage.textContent = "";
            }

        } catch (error) {

            console.error(error);


            const gameMessage =
                document.getElementById(
                    "gameMessage"
                );


            if (gameMessage) {

                gameMessage.textContent =
                    "Unable to load customer order.";
            }
        }
    }


    // =====================================================
    // FORMAT CUSTOMER ORDER
    // =====================================================

    function formatCustomerOrder(
        items
    ) {

        if (
            !items ||
            items.length === 0
        ) {

            return "I'd like an order, please!";
        }


        const formattedItems =
            items.map(
                function (item) {

                    const quantity =
                        Number(
                            item.quantity
                        );


                    return `${quantity} ${getPluralName(
                        item.item_name,
                        quantity
                    )}`;

                }
            );


        let orderText;


        if (
            formattedItems.length === 1
        ) {

            orderText =
                formattedItems[0];

        } else if (
            formattedItems.length === 2
        ) {

            orderText =
                `${formattedItems[0]} and ${formattedItems[1]}`;

        } else {

            orderText =
                formattedItems
                    .slice(
                        0,
                        -1
                    )
                    .join(", ");


            orderText +=
                `, and ${formattedItems[
                    formattedItems.length - 1
                ]}`;

        }


        return `I'd like ${orderText}, please!`;
    }


    // =========================
    // PLURAL ITEM NAME
    // =========================

    function getPluralName(
        itemName,
        quantity
    ) {

        if (
            quantity === 1
        ) {

            return itemName;

        }


        // Simple pluralisation
        // for the current menu.

        const irregularPlurals = {

            "Macarons":
                "Macarons",

            "Espresso":
                "Espressos",

            "Affogato":
                "Affogatos",

            "Tiramisu":
                "Tiramisu",

        };


        if (
            irregularPlurals[
                itemName
            ]
        ) {

            return irregularPlurals[
                itemName
            ];

        }


        return `${itemName}s`;
    }


    // =========================
    // OPEN / CLOSE DRINK MACHINE
    // =========================

    const drinkMachineButton =
        document.getElementById(
            "drinkMachineButton"
        );


    const drinkOptions =
        document.getElementById(
            "drinkOptions"
        );


    if (
        drinkMachineButton &&
        drinkOptions
    ) {

        drinkMachineButton.addEventListener(
            "click",
            function () {

                drinkOptions.classList.toggle(
                    "show"
                );

            }
        );
    }


    // =========================
    // OPEN / CLOSE FOOD DISPLAY
    // =========================

    const foodDisplayButton =
        document.getElementById(
            "foodDisplayButton"
        );


    const foodOptions =
        document.getElementById(
            "foodOptions"
        );


    if (
        foodDisplayButton &&
        foodOptions
    ) {

        foodDisplayButton.addEventListener(
            "click",
            function () {

                foodOptions.classList.toggle(
                    "show"
                );

            }
        );
    }


    // =========================
    // ITEM BUTTON EVENTS
    // =========================

    function attachItemButtonEvents() {

        const itemButtons =
            document.querySelectorAll(
                ".item-button"
            );


        itemButtons.forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const station =
                            button.closest(
                                ".station"
                            );


                        if (!station) {
                            return;
                        }


                        const stationButtons =
                            station.querySelectorAll(
                                ".item-button"
                            );


                        stationButtons.forEach(
                            function (
                                otherButton
                            ) {

                                otherButton.classList.remove(
                                    "selected"
                                );

                            }
                        );


                        button.classList.add(
                            "selected"
                        );
                    }
                );
            }
        );
    }


    // =========================
    // CHECK TRAY CAPACITY
    // =========================

    function canAddToTray() {

        if (
            trayItems.length >=
            trayCapacity
        ) {

            const gameMessage =
                document.getElementById(
                    "gameMessage"
                );


            if (gameMessage) {

                gameMessage.textContent =
                    `❌ Your tray can only hold ${trayCapacity} items!`;
            }


            return false;
        }


        return true;
    }


    // =========================
    // BREW DRINK
    // =========================

    const brewButton =
        document.getElementById(
            "brewButton"
        );


    if (brewButton) {

        brewButton.addEventListener(
            "click",
            function () {

                const selectedDrink =
                    document.querySelector(
                        "#drinkOptions .item-button.selected"
                    );


                if (!selectedDrink) {
                    return;
                }


                if (!canAddToTray()) {

                    selectedDrink.classList.remove(
                        "selected"
                    );

                    return;
                }


                trayItems.push(
                    selectedDrink.dataset.item
                );


                selectedDrink.classList.remove(
                    "selected"
                );


                renderTray();
            }
        );
    }


    // =========================
    // TAKE FOOD
    // =========================

    const takeFoodButton =
        document.getElementById(
            "takeFoodButton"
        );


    if (takeFoodButton) {

        takeFoodButton.addEventListener(
            "click",
            function () {

                const selectedFood =
                    document.querySelector(
                        "#foodOptions .item-button.selected"
                    );


                if (!selectedFood) {
                    return;
                }


                if (!canAddToTray()) {

                    selectedFood.classList.remove(
                        "selected"
                    );

                    return;
                }


                trayItems.push(
                    selectedFood.dataset.item
                );


                selectedFood.classList.remove(
                    "selected"
                );


                renderTray();
            }
        );
    }


    // =========================
    // RENDER TRAY
    // =========================

    function renderTray() {

        const tray =
            document.getElementById(
                "tray"
            );


        if (!tray) {
            return;
        }


        tray.innerHTML = "";


        if (
            trayItems.length === 0
        ) {

            tray.innerHTML = `
                <p class="empty-tray">
                    Your tray is empty
                </p>
            `;

            return;
        }


        const itemCounts = {};


        trayItems.forEach(
            function (item) {

                if (
                    !itemCounts[item]
                ) {

                    itemCounts[item] =
                        0;
                }


                itemCounts[item]++;
            }
        );


        Object.keys(
            itemCounts
        ).forEach(
            function (item) {

                let icon =
                    "🍽️";


                const drink =
                    drinkItems.find(
                        function (
                            drinkItem
                        ) {

                            return (
                                drinkItem.name ===
                                item
                            );
                        }
                    );


                const food =
                    foodItems.find(
                        function (
                            foodItem
                        ) {

                            return (
                                foodItem.name ===
                                item
                            );
                        }
                    );


                if (drink) {
                    icon = drink.icon;
                }


                if (food) {
                    icon = food.icon;
                }


                const trayItem =
                    document.createElement(
                        "div"
                    );


                trayItem.className =
                    "tray-item";


                trayItem.innerHTML = `

                    <span class="tray-item-icon">
                        ${icon}
                    </span>

                    <span>
                        ${item} ×${itemCounts[item]}
                    </span>

                `;


                tray.appendChild(
                    trayItem
                );
            }
        );
    }


    // =========================
    // CLEAR TRAY
    // =========================

    const clearTrayButton =
        document.getElementById(
            "clearTrayButton"
        );


    if (clearTrayButton) {

        clearTrayButton.addEventListener(
            "click",
            function () {

                trayItems = [];


                renderTray();


                const itemButtons =
                    document.querySelectorAll(
                        ".item-button"
                    );


                itemButtons.forEach(
                    function (button) {

                        button.classList.remove(
                            "selected"
                        );

                    }
                );
            }
        );
    }


    // =====================================================
    // SERVE CUSTOMER
    // =====================================================

    const serveButton =
        document.getElementById(
            "serveButton"
        );


    if (serveButton) {

        serveButton.addEventListener(
            "click",
            async function () {

                if (!currentOrder) {
                    return;
                }


                // =========================
                // CHECK EMPTY TRAY
                // =========================

                if (
                    trayItems.length === 0
                ) {

                    document.getElementById(
                        "gameMessage"
                    ).textContent =
                        "❌ Your tray is empty!";

                    return;
                }


                try {

                    // =========================
                    // SEND WHOLE TRAY
                    // =========================

                    const response =
                        await fetch(
                            `${API_URL}/orders/${currentOrder.order_id}/complete`,
                            {
                                method: "POST",

                                headers: {

                                    "Content-Type":
                                        "application/json",

                                    ...getAuthHeaders()

                                },

                                body:
                                    JSON.stringify({

                                        items:
                                            trayItems

                                    })

                            }
                        );


                    const result =
                        await response.json();


                    if (!response.ok) {

                        document.getElementById(
                            "gameMessage"
                        ).textContent =
                            result.message ||
                            "❌ That's not the correct order! Check your tray and try again.";

                        return;
                    }


                    // =========================
                    // SUCCESS
                    // =========================

                    document.getElementById(
                        "gameMessage"
                    ).textContent =
                        `✅ Order complete! +$${result.moneyEarned} 💰 +${result.xpEarned} XP ⭐`;


                    // =========================
                    // GET UPDATED USER
                    // =========================

                    const userResponse =
                        await fetch(
                            `${API_URL}/users/${userId}`,
                            {
                                headers:
                                    getAuthHeaders()
                            }
                        );


                    if (
                        !userResponse.ok
                    ) {

                        throw new Error(
                            "Failed to reload user."
                        );
                    }


                    const updatedUser =
                        await userResponse.json();


                    playerLevel =
                        Number(
                            updatedUser.level
                        );


                    // =========================
                    // UPDATE TRAY CAPACITY
                    // =========================

                    trayCapacity =
                        Number(
                            updatedUser.tray_capacity
                        ) || 3;


                    document.getElementById(
                        "gameLevel"
                    ).textContent =
                        `Level ${playerLevel}`;


                    document.getElementById(
                        "gameMoney"
                    ).textContent =
                        `$${updatedUser.money}`;


                    renderGameItems(
                        playerLevel
                    );


                    serveButton.disabled =
                        true;


                    setTimeout(
                        async function () {

                            serveButton.disabled =
                                false;


                            await loadOrder();

                        },
                        1200
                    );

                } catch (error) {

                    console.error(error);


                    document.getElementById(
                        "gameMessage"
                    ).textContent =
                        "Could not serve the customer.";
                }
            }
        );
    }


    // =========================
    // EXIT GAME
    // =========================

    const exitButton =
        document.getElementById(
            "exitButton"
        );


    if (exitButton) {

        exitButton.addEventListener(
            "click",
            function () {

                window.location.href =
                    "homepage.html";

            }
        );
    }
}