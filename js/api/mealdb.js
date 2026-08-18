// import {state } from '../state/appState.js'

//  const allMealsUrl = "https://nutriplan-api.vercel.app/api/meals/search";

const allMealsUrl = "https://nutriplan-api.vercel.app/api/meals/search";
const mealById = "https://nutriplan-api.vercel.app/api/meals/52772";

export class MealGetApi {
  async getAllMeals() {
    const response = await fetch(allMealsUrl);
    const data = await response.json();

    return data.results;
  }

  async getMealById(mealId) {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/${mealId}`,
    );
    const data = await response.json();

    // console.log("getMealById",data.result);

    return data.result;
  }

  async analyzeNutrition(recipeName, ingredients) {
    const response = await fetch(
      "https://nutriplan-api.vercel.app/api/nutrition/analyze",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "x-api-key": "hwmTSo07DgfiUP7PCLOSn4VOnOab488mltrfYqud",
        },

        body: JSON.stringify({
          recipeName: recipeName,
          ingredients: ingredients,
        }),
      },
    );

    const data = await response.json();

    return data;
  }
 async searchProductsApi(nameProduct) {

    const urlProductSearch =
        `https://nutriplan-api.vercel.app/api/products/search?q=${encodeURIComponent(nameProduct)}&page=1&limit=24`;

    const response = await fetch(urlProductSearch);

    const data = await response.json();

    return data.results;
}


}
