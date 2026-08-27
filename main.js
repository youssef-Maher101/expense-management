const form = document.getElementById("form");
const expenseName = document.getElementById("expenseName");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const description = document.getElementById("description");
const btn = document.getElementById("btn");
const expenseNameError = document.getElementById("expenseNameError");
const amountError = document.getElementById("amountError");
const descriptionError = document.getElementById("descriptionError");
const categoryError = document.getElementById("categoryError");
const expensesContainer = document.getElementById("expensesContainer");
const sec2 = document.querySelector(".sec-2");
const deleteBtn = document.getElementById("delete");
const search = document.getElementById("search");
const filterCategory = document.getElementById("filterCategory");
const sortAmount = document.getElementById("sortAmount");
const totalExpenses = document.getElementById("totalExpenses");
const numberExpenses = document.getElementById("numberExpenses");
const averageExpense = document.getElementById("averageExpense");
const highestExpense = document.getElementById("highestExpense");
/********************************************************* */
let arr = JSON.parse(localStorage.getItem("expenses")) || [];
if (arr.length > 0) {
  sec2.style.display = "block";
  displayExpenses();
    calculateStatistics();
}
/*************************** *************************************** */

/*********** validation*************** */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isValid = true;

  if (expenseName.value.trim() === "") {
    isValid = false;
    expenseNameError.textContent = "Please enter expense name";
    expenseNameError.style.display = "block";
  } else {
    expenseNameError.style.display = "none";
  }

  if (amount.value.trim() === "" || Number(amount.value) <= 0) {
    isValid = false;
    amountError.textContent = "Please enter a valid amount";
    amountError.style.display = "block";
  } else {
    amountError.style.display = "none";
  }

  if (category.value.trim() === "") {
    isValid = false;
    categoryError.textContent = "Please enter a category";
    categoryError.style.display = "block";
  } else {
    categoryError.style.display = "none";
  }

  if (description.value.trim() === "") {
    isValid = false;
    descriptionError.textContent = "Please enter a description";
    descriptionError.style.display = "block";
  } else {
    descriptionError.style.display = "none";
  }

  if (isValid) {
    let obj = {
      expenseName: expenseName.value,
      amount: Number(amount.value),
      category: category.value,
      description: description.value,
    };

    arr.push(obj);
    localStorage.setItem("expenses", JSON.stringify(arr));
    clearForm();
    sec2.style.display = "block";
    displayExpenses();
    calculateStatistics();
  }
});

/******** claer form********** */
function clearForm() {
  ((expenseName.value = ""),
    (amount.value = ""),
    (category.value = ""),
    (description.value = ""));
}

/************ display********************* */

function displayExpenses(data = arr) {
  expensesContainer.innerHTML = "";

  data.forEach((expense) => {
    expensesContainer.innerHTML += `
            <div class="expense-card">

                <h3>${expense.expenseName}</h3>

                <p>Amount: ${expense.amount} EGP</p>

                <p>Category: ${expense.category}</p>

                <p>Description: ${expense.description}</p>
  
                        <div class="delete-btn" id="delete">delete</div>
                          
            </div>
        `;
  });
}
/***********search********* */

search.addEventListener("input", () => {
  let value = search.value.toLowerCase().trim();

  let filteredArr = arr.filter((expense) => {
    return expense.expenseName.toLowerCase().includes(value);
  });

  displayExpenses(filteredArr);
});

/***********delete********* */
expensesContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    let card = e.target.parentElement;
    let index = Array.from(expensesContainer.children).indexOf(card);

    arr.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(arr));
    displayExpenses();
    calculateStatistics();
  }
});

/**************filter catagory************* */
filterCategory.addEventListener("change", () => {
  let filteredArr = arr.filter((expense) => {
    if (filterCategory.value === "all") {
      return true; //يجيب كلو
    }

    return expense.category === filterCategory.value; //يجيب الي عملتلو سيليكت
  });

  displayExpenses(filteredArr);
});

/************** sortAmount************* */

sortAmount.addEventListener("change", () => {
  let sortedArr = arr.slice();

  if (sortAmount.value === "low") {
    sortedArr.sort((a, b) => {
      return Number(a.amount) - Number(b.amount);
    });
  }

  if (sortAmount.value === "high") {
    sortedArr.sort((a, b) => {
      return Number(b.amount) - Number(a.amount);
    });
  }

  displayExpenses(sortedArr);
});

/*************** calculateStatistics*************** */
function calculateStatistics() {
  let count = arr.length;

  let total = arr.reduce((sum, expense) => {
    return Number(sum + expense.amount);
  }, 0);

  let average = count === 0 ? 0 : total / count;

  let highest = arr.reduce((max, expense) => {
    return Math.max(max, expense.amount);
  }, 0);

  totalExpenses.textContent = `${total} EGP`;
  numberExpenses.textContent = count;
  averageExpense.textContent = `${average.toFixed(2)} EGP`;
  highestExpense.textContent = `${highest} EGP`;
}
