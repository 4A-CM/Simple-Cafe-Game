// =========================
// API
// =========================

const API_URL =
    "http://localhost:3000";

// =========================
// AUTHENTICATION
// =========================

function getAuthHeaders() {

    const token =
        localStorage.getItem(
            "token"
        );

    return token
        ? {
            Authorization:
                `Bearer ${token}`
        }
        : {};
}


// =========================
// USER ID
// =========================

const userId =
    localStorage.getItem(
        "userId"
    );

// =========================
// ELEMENTS
// =========================

const moneyElement =
    document.getElementById(
        "upgradeMoney"
    );

const messageElement =
    document.getElementById(
        "upgradeMessage"
    );

const drinkLevelElement =
    document.getElementById(
        "drinkMachineLevel"
    );

const drinkCostElement =
    document.getElementById(
        "drinkMachineCost"
    );

const drinkButton =
    document.getElementById(
        "upgradeDrinkMachineButton"
    );

const ingredientLevelElement =
    document.getElementById(
        "ingredientLevel"
    );

const ingredientCostElement =
    document.getElementById(
        "ingredientCost"
    );

const ingredientButton =
    document.getElementById(
        "upgradeIngredientsButton"
    );

const trayCapacityElement =
    document.getElementById(
        "trayCapacity"
    );

const trayCostElement =
    document.getElementById(
        "trayCost"
    );

const trayButton =
    document.getElementById(
        "upgradeTrayButton"
    );


// =========================
// CURRENT USER
// =========================

let currentUser = null;


let currentUpgrades = {

    drinkMachineLevel: 0,

    ingredientLevel: 0,

    trayCapacity: 3

};


// =========================
// CHECK LOGIN
// =========================

if (
    !userId ||
    !localStorage.getItem("token")
) {

    showMessage(
        "Please log in first.",
        "red"
    );

    disableButtons();

} else {

    loadUpgradePage();
}


// =========================
// LOAD EVERYTHING
// =========================

async function loadUpgradePage() {

    try {

        await loadUser();

        await loadUpgrades();

        updateDisplay();

    } catch (error) {

        console.error(
            "Error loading upgrade page:",
            error
        );

        showMessage(
            "Unable to load your upgrade information.",
            "red"
        );
    }
}


// =========================
// LOAD USER
// =========================

async function loadUser() {

    const response =
        await fetch(
            `${API_URL}/users/${userId}`,
            {
                headers:
                    getAuthHeaders()
            }
        );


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


    if (!response.ok) {

        throw new Error(
            "Failed to load user."
        );
    }


    currentUser =
        await response.json();


    console.log(
        "Loaded user:",
        currentUser
    );
}


// =========================
// LOAD UPGRADES
// =========================

async function loadUpgrades() {

    const response =
        await fetch(
            `${API_URL}/users/${userId}/upgrades`,
            {
                headers:
                    getAuthHeaders()
            }
        );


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


    if (!response.ok) {

        throw new Error(
            "Failed to load upgrades."
        );
    }


    currentUpgrades =
        await response.json();


    console.log(
        "Loaded upgrades:",
        currentUpgrades
    );
}


// =========================
// UPDATE DISPLAY
// =========================

function updateDisplay() {

    // =========================
    // MONEY
    // =========================

    moneyElement.textContent =
        `💰 $${Number(
            currentUser.money
        ).toFixed(0)}`;


    // =========================
    // DRINK MACHINE
    // =========================

    drinkLevelElement.textContent =
        currentUpgrades
            .drinkMachineLevel;


    if (
        currentUpgrades
            .drinkMachineLevel >= 5
    ) {

        drinkCostElement.textContent =
            "MAX LEVEL";

        drinkButton.disabled =
            true;

    } else {

        const cost =
            50 *
            (
                currentUpgrades
                    .drinkMachineLevel +
                1
            );


        drinkCostElement.textContent =
            `💰 $${cost}`;


        drinkButton.disabled =
            Number(
                currentUser.money
            ) < cost;
    }


    // =========================
    // INGREDIENTS
    // =========================

    ingredientLevelElement.textContent =
        currentUpgrades
            .ingredientLevel;


    if (
        currentUpgrades
            .ingredientLevel >= 5
    ) {

        ingredientCostElement.textContent =
            "MAX LEVEL";

        ingredientButton.disabled =
            true;

    } else {

        const cost =
            50 *
            (
                currentUpgrades
                    .ingredientLevel +
                1
            );


        ingredientCostElement.textContent =
            `💰 $${cost}`;


        ingredientButton.disabled =
            Number(
                currentUser.money
            ) < cost;
    }


    // =========================
    // TRAY
    // =========================

    trayCapacityElement.textContent =
        currentUpgrades
            .trayCapacity;


    if (
        currentUpgrades
            .trayCapacity >= 5
    ) {

        trayCostElement.textContent =
            "MAX LEVEL";

        trayButton.disabled =
            true;

    } else {

        trayCostElement.textContent =
            "💰 $150";


        trayButton.disabled =
            Number(
                currentUser.money
            ) < 150;
    }
}


// =========================
// DRINK MACHINE
// =========================

async function buyDrinkMachine() {

    await buyUpgrade(
        "drink-machine",
        "Drink Machine"
    );
}


// =========================
// INGREDIENTS
// =========================

async function buyIngredients() {

    await buyUpgrade(
        "ingredients",
        "Ingredients"
    );
}


// =========================
// TRAY
// =========================

async function buyTray() {

    await buyUpgrade(
        "tray",
        "Tray"
    );
}


// =========================
// GENERIC UPGRADE PURCHASE
// =========================

async function buyUpgrade(
    upgradeType,
    upgradeName
) {

    try {

        showMessage(
            "Processing purchase...",
            "black"
        );


        const response =
            await fetch(
                `${API_URL}/users/${userId}/upgrades/${upgradeType}`,
                {
                    method: "PUT",

                    headers:
                        getAuthHeaders()
                }
            );


        const data =
            await response.json();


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


        if (!response.ok) {

            showMessage(
                data.message ||
                "Unable to purchase upgrade.",
                "red"
            );

            return;
        }


        // =========================
        // UPDATE USER
        // =========================

        currentUser =
            data.user;


        // =========================
        // RELOAD UPGRADES
        // =========================

        await loadUpgrades();


        // =========================
        // UPDATE DISPLAY
        // =========================

        updateDisplay();


        // =========================
        // SUCCESS MESSAGE
        // =========================

        showMessage(
            `${upgradeName} upgraded successfully! You spent $${data.cost}.`,
            "green"
        );


        console.log(
            "Upgrade purchased:",
            data
        );

    } catch (error) {

        console.error(
            "Purchase error:",
            error
        );


        showMessage(
            "Something went wrong while purchasing the upgrade.",
            "red"
        );
    }
}


// =========================
// SHOW MESSAGE
// =========================

function showMessage(
    message,
    color = "black"
) {

    if (!messageElement) {
        return;
    }


    messageElement.textContent =
        message;


    messageElement.style.color =
        color;
}


// =========================
// DISABLE BUTTONS
// =========================

function disableButtons() {

    if (drinkButton) {
        drinkButton.disabled =
            true;
    }


    if (ingredientButton) {
        ingredientButton.disabled =
            true;
    }


    if (trayButton) {
        trayButton.disabled =
            true;
    }
}


// =========================
// BUTTON EVENTS
// =========================

if (drinkButton) {

    drinkButton.addEventListener(
        "click",
        buyDrinkMachine
    );
}


if (ingredientButton) {

    ingredientButton.addEventListener(
        "click",
        buyIngredients
    );
}


if (trayButton) {

    trayButton.addEventListener(
        "click",
        buyTray
    );
}