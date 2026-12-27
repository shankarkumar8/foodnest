import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { assets } from "../../assets/frontend_assets/assets";
import { useContext, useState } from "react";
import { 
  Home, 
  UtensilsCrossed, 
  ShoppingCart, 
  UserRound, 
  LogIn 
} from "lucide-react";

import AuthModal from "../AuthModal/AuthModal";
import { CartContextData } from "../../Context/CartContext";
import { AuthContextData } from "../../Context/AuthContext";

function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {totalItems} = useContext(CartContextData);
  const {user,logout}=useContext(AuthContextData)

  return (
    <>
      <nav className="navbar">

        {/* Logo */}
        <div className="logo">
          <NavLink to="/">
            <img src={assets.logo} alt="ThalaBite Logo" />
          </NavLink>
        </div>

        {/* Navigation Links */}
        <ul className="nav-links">

          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
              <Home size={19} />
              <span>Home</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/restaurant" className={({ isActive }) => isActive ? "active" : ""}>
              <UtensilsCrossed size={19} />
              <span>Restaurant</span>
            </NavLink>
          </li>

          <li id="cart">
            <NavLink to="/cart" className={({ isActive }) => isActive ? "active" : ""}>
              <ShoppingCart size={19} />
              <span className="cart-count">{totalItems}</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/profile" className={({ isActive }) => isActive ? "active" : ""}>
              <UserRound size={19} />
              <span>{user?.username.charAt(0).toUpperCase()+ user?.username.slice(1)}</span>
            </NavLink>
          </li>

          <li>
           {
            user ? <button onClick={logout}>
              <span>Logout</span>
            </button>:
             <button
              className="login-btn"
              onClick={() => setIsModalOpen(true)}
            >
              <LogIn size={19} />
              <span>Login</span>
            </button>
           }
          </li>

        </ul>
      </nav>

      {/* Authentication Modal */}
      {isModalOpen && (
        <AuthModal onClose={()=> setIsModalOpen(false)} />
      )}
    </>
  );
}

export default Navbar;