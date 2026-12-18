
async function loadFeaturedRecipes() {
    const featuredRecipes = document.getElementById('featuredRecipes');

    try {
        const response = await fetch('/api/search/chicken');
        const recipes = await response.json();

        featuredRecipes.innerHTML = '';

        recipes.slice(0, 5).forEach(function(recipe) {
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';

            const image = document.createElement('img');
            image.src = recipe.strMealThumb;
            image.alt = recipe.strMeal;
            image.style.width = '100%';

            const title = document.createElement('h3');
            title.textContent = recipe.strMeal;

            slide.appendChild(image);
            slide.appendChild(title);

            featuredRecipes.appendChild(slide);
        });

        new Swiper('.swiper', {
            slidesPerView: 3,
            spaceBetween: 20,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev'
            }
        });

    } catch (error) {
        console.error('Error loading featured recipes:', error);
        featuredRecipes.textContent = 'Unable to load featured recipes.';
    }
}

async function loadMealCalendar() {
    const calendarElement = document.getElementById('calendar');

    try {
        const response = await fetch('/meal-plans');
        const mealPlans = await response.json();
        const calendarEvents = mealPlans.map(function(meal) {
            return {
                title: meal.meal_name,
                start: meal.planned_date
            };
        });
        const calendar = new FullCalendar.Calendar(calendarElement, {
            initialView: 'dayGridMonth',
            selectable: true,
            events: calendarEvents,

            dateClick: async function(info) {
                const mealName = prompt('What meal would you like to plan?');

                if (!mealName) {
                    return;
                }

                try {
                    const saveResponse = await fetch('/meal-plans', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            mealId: 'custom',
                            mealName: mealName,
                            plannedDate: info.dateStr
                        })
                    });

                    if (!saveResponse.ok) {
                        throw new Error('Could not save meal plan');
                    }

                    calendar.addEvent({
                        title: mealName,
                        start: info.dateStr
                    });

                    alert('Meal added successfully!');

                } catch (error) {
                    console.error(error);
                    alert('Unable to save meal.');
                }
            }
        });

        calendar.render();

    } catch (error) {
        console.error('Error loading meal plans:', error);
    }
}

loadMealCalendar();
loadFeaturedRecipes();
