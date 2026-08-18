        
import {MealsDisplay} from './components.js';
import { mealLog, state } from '../state/appState.js'; 
 
const mealsDisplay = new MealsDisplay();

export function setEventsFiltterCategory(meal){
    const btnCategory  = document.querySelectorAll("#categories-grid [data-category]")
    const btnAllMeals = document.querySelector('#meal-categories-section button')
    btnCategory.forEach(btn => {
        btn.addEventListener("click",function(e){
           
            
          mealsDisplay.displayMealsByCategories(meal,btn.dataset.category);
        //   console.log(btn.dataset.category)
        setEventDisplayDetails();
        })
        
    });
    btnAllMeals.addEventListener("click",function(e){
        // console.log("view all ");
        mealsDisplay.displayMeals(meal);

        setEventDisplayDetails();
        setEventNavLinks();
    })
  
}
export function setEventDisplayDetails(){
            const  btnCardDetails = document.querySelectorAll('#recipes-grid .recipe-card') ;
            const  allRecipesSection = document.querySelector('#all-recipes-section') ;
            const   mealCategoriesSection = document.querySelector('#meal-categories-section');
            const  searchFiltersSection = document.querySelector('#search-filters-section');
            const  mealDetails = document.querySelector('#meal-details');
          

    btnCardDetails.forEach((meal)=>{
        meal.addEventListener("click",async function(e){
           allRecipesSection.classList.add("hidden");
           mealCategoriesSection.classList.add("hidden");
           searchFiltersSection.classList.add("hidden");
           mealDetails.classList.remove("hidden");
           const mealId = this.dataset.mealId ;
        //    console.log(mealId) ;
           await state.getMealById(mealId);
          await  state.getNutritionFacts();
         
        //    console.log("gggggggg " , state.selectedMealById);
          await  mealsDisplay.displayMealDetails( mealId);
           setEventBackToAllMeal();
           setEventLogThisMeal();
            setEventNavLinks();
        });
    });
}

export function setEventBackToAllMeal(){
        
            const  allRecipesSection = document.querySelector('#all-recipes-section') ;
            const   mealCategoriesSection = document.querySelector('#meal-categories-section');
            const  searchFiltersSection = document.querySelector('#search-filters-section');
            const  mealDetails = document.querySelector('#meal-details');
  const btnBack =document.querySelector("#back-to-meals-btn") 

            btnBack.addEventListener("click",  function(e){
                mealCategoriesSection.classList.remove("hidden");
           searchFiltersSection.classList.remove("hidden");
            allRecipesSection.classList.remove("hidden");
           mealDetails.classList.add("hidden");
        //    console.log(state.allRecipes);
                     mealsDisplay.displayMeals(state.allRecipes);
                     setEventDisplayDetails();
                     setEventNavLinks();


            });
}

export function setEventLogThisMeal(){
    const btnLogMeal = document.querySelector("#log-meal-btn");
    const alertLogMeal =  document.querySelector("#alertLogMeal");
     btnLogMeal.addEventListener("click", function(e){
        console.log("btn log ");
        mealsDisplay.displayLogMealAlert();
        alertLogMeal.classList.remove("hidden");
        setEventCanselLogThisMeal();
         seteventBtnConfirmMeal();
     });
}
export function setEventCanselLogThisMeal(){
    const btnCanselLogMeal = document.querySelector("#cancel-log-meal");
    const alertLogMeal =  document.querySelector("#alertLogMeal");
   
     btnCanselLogMeal.addEventListener("click", function(e){
        console.log("btnCanselLogMeal  ");
         alertLogMeal.classList.add("hidden");
         
     });
}
// export function setEventAddLogThisMeal(){
//     const btnCanselLogMeal = document.querySelector("#cancel-log-meal");
//     const alertLogMeal =  document.querySelector("#alertLogMeal");
   
//      btnCanselLogMeal.addEventListener("click", function(e){
//         console.log("btnCanselLogMeal  ");
//          alertLogMeal.classList.add("hidden");
         
//      });
// }
  
export function setEventNavLinks(){
    const sidebar = document.querySelectorAll("#sidebar .nav-link");
    const  searchFiltersSection = document.querySelector('#search-filters-section');
    const   mealCategoriesSection = document.querySelector('#meal-categories-section');
      const  allRecipesSection = document.querySelector('#all-recipes-section') ;
            const  mealDetails = document.querySelector('#meal-details');
      const      productsSection    = document.querySelector("#products-section")  ;     
      const      foodlogSection    = document.querySelector("#foodlog-section")  ;     
                      
     
    sidebar.forEach((link,index) => {
        link.addEventListener("click",function (e){
           // Hide all sections first
           searchFiltersSection.classList.add("hidden");
           mealCategoriesSection.classList.add("hidden");
           allRecipesSection.classList.add("hidden");
           mealDetails.classList.add("hidden");
           productsSection.classList.add("hidden");
           foodlogSection.classList.add("hidden");

           switch (index){
            case 0:
                searchFiltersSection.classList.remove("hidden");
                mealCategoriesSection.classList.remove("hidden");
                allRecipesSection.classList.remove("hidden");
                console.log("Home section");
                break ;
            case 1:
                productsSection.classList.remove("hidden");
                setEventSearchOfProduct();
                console.log("Products section");
                break ;
            case 2: 
               foodlogSection.classList.remove("hidden");
                console.log("Food log section");
                mealsDisplay.displaytodayClaories();
                break ;
           }
        });
        
    });
    

}
 
export function seteventBtnConfirmMeal(){
    const BtnConfirmMeal = document.querySelector("#confirm-log-meal");
    BtnConfirmMeal.addEventListener("click", function(e){
        console.log("save");
        mealsDisplay.saveFoodLog();
        mealsDisplay.displayFoodLog();
        setEventTrashAllFoodLog();
        setEventTrashFoodLog();
    })

}


export function setEventTrashFoodLog(){
      
    const  btnRemoveFoodlogItem = document.querySelectorAll(".remove-foodlog-item");
      if (!btnRemoveFoodlogItem) return; 
      
      btnRemoveFoodlogItem.forEach((element,index) => {
        element.addEventListener("click",function(e){
            
            mealLog.splice(index, 1);
            localStorage.setItem("mealLog", JSON.stringify(mealLog));
             mealsDisplay.displayFoodLog();
             setEventTrashFoodLog();
        })
      });
 

}
export function setEventTrashAllFoodLog(){
    const clearFoodlog = document.querySelector("#clear-foodlog");

    if (!clearFoodlog) return; 

    clearFoodlog.addEventListener("click", function (e) {
        
        
        mealLog.length = 0;
        localStorage.setItem("mealLog", JSON.stringify(mealLog));
        // console.log("mealLog.length event", mealLog.length);
        // console.log(localStorage.getItem("mealLog"));
        mealsDisplay.displayFoodLog();
    });
}

 export function setEventSearchOfProduct(){
    const btnSearchProduct = document.querySelector("#search-product-btn");
    const inputSearch = document.querySelector("#product-search-input");

    if (!btnSearchProduct || !inputSearch) return;

    btnSearchProduct.addEventListener("click", async function (e) {
        console.log("done search");
        await state.getSearchProducts(inputSearch.value);

        console.log("api inputSearch.value ", inputSearch.value);
        console.log("api return ", state.searchProducts);
        mealsDisplay.displaySearchProduct();
    });
 }

 