# MealMate Developer Manual

## 1. Installation and Dependencies

### Requirements
- Node.js
- npm
- Git
- Supabase account

### Installation

Clone the repository:

    git clone https://github.com/zliang05/inst377-final-app-project.git
    cd inst377-final-app-project
    npm install

### Environment Variables

Create a `.env` file in the project root and add:

    SUPABASE_URL=https://jzqhieviwxtttamtodlq.supabase.co
    SUPABASE_KEY=sb_publishable_z89864kvyY26hTnorpEdYg_AhOX8nmF

## 2. Running the Application

MealMate is deployed using Vercel.

**Live Application:** [Open MealMate](https://inst377-final-app-project-rd91ec3zh-zliang05.vercel.app/)

## 3. Testing

Testing is currently performed manually through the browser.

- Search for recipes.
- Save and retrieve recipes.
- View recipe ingredients and instructions.
- Add meals to the calendar.
- Refresh the page to confirm saved data remains available.

Automated testing has not yet been implemented.

## 4. API Documentation

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/search/:query` | Searches TheMealDB for recipes. |
| GET | `/recipes` | Retrieves saved recipes from Supabase. |
| POST | `/api/recipes` | Saves a recipe to Supabase. |
| GET | `/meal-plans` | Retrieves saved meal plans from Supabase. |
| POST | `/meal-plans` | Saves a meal plan to Supabase. |

### Database Tables

#### recipes

| Column | Description |
|---|---|
| `id` | Recipe record ID |
| `meal_id` | TheMealDB recipe ID |
| `meal_name` | Recipe name |
| `meal_image` | Recipe image URL |
| `instructions` | Recipe instructions |

#### meal_plans

| Column | Description |
|---|---|
| `id` | Meal plan record ID |
| `meal_id` | Recipe ID |
| `meal_name` | Planned meal name |
| `planned_date` | Scheduled date |

## 5. Known Bugs and Future Development

### Known Limitations
- Meal plans currently require users to manually enter meal names.
- Automated testing is not implemented.
- User authentication is not available.

### Future Development
- Add user authentication.
- Allow users to select saved recipes when planning meals.
- Add editing and deleting functionality.
- Implement automated tests.