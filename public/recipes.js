const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const recipeResults = document.getElementById('recipeResults');

searchForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (query === '') {
        return;
    }

    try {
        const response = await fetch(`/api/search/${encodeURIComponent(query)}`);
        const recipes = await response.json();

        recipeResults.innerHTML = '';

        if (recipes.length === 0) {
            recipeResults.textContent = 'No recipes found.';
            return;
        }

        recipes.forEach(function(recipe) {
            const card = document.createElement('div');
            card.className = 'recipe-card';

            const image = document.createElement('img');
            image.src = recipe.strMealThumb;
            image.alt = recipe.strMeal;

            const title = document.createElement('h3');
            title.textContent = recipe.strMeal;

            const saveButton = document.createElement('button');
            saveButton.textContent = 'Save Recipe';
            saveButton.addEventListener('click', function() {
                saveRecipe(recipe);
            });

            const viewButton = document.createElement('button');
            viewButton.textContent = 'View Recipe';
            viewButton.addEventListener('click', function() {
                showRecipeDetails(recipe);
            });

            card.appendChild(image);
            card.appendChild(title);
            card.appendChild(saveButton);
            card.appendChild(viewButton);

            recipeResults.appendChild(card);
        });

    } catch (error) {
        console.error('Error searching for recipes:', error);
        recipeResults.textContent = 'Unable to load recipes.';
    }
})

async function saveRecipe(recipe) {
    try {
        const response = await fetch('/api/recipes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                mealId: recipe.idMeal,
                mealName: recipe.strMeal,
                mealImage: recipe.strMealThumb,
                instructions: recipe.strInstructions
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Could not save recipe');
        }

        alert('Recipe saved successfully!');
        loadSavedRecipes();

    } catch (error) {
        console.error('Error saving recipe:', error);
        alert('Unable to save recipe.');
    }
}


async function loadSavedRecipes() {
    const savedRecipes = document.getElementById('savedRecipes');

    try {
        const response = await fetch('/recipes');
        const recipes = await response.json();

        savedRecipes.innerHTML = '';

        recipes.forEach(function(recipe) {
            const card = document.createElement('div');
            card.className = 'recipe-card';

            const image = document.createElement('img');
            image.src = recipe.meal_image;
            image.alt = recipe.meal_name;

            const title = document.createElement('h3');
            title.textContent = recipe.meal_name;

            card.appendChild(image);
            card.appendChild(title);

            savedRecipes.appendChild(card);
        });

    } catch (error) {
        console.error('Error loading saved recipes:', error);
        savedRecipes.textContent = 'Unable to load saved recipes.';
    }
}

function showRecipeDetails(recipe) {
    const detailsContent = document.getElementById('detailsContent');

    if (!detailsContent) {
        console.log('Recipe details section not found');
        return;
    }

    detailsContent.innerHTML = '';

    const heading = document.createElement('h3');
    heading.textContent = recipe.strMeal;

    const ingredients = document.createElement('ul');

    for (let i = 1; i <= 20; i++) {
        const ingredient = recipe[`strIngredient${i}`];
        const measurement = recipe[`strMeasure${i}`];

        if (ingredient && ingredient.trim() !== '') {
            const item = document.createElement('li');
            item.textContent = `${measurement} ${ingredient}`;
            ingredients.appendChild(item);
        }
    }

    const instructions = document.createElement('p');
    instructions.textContent = recipe.strInstructions;

    detailsContent.appendChild(heading);
    detailsContent.appendChild(ingredients);
    detailsContent.appendChild(instructions);
    detailsContent.scrollIntoView();
}

loadSavedRecipes();


