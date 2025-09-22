import React from "react";
import "./Header.css";

const Header = ({ cart, showCart, setShowCart, removecart, fetchRecipeDetails }) => {
  return (
    <>
      <div className="header-app">
        <div className="header-container">
          <div className="header-title">
            <p>MealMind</p>
          </div>
          <div className="header-content">
              
              <button
                className="cart-button"
                onClick={() => setShowCart(!showCart)}
              >
                🛒 ({cart.length}){" "}
              </button>
            </div>
        </div>
        {showCart && (
          <div className="cart-dropdown">
            <button onClick={()=>setShowCart(false)} className="close-cart">
             <i className="fa-solid fa-xmark fa-xl"></i>
            </button  >
            {cart.length >0 ?(
                          cart.map((item) => (
                <div key={item.idMeal} className="cart-item">
                <img
                      src={item.strMealThumb}
                      alt={item.strMeal}
                      width="60"
                    />
                <p>{item.strMeal}</p>
                <button onClick={()=>fetchRecipeDetails(item.idMeal)}>
                  view recipe
                </button>
                <button onClick={() =>removecart(item.idMeal)} className="cart-item-remove-btn" >
                    <i className="fa-solid fa-xmark fa-xl"></i>
                </button>
              </div>
            ))
            )
          :(
            <div className="empty-cart">
              <p>😋 No items yet!</p>
              <p>Find a recipe and click <b>Add to Cart</b>.</p>
            </div>
          )}
          </div>
        )}
      </div>
    </>
  );
};
export default Header;
