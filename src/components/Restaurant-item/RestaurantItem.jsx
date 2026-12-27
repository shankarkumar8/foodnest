import { useNavigate } from "react-router-dom"
import "./RestaurantItem.css"

const RestaurantItem = (props) => {

  const navigate = useNavigate()

  const {
    id,
    name,
    image,
    cuisines,
    rating,
    deliveryTime,
    priceForTwo,
    location,
    offer
  } = props.data

  return (
    <div
      className="restaurant-card"
      onClick={() => navigate(`/restaurant/${id}`)}
    >

      <div className="restaurant-image">
        <img src={image} alt={name} />

        {offer && (
          <span className="offer">{offer}</span>
        )}
      </div>

      <div className="restaurant-details">

        <h2>{name}</h2>

        <p className="cuisines">
          {cuisines.join(" • ")}
        </p>

        <div className="restaurant-info">
          <span className="rating">
            ⭐ {rating}
          </span>

          <span className="delivery-time">
            🕒 {deliveryTime}
          </span>
        </div>

        <div className="restaurant-bottom">
          <p className="price">
            ₹{priceForTwo} <span>for two</span>
          </p>
        </div>

        <p className="location">
          📍 {location}
        </p>

        <button className="view-menu">
          View Restaurant →
        </button>

      </div>

    </div>
  )
}

export default RestaurantItem