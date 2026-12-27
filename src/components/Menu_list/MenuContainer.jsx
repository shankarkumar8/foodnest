import { menu_list } from "../../assets/frontend_assets/assets";
import MenuItem from "./MenuItem";
import "./Menu.css";

const MenuContainer = () => {
  return (
    <section className="menu-container">

      <div className="menu-heading">
        <h2>Find Your Next Favourite Food</h2>
        <p>Explore our delicious food categories</p>
      </div>

      <div className="menu-list">
        {menu_list.map((ele) => (
          <MenuItem data={ele} key={ele.menu_name} />
        ))}
      </div>

    </section>
  );
};

export default MenuContainer;