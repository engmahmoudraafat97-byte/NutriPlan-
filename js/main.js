/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */
 import {state ,mealLog} from './state/appState.js'


import { MealGetApi } from './api/mealdb.js';

import { MealsDisplay } from './ui/components.js';
import { setEventsFiltterCategory } from './ui/events.js';

import { setEventDisplayDetails , setEventNavLinks ,setEventTrashAllFoodLog , setEventTrashFoodLog } from './ui/events.js';
 
const mealsDisplay = new MealsDisplay();
const mealGetApi = new MealGetApi();
// console.log("state",state.allRecipes);



async function init() {
    console.log("App started.");

    await state.getAllRecipes();
    await state.getSearchProducts("pep");
     console.log("product " ,state.searchProducts);
    // console.log("meals",state.allRecipes);
    mealsDisplay.displayMeals(state.allRecipes);
    setEventDisplayDetails();
    
    setEventsFiltterCategory(state.allRecipes);
    setEventNavLinks();
    
    mealsDisplay.displayFoodLog();
   
   setEventTrashAllFoodLog();
   setEventTrashFoodLog();
}

init();


