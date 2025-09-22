import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import Header from "./Header/Header.jsx";

function App() {
  const [input, setInput] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [inputBeforeClear, setInputBeforeClear] = useState("");
 
  const [showCart, setShowCart] = useState(false);

  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});

useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchRecipesForIngredient();
    }
  };

  const fetchRecipesForIngredient = async (ingredient) => {
    if (!input.trim()) return;
    setInputBeforeClear(input);
    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${input}`
      );
      setRecipes(response.data.meals || []);
      setInput("");
    } catch (error) {
      console.error("Error fetching recipes", error);
    }
  };

  const fetchRecipeDetails = async (idMeal) => {
    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`
      );
      setSelectedRecipe(response.data.meals[0]);
    } catch (error) {
      console.error("Error fetching recipe details", error);
    }
  };

  const addtocart = (recipe) => {
  if (cart.some((item) => item.idMeal === recipe.idMeal)) {
    setCart(cart.filter((item)=>item.idMeal !== recipe.idMeal));
  }
  else {
    setCart([...cart,recipe]);
  }
};

  const removecart = (idMeal)=>{
    setCart(cart.filter((item)=>item.idMeal !== idMeal));
  }
  
  

  const steps = selectedRecipe?.strInstructions
    ? selectedRecipe.strInstructions
        .split(". ")
        .filter((step) => step.trim() !== "")
    : [];

  return (
    <>
      <div className={`app-container ${selectedRecipe ? "blur-bg" : ""}`}>
        <div className="app-content">
          <div className="Header-content-info">
            <Header cart={cart} showCart={showCart} setShowCart={setShowCart} setCart={setCart} removecart={removecart} fetchRecipeDetails={fetchRecipeDetails}/>
          </div>
          <div className="input-content">
            <div className="input">
              <input
                type="text"
                name="input"
                id="input"
                value={input}
                onKeyDown={handleKeyDown}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter your ingredients"
              />
            </div>
            <div className="get-recipe">
              <button onClick={fetchRecipesForIngredient}>Get Recipes</button>
            </div>
          </div>

          <div className="current-recipe">
            {input === "" && recipes.length > 0 && (
              <p className="current-ingredient">
                ...Current Ingredient: {inputBeforeClear}...
              </p>
            )}
          </div>
          <div className="recipes-list">
            <div className="recipes-content">
              {recipes.length > 0 ? (
                recipes.map((recipe) => (
                  <div key={recipe.idMeal} className="recipe-card">
                    <img
                      src={recipe.strMealThumb}
                      alt={recipe.strMeal}
                      width="90"
                    />
                    <p>{recipe.strMeal}</p>
                    <div className="recipe-card-btns">
                       <button className="view-recipe-btn" onClick={() => fetchRecipeDetails(recipe.idMeal)}>
                      View Recipe
                    </button>
                    <button onClick={() => addtocart(recipe)} className={`add-cart-btn ${cart.some((item) => item.idMeal === recipe.idMeal) ? "active" : ""}`}>
                       <i className={cart.some((item) => item.idMeal === recipe.idMeal)  ? "fa-solid fa-heart"  : "fa-regular fa-heart"}></i>
                    </button>
                    </div>
                   
                  </div>
                ))
              ) : (
                <div className="witout-recipe">
                  <p className="no-recipe">No Recipes Found</p>
                </div>
              )}
            </div>
          </div>
          {selectedRecipe && (
            <div className="recipe-details">
              <h1>{selectedRecipe.strMeal}</h1>
              <h4>Country : {selectedRecipe.strArea}</h4>
              <h3>Instruction :</h3>

              <ul>
                {steps.map((step, index) => (
                  <li key={index}>{step.trim()}</li>
                ))}
              </ul>

              <div className="btn-slected-recipe">
                <button className="youtube-btn">
                  <a href={selectedRecipe.strYoutube}>Youtube</a>
                </button>
                <button className="btn" onClick={() => setSelectedRecipe(null)}>
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
