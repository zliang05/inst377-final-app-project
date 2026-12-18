const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/home.html', { root: __dirname });
});

app.get('/recipes', async (req, res) => {
  const { data, error } = await supabase.from('recipes').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/api/search/:query', async (req, res) => {
  const searchQuery = req.params.query;
  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchQuery)}`);
  const result = await response.json();

  res.json(result.meals || []);

});

app.post('/api/recipes', async (req, res) => {
  const mealId = req.body.mealId;
  const mealName = req.body.mealName;
  const mealImage = req.body.mealImage;
  const instructions= req.body.instructions;

  const { data, error } = await supabase
    .from('recipes')
    .insert([
      {
        meal_id: mealId, 
        meal_name: mealName,
        meal_image: mealImage,
        instructions: instructions
      }
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/meal-plans', async (req, res) => {
  const {data, error} = await supabase.from('meal_plans').select();

  if (error) {
    res.status(500).json({message: error.message});
  } else {
    res.json(data);
  }
});

app.post('/meal-plans', async (req, res) => {
  const {mealId, mealName, plannedDate} = req.body;
  const {data, error} = await supabase.from('meal_plans').insert([{
    meal_id: mealId,
    meal_name: mealName,
    planned_date: plannedDate
  }]).select();

  if (error) {
    res.status(500).json({message: error.message});
  } else {
    res.json(data);
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
