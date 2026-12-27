import { useParams } from "react-router-dom";
import {restaurant_list,food_list} from "../../assets/frontend_assets/assets.js";
import "./RestaurantDetails.css";
import { useContext } from "react";
import { CartContextData } from "../../Context/CartContext.jsx";

const RestaurantDetails = () => {
    const {addToCart,decreaseQuantity,cartItems}=useContext(CartContextData)
    const { id } = useParams();

    const restaurant = restaurant_list.find(
        (item) => item.id === Number(id)
    );

    // filter the food list based on the restaurantId 
    const menuItems = food_list.filter((item) => 
        item.restaurantId === Number(id)
    )

    if (!restaurant) {
        return (
            <div className="rd-empty-state">
                <h2>Restaurant Not Found</h2>
                <p>Sorry, we couldn't find this restaurant.</p>
            </div>
        );
    }

    return (
        <main className="rd-page">

            {/* Hero Section */}
            <section className="rd-hero">
                <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="rd-hero-image"
                />

                <div className="rd-hero-overlay"></div>

                {restaurant.offer && (
                    <div className="rd-offer-tag">
                        <span>🔥</span>
                        {restaurant.offer}
                    </div>
                )}

                <div className="rd-hero-content">
                    <span className="rd-hero-label">
                        WELCOME TO
                    </span>

                    <h1>{restaurant.name}</h1>

                    <p>{restaurant.cuisines.join(" • ")}</p>
                </div>
            </section>

            {/* Restaurant Information */}
            <section className="rd-info-section">

                <div className="rd-info-heading">
                    <div>
                        <span className="rd-subtitle">
                            RESTAURANT DETAILS
                        </span>

                        <h2>{restaurant.name}</h2>

                        <p>{restaurant.location}</p>
                    </div>

                    <div className="rd-rating-box">
                        <span>★</span>
                        <strong>{restaurant.rating}</strong>
                        <small>Excellent</small>
                    </div>
                </div>

                <div className="rd-info-stats">

                    <div className="rd-stat">
                        <div className="rd-stat-icon">◷</div>
                        <div>
                            <span>Delivery Time</span>
                            <h4>{restaurant.deliveryTime}</h4>
                        </div>
                    </div>

                    <div className="rd-stat">
                        <div className="rd-stat-icon">₹</div>
                        <div>
                            <span>Average Cost</span>
                            <h4>₹{restaurant.priceForTwo} for two</h4>
                        </div>
                    </div>

                    <div className="rd-stat">
                        <div className="rd-stat-icon">✦</div>
                        <div>
                            <span>Food Type</span>
                            <h4>{restaurant.foodType}</h4>
                        </div>
                    </div>

                </div>
            </section>

            {/* Menu Section */}
            <section className="rd-menu-section">

                <div className="rd-menu-header">
                    <div>
                        <span className="rd-subtitle">
                            FRESH & DELICIOUS
                        </span>

                        <h2 >Explore Our Menu</h2>

                    </div>

                    <div className="rd-menu-total">
                        <strong>{menuItems.length} Items</strong>
                    </div>
                </div>
                {/* Food Cards */}
                <div className="rd-food-list">

                    {menuItems.map((item) => (
                        <article
                            className="rd-food-card"
                            id={`rd-${item.category}`}
                            key={item.id}
                        >
                            <div className="rd-food-content">

                                <h3>{item.name}</h3>

                                <h4>₹{item.price}</h4>

                                <p>{item.description}</p>

                            </div>

                            <div className="rd-food-visual">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                {/* <button
                                    className="rd-add-button"
                                    type="button" onClick={()=>addToCart(item.id)}
                                >
                                    ADD <span>+</span>
                                </button> */}
                                {
                                    !cartItems[item.id] ?
                                        <button className="rd-add-button" onClick={()=>addToCart(item.id)}>
                                             ADD <span>+</span>
                                        </button>
                                        :
                                        <div>
                                            <button onClick={()=>decreaseQuantity(item.id)}>-</button>
                                            <span>{cartItems[item.id]}</span>
                                            <button onClick={()=>addToCart(item.id)}>+</button>
                                        </div>
                                }

                            </div>
                        </article>
                    ))}

                </div>

                {menuItems.length === 0 && (
                    <div className="rd-no-food">
                        <h3>No menu items available</h3>
                        <p>Please check back later.</p>
                    </div>
                )}

            </section>

        </main>
    );
};

export default RestaurantDetails;