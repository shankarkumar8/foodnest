import { useContext } from "react";
import "./Cart.css";
import { CartContextData } from "../../Context/CartContext";
import { food_list } from "../../assets/frontend_assets/assets";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    addToCart,
    decreaseQuantity,
    totalQuantity
  } = useContext(CartContextData);

  const cartKeys = Object.keys(cartItems);

  const filterData = food_list.filter((ele) => {
    return cartKeys.includes(String(ele.id));
  });

  return (
    <main className="cart-page">

      <div className="cart-header">
        <h1>My Cart</h1>
        <p>Enjoy your favourite food with FoodNest!</p>
      </div>

      <section className="cart-container">

        <div className="cart-items-section">
          {filterData.length > 0 ? (
            filterData.map((ele) => (
              <div className="cart-item" key={ele.id}>

                <div className="cart-item-image">
                  <img src={ele.image} alt={ele.name} />
                </div>

                <div className="cart-item-details">
                  <h2>{ele.name}</h2>

                  <h4>₹{ele.price}</h4>

                  <div className="cart-item-actions">

                    <div className="quantity-box">
                      <button onClick={() => decreaseQuantity(ele.id)}>
                        -
                      </button>

                      <span>{cartItems[ele.id]}</span>

                      <button onClick={() => addToCart(ele.id)}>
                        +
                      </button>
                    </div>

                    <button
                      className="remove-cart-btn"
                      onClick={() => removeFromCart(ele.id)}
                    >
                      Remove Item
                    </button>

                  </div>
                </div>

                <div className="cart-item-total">
                  ₹{ele.price * cartItems[ele.id]}
                </div>

              </div>
            ))
          ) : (
            <div className="empty-cart">
              <h2>Your Cart is Empty!</h2>
              <p>Explore our menu and add your favourite dishes.</p>
            </div>
          )}
        </div>

        <aside className="cart-summary">
          <h2>Cart Summary</h2>

          <div className="summary-row">
            <span>Total Quantity</span>
            <span>{totalQuantity}</span>
          </div>

          <div className="summary-row">
            <span>Total Items</span>
            <span>{filterData.length}</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Cart Total</span>
            <span>
              ₹{filterData.reduce(
                (total, ele) => total + ele.price * cartItems[ele.id],
                0
              )}
            </span>
          </div>

          <button className="checkout-btn" disabled={filterData.length === 0}>
            Proceed to Checkout →
          </button>
        </aside>

      </section>
    </main>
  );
};

export default Cart;