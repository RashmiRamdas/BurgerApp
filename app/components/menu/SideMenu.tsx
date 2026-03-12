import { Link } from "react-router";
import React from "react";

export const sideMenu = [
  { label: "VEG", key: "veg" },
  { label: "NON-VEG", key: "nonveg" },
  { label: "COMBOS", key: "combos" },
];

const SideMenu: React.FC = () => {
  const [selectedMenuTab, setSelectedMenuTab] = React.useState<string>("veg");

  const handleSelectedMenuTab = (tab: string) => {
    setSelectedMenuTab(tab);
  };
  return (
    <ul className="side-menu">
      <li className="side-menu__heading">
        <h2>BURGERS MENU</h2>
      </li>
      {sideMenu.map((item) => {
        return (
          <li
            onClick={() => handleSelectedMenuTab(item.key)}
            className="side-menu__item"
            key={item.label}
          >
            <a className={`side-menu__item__link ${selectedMenuTab === item.key ? 'side-menu__item__link--active': ''}`} href={`#${item.key}`}>
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
};

export default SideMenu;
