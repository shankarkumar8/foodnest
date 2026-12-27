import { useState } from "react";
import RestaurantFilter from "../../components/RestaurantFilter/RestaurantFilter";
import { restaurant_list } from "../../assets/frontend_assets/assets";
import RestaurantItem from "../../components/Restaurant-item/RestaurantItem";
import "./Restaurant.css";

const AllRestaurant = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredRestaurant = restaurant_list.filter((ele) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Veg") return ele.foodType === "Veg";
    if (activeFilter === "Non-Veg") return ele.foodType === "Non-Veg";
    if (activeFilter === "Both") return ele.foodType === "Both";
    if (activeFilter === "Offers") return Boolean(ele.offer);

    return false;
  });

  const heading = {
    All: "All Restaurants",
    Veg: "Pure Veg Restaurants",
    "Non-Veg": "Non-Veg Restaurants",
    Both: "Restaurants Serving Both",
    Offers: "Restaurants With Offers",
  };

  return (
    <main className="all-restaurant-page">

      <RestaurantFilter
        data={{ activeFilter, setActiveFilter }}
      />

      <section className="restaurant-list-section">

        <div className="restaurant-list-heading">
          <div>
            <p className="section-tag">TASTY FOOD, HAPPY MOOD</p>
            <h2>{heading[activeFilter]}</h2>
            <p className="restaurant-count">
              Explore delicious meals from our restaurants
            </p>
          </div>

          <span className="result-count">
            {filteredRestaurant.length} Restaurants
          </span>
        </div>

        <div className="restaurant-grid">
          {filteredRestaurant.length > 0 ? (
            filteredRestaurant.map((ele) => (
              <RestaurantItem data={ele} key={ele.id} />
            ))
          ) : (
            <div className="no-restaurant">
              <h3>No restaurants found!</h3>
              <p>Try selecting a different filter.</p>
            </div>
          )}
        </div>

      </section>
    </main>
  );
};

export default AllRestaurant;