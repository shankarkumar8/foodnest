import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <p className="hero-tag">WELCOME TO FOODNEST</p>

        <h1>
          Enjoy Your
          <span> Delicious Food</span>
          Every Day
        </h1>

        <p className="hero-description">
          Discover delicious meals made with fresh ingredients.
          Order your favourite food and enjoy every bite
          with FoodNest.
        </p>

        <div className="hero-buttons">
          <button className="order-btn">
            Order Now →
          </button>

          <button className="explore-btn">
            Explore Menu
          </button>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900"
          alt="Delicious burger"
        />
      </div>

    </section>
  );
}

export default Hero;
