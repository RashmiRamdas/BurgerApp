import React from "react";
import { menuItems } from "./menu";
import MenuCard from "./MenuCard";
import { sideMenu } from "./SideMenu";
import { CartContext } from "../context/context";

const sideMenuMap = new Map<string, string>();
sideMenu.forEach((item) => sideMenuMap.set(item.key, item.label));

const MenuContent: React.FC = () => {
  const sideMenuKeys = [...sideMenuMap.keys()];
  const menu = menuItems[0];
  return (
    <div className="menu-content">
      {sideMenuKeys.map((item) => {
        const menuItem = menu[item as keyof typeof menu];

        return (
          <>
            <h2 className="menu-content__heading" id={item}>
              {" "}
              {sideMenuMap.get(item)}
            </h2>
            <div className="menu-content__card-wrapper">
              {menuItem.map((burger) => (
                <MenuCard
                  key={burger.itemNum}
                  itemNum={burger.itemNum}
                  title={burger.title}
                  price={burger.price}
                  description={burger.description}
                  burgerSrc={burger.burgerSrc}
                />
              ))}
            </div>
          </>
        );
      })}
    </div>
  );
};

export default MenuContent;
