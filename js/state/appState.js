

import {MealGetApi} from '../api/mealdb.js'

const mealGetApi = new MealGetApi();






 export const state={
    allRecipes : [] ,
     selectedMealById: null,
      ingredients: null ,
        nutritionFacts :null ,
        searchProducts :null ,
          async getAllRecipes() {
        this.allRecipes = await mealGetApi.getAllMeals();
        
    },
     async  getMealById(mealId){
        this.selectedMealById = await  mealGetApi.getMealById(mealId);
       this.ingredients =  this.selectedMealById.ingredients.map(
                item => item.ingredient  );
     
 
    //    console.log("ingredients",this.ingredients);

      },

     async  getNutritionFacts(){
       this.nutritionFacts= await  mealGetApi.analyzeNutrition(this.selectedMealById, this.ingredients);
       console.log(this.nutritionFacts);
      } ,
       async getSearchProducts(nameProduct){
          this.searchProducts = await mealGetApi.searchProductsApi(nameProduct);
       }

 };

//  state.allRecipes = await mealGetApi.getAllMeals();

export let mealLog = JSON.parse(localStorage.getItem("mealLog")) || [];

const savedMeal = JSON.parse(localStorage.getItem("mealLog"));

// console.log("local", savedMeal);
// console.log(savedMeal.nutrition.calories);