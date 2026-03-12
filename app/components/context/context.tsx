import React from "react";

interface CartItem {
  itemNum: number;
  burgerSrc: string;
  price: number;
  title: string;
  description: string;
  quantity: number;
}

export const CartContext = React.createContext<CartItem[] | undefined>(
  undefined
);
export const CartDispatchContext = React.createContext<any>(undefined);

const cartReducer = (state: CartItem[], action: any) => {
  switch (action.type) {
    case "ADD_ITEM":
      const itemIndex = state.findIndex(
        (item) => item.itemNum === action.payload.itemNum
      );
      if (itemIndex > -1) {
        const updatedState = [...state];
        updatedState[itemIndex] = {
          ...updatedState[itemIndex],
          quantity: updatedState[itemIndex].quantity + 1,
        };
        return updatedState;
      } else {
        return [...state, { ...action.payload, quantity: 1 }];
      }
    case "REMOVE_ITEM":
      const index = state.findIndex(
        (item) => item.itemNum === action.payload.itemNum
      );
      const qty = state[index].quantity;
      if (qty > 1) {
        const updatedState = [...state];
        updatedState[index] = {
          ...updatedState[index],
          quantity: updatedState[index].quantity - 1,
        };
        return updatedState;
      } else {
        return [
          ...state.filter((item) => item.itemNum !== action.payload.itemNum),
        ];
      }
    default:
      return state;
  }
};

const INITIAL_CART_STATE: CartItem[] = [];

const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = React.useReducer(cartReducer, INITIAL_CART_STATE);
  // console.log("CartProvider state: ", state);
  return (
    <CartContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartContext.Provider>
  );
};

export default CartProvider;
