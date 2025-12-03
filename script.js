let totalAmount = document.getElementById("total-amount");
let userAmount = document.getElementById("user-amount");
const checkAmountButton = document.getElementById("check-amount");
const totalAmountButton = document.getElementById("total-amount-button");
const productTitle = document.getElementById("product-title");
const errorMessage = document.getElementById("budget-error");
const productTitleError = document.getElementById("product-title-error");
const amount = document.getElementById("amount");
const expenditureValue = document.getElementById("expenditure-value");
const balanceValue = document.getElementById("balance-amount");
const list = document.getElementById("list");
let tempAmount = 0;

const parseNumber = (value) => parseInt(value) || 0;

// ------------------ SET BUDGET ------------------
totalAmountButton.addEventListener("click", () => {
    tempAmount = parseNumber(totalAmount.value);

    if (tempAmount <= 0) {
        errorMessage.classList.remove("hide");
    } else {
        errorMessage.classList.add("hide");
        amount.innerText = tempAmount;
        balanceValue.innerText = tempAmount - parseNumber(expenditureValue.innerText);
        totalAmount.value = "";
    }
});

// Disable buttons
const disableButtons = (bool) => {
    let editButtons = document.getElementsByClassName("edit");
    Array.from(editButtons).forEach((element) => {
        element.disabled = bool;
    });
};

// Edit/Delete handler
const modifyElement = (element, edit = false) => {
    let parentDiv = element.parentElement;
    let parentAmount = parseNumber(parentDiv.querySelector(".amount").innerText);

    let currentExpense = parseNumber(expenditureValue.innerText);
    let currentBalance = parseNumber(balanceValue.innerText);

    expenditureValue.innerText = currentExpense - parentAmount;
    balanceValue.innerText = currentBalance + parentAmount;

    if (edit) {
        let parentText = parentDiv.querySelector(".product").innerText;
        productTitle.value = parentText;
        userAmount.value = parentAmount;
        disableButtons(true);
    }

    parentDiv.remove();
};

// Create new expense row
const listCreator = (expenseName, expenseValue) => {
    let subListContent = document.createElement("div");
    subListContent.classList.add("sublist-content", "flex-space");

    subListContent.innerHTML = `
        <p class="product">${expenseName}</p>
        <p class="amount">${expenseValue}</p>
    `;

    let editButton = document.createElement("button");
    editButton.classList.add("fa-solid", "fa-pen-to-square", "edit");
    editButton.style.fontSize = "1.2em";
    editButton.addEventListener("click", () => modifyElement(editButton, true));

    let deleteButton = document.createElement("button");
    deleteButton.classList.add("fa-solid", "fa-trash-can", "delete");
    deleteButton.style.fontSize = "1.2em";
    deleteButton.addEventListener("click", () => modifyElement(deleteButton));

    subListContent.appendChild(editButton);
    subListContent.appendChild(deleteButton);

    list.appendChild(subListContent);
};

// Add expense
checkAmountButton.addEventListener("click", () => {
    productTitleError.classList.add("hide");

    if (!userAmount.value || !productTitle.value) {
        productTitleError.classList.remove("hide");
        return;
    }

    let expenditure = parseNumber(userAmount.value);
    let currentExpense = parseNumber(expenditureValue.innerText);

    expenditureValue.innerText = currentExpense + expenditure;
    balanceValue.innerText = tempAmount - (currentExpense + expenditure);

    listCreator(productTitle.value, expenditure);

    productTitle.value = "";
    userAmount.value = "";

    disableButtons(false);
});
