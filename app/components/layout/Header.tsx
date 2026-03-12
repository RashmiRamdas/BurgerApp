import logo from "../../assets/logo.png";
import { BsBucket, BsPersonCircle, BsBucketFill } from "react-icons/bs";
import { FaPhone } from "react-icons/fa6";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";

import menu from "../../assets/burger-menu.png";
import deals from "../../assets/burger-deals.png";
import Overlay from "./Overlay";
import React from "react";
import { Link, NavLink } from "react-router";
import { CartContext } from "../context/context";

const menuItems = [
  { label: "Menu", icon: menu, to: "/menu" },
  { label: "About", icon: deals, to: "/about" },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const cartItems = React.useContext(CartContext);

  const cartCount = cartItems?.reduce(
    (accum, item) => accum + item.quantity,
    0
  );

  const toggleMenuIcon = () => {
    setIsMenuOpen((prev) => !prev);
  };

  React.useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const navContent = (
    <>
      <div className="header__nav__links">
        {menuItems.map((item) => {
          return (
            <NavLink
              key={item.label}
              className="header__nav__links__link"
              to={item.to}
            >
              <span>
                {item.label} <img src={item.icon} alt="" />
              </span>
            </NavLink>
          );
        })}
      </div>
      <div className="header__nav__links header__nav__links--misc">
        <Link className="header__nav__links__link" to="/login">
          <BsPersonCircle className="header__nav__links__icon" /> Sign In
        </Link>
        <Link
          className="header__nav__links__link"
          to="/contact"
          aria-label="Contact Us"
        >
          <FaPhone className="header__nav__links__icon" />{" "}
          <span className="header__nav__links__link--contact">Contact Us</span>
        </Link>
      </div>
    </>
  );

  return (
    <div className="header__container">
      <header className="header">
        <button className="header__hambuger-close" onClick={toggleMenuIcon}>
          {isMenuOpen ? <AiOutlineClose /> : <RxHamburgerMenu />}
        </button>
        <Link to="/">
          <img className="header__logo" src={logo} alt="Burgers Logo" />
        </Link>

        <nav className="header__nav header__nav--screen">{navContent}</nav>

        <Link to="/cart" aria-label="View Cart" className="header__cart">
          <BsBucket />
          {/* <span className="header__cart--count">
            {cartCount && cartCount > 0 ? cartCount : ""}
          </span> */}
        </Link>
      </header>

      {isMenuOpen ? (
        <Overlay>
          <nav className="header__nav header__nav--mobile">{navContent}</nav>
        </Overlay>
      ) : null}
    </div>
  );
};

export default Header;
