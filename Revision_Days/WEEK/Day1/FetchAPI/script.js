let meals = [];
let originalMeals = [];

async function fetchMeals() {
    const url = "https://www.themealdb.com/api/json/v1/1/search.php?f=a";
    const res = await fetch(url);
    const data = await res.json();
    meals = data.meals;
    originalMeals = [...meals];
    displayMeals(meals);
}

function displayMeals(list) {
    const container = document.getElementById("mealContainer");
    container.innerHTML = "";

    list.forEach(meal => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
            <p><b>Category:</b> ${meal.strCategory}</p>
            <p><b>Area:</b> ${meal.strArea}</p>
        `;

        container.appendChild(card);
    });
}

fetchMeals();


function sortByNameAZ() {
    let sorted = [...meals].sort((a, b) => a.strMeal.localeCompare(b.strMeal));
    displayMeals(sorted);
}

function sortByNameZA() {
    let sorted = [...meals].sort((a, b) => b.strMeal.localeCompare(a.strMeal));
    displayMeals(sorted);
}

function sortByAreaAZ() {
    let sorted = [...meals].sort((a, b) => a.strArea.localeCompare(b.strArea));
    displayMeals(sorted);
}

function sortByAreaZA() {
    let sorted = [...meals].sort((a, b) => b.strArea.localeCompare(a.strArea));
    displayMeals(sorted);
}

function resetData() {
    displayMeals(originalMeals);
}

document.getElementById("searchInput").addEventListener("input", function () {
    const value = this.value.toLowerCase();

    const filtered = meals.filter(meal =>
        meal.strMeal.toLowerCase().includes(value) ||
        meal.strCategory.toLowerCase().includes(value)
    );

    displayMeals(filtered);
});
