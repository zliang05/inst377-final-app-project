1. installation and dependencies
    Requirements:
        Node.js
        npm
        Git
        Supabase account

    Clone the repository:
        git clone https://github.com/zliang05/inst377-final-app-project.git
        cd inst377-final-app-project
        npm install

    Create a .env file in the project root and put:
        SUPABASE_URL=https://jzqhieviwxtttamtodlq.supabase.co
        SUPABASE_KEY=sb_publishable_z89864kvyY26hTnorpEdYg_AhOX8nmF

2. Running the Application
    Open:
        https://inst377-final-app-project-rd91ec3zh-zliang05.vercel.app/
        The application is deployed using Vercel

3. Testing
    Testing is currently performed manually through the browser
        Search for recipes
        Save and retrieve recipes
        View recipe ingredients and instructions
        Add meals to the calendar
        Refresh the page to confirm saved data remains available

4. API Documentation
    a. 
        Method: GET
        Endpoint: /api/search/:query
        Description: Searches TheMealDB for recipes.
    b. 
        Method: GET
        Endpoint: /recipes
        Description: Retrieves saved recipes from Supabase.
    c. 
        Method: POST
        Endpoint: /api/recipes
        Description: Saves a recipe to Supabase
    d. 
        Method: GET
        Endpoint: /meal-plans
        Description: Retrieves saved recipes meal plans
    e. 
        Method: POST
        Endpoint: /meal-plans
        Description: Saves a meal plan to Supabase.
    
    Database Tables
        recipes:
            id
            meal_id
            meal_name
            meal_image
            instructions
        
        meal_plans
            id
            meal_id
            meal_name
            planned_date
        
5. Known Bugs and Future Development
    Known Limitations
        a. 
            meal plans currently require users to manually enter meal names
        b. 
            Automated testing is not implemented
        c. 
            user authentication is not available
        
    Future Development
        a.
            add user authentication
        b.
            allow users to select saved recipes when planning meals
        c. 
            add editing and deleting functionality 
        d. 
            add automated tests



