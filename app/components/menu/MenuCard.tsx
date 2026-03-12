import React from "react";
import { CartContext, CartDispatchContext } from "../context/context";
import { FiPlusCircle, FiMinusCircle } from "react-icons/fi";

interface MenuCardProps {
  itemNum: number;
  burgerSrc: string;
  price: number;
  title: string;
  description: string;
}

const MenuCard: React.FC<MenuCardProps> = ({
  itemNum,
  burgerSrc,
  price,
  title,
  description,
}) => {
  const cartItems = React.useContext(CartContext);
  const dispatch = React.useContext(CartDispatchContext);

  const handleUpdateCart = (type: string) => {
    const state = {
      itemNum,
      burgerSrc,
      price,
      title,
    };
    dispatch({ type: type, payload: state });
  };

  const handleAddToCart = () => {
    const state = {
      itemNum,
      burgerSrc,
      price,
      title,
    };
    dispatch({ type: "ADD_ITEM", payload: state });
  };

  const handleRemoveFromCart = () => {
    const state = {
      itemNum,
      burgerSrc,
      price,
      title,
    };
    dispatch({ type: "REMOVE_ITEM", payload: state });
  };

  const currentItemQty = cartItems?.find(
    (item) => item.itemNum === itemNum
  )?.quantity;

  return (
    <div className="menu-card">
      <img className="menu-card__image" src={burgerSrc} alt={title} />
      <h3 className="menu-card__title">{title}</h3>
      <p className="menu-card__price">Rs. {price}.00</p>
      <p className="menu-card__desc">{description}</p>
      {currentItemQty && currentItemQty > 0 ? (
        <div className="menu-card--controls">
          <button
            onClick={() => handleUpdateCart("REMOVE_ITEM")}
            className="menu-card--controls-btn"
          >
            <FiMinusCircle className="menu-card--controls-btn--icon" />
          </button>
          <span className="menu-card--controls-btn--qty">{currentItemQty}</span>
          <button
            onClick={() => handleUpdateCart("ADD_ITEM")}
            className="menu-card--controls-btn"
          >
            <FiPlusCircle className="menu-card--controls-btn--icon" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => handleUpdateCart("ADD_ITEM")}
          className="menu-card__button"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default MenuCard;
