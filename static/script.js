document.addEventListener("DOMContentLoaded", function () {
  const ingredients = [
    "flour", "milk", "eggs", "sugar", "baking powder", "almond flour",
    "almond milk", "vanilla extract", "chickpeas", "cucumber", "tomatoes",
    "red onion", "parsley", "lemon juice", "olive oil", "spaghetti",
    "ground beef", "onion", "garlic", "tomato paste", "parmesan cheese",
    "salt", "pepper", "potatoes", "butter", "carrots", "celery",
    "vegetable broth", "cocoa powder", "brown sugar", "chocolate chips",
    "zucchini", "eggplant", "bell peppers", "balsamic vinegar", "avocado",
    "basil"
  ];

  const columnContainer = document.querySelector(".column-container .column");
  const selectedIngredientsContainer = document.getElementById("selected-vegetables");
  const searchBar = document.getElementById("search-bar");
  const recipesContainer = document.getElementById("recipes-container");

  function loadIngredients(items) {
    columnContainer.innerHTML = "";

    items.forEach(item => {
      const ingredientElement = document.createElement("a");
      ingredientElement.href = "#";
      ingredientElement.textContent = item;
      ingredientElement.setAttribute("data-item", item);
      ingredientElement.innerHTML += `<i class="fa-solid fa-cart-plus"></i>`;
      ingredientElement.addEventListener("click", (event) => {
        event.preventDefault();
        addIngredient(item);
      });
      columnContainer.appendChild(ingredientElement);
    });
  }

  function addIngredient(ingredient) {
    if (!Array.from(selectedIngredientsContainer.children).some(button => button.textContent === ingredient)) {
      const ingredientButton = document.createElement("button");
      ingredientButton.textContent = ingredient;
      ingredientButton.classList.add("vegetable-button");

      ingredientButton.addEventListener("click", () => {
        ingredientButton.remove();
      });

      selectedIngredientsContainer.appendChild(ingredientButton);
    }
  }

  function filterIngredients(query) {
    const filteredItems = ingredients.filter(ingredient => ingredient.toLowerCase().includes(query.toLowerCase()));
    loadIngredients(filteredItems);
  }

  function fetchRecipes() {
    const selectedIngredients = Array.from(selectedIngredientsContainer.children).map(button => button.textContent);

    if (selectedIngredients.length === 0) {
      alert("Please select at least one ingredient.");
      return;
    }

    fetch("/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ ingredients: selectedIngredients })
    })
      .then(response => response.json())
      .then(data => displayRecipes(data))
      .catch(error => console.error("Error fetching recipes:", error));
  }

  function displayRecipes(recipes) {
    recipesContainer.innerHTML = "";
    if (recipes.length === 0) {
      recipesContainer.innerHTML = "<p>No recipes found.</p>";
      return;
    }

    recipes.forEach(recipe => {
      const recipeCard = document.createElement("div");
      recipeCard.classList.add("recipe-card");

      recipeCard.innerHTML = `
        <h3>${recipe.name}</h3>
        <p><strong>Ingredients:</strong> ${recipe.ingredients.join(", ")}</p>
        <p><strong>Instructions:</strong> ${recipe.instructions}</p>
        <p><strong>Category:</strong> ${recipe.category}</p>
        <p><strong>Cooking Time:</strong> ${recipe.cooking_time} minutes</p>
        <p><strong>Vegan:</strong> ${recipe.vegan ? "Yes" : "No"}</p>
        <p><strong>Gluten-Free:</strong> ${recipe.gluten_free ? "Yes" : "No"}</p>
        <p><strong>Calories:</strong> ${recipe.calories} kcal</p>
      `;

      recipesContainer.appendChild(recipeCard);
    });
  }

  searchBar.addEventListener("input", (event) => {
    const query = event.target.value.trim();
    filterIngredients(query);
  });

  const searchButton = document.getElementById("magnifying");
  searchButton.addEventListener("click", fetchRecipes);

  loadIngredients(ingredients);
});
