import type { Route } from "./+types/home";
import { menuItems } from "../components/menu/menu";
import { useNavigate } from "react-router";
import { IoIosArrowDown } from "react-icons/io";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}
const shortMenuType = ["VEG", "NON VEG", "COMBOS"];
const menuURL = ["veg", "nonveg", "combos"];

const shortMenu = [
  menuItems[0].veg[0],
  menuItems[0].nonveg[0],
  menuItems[0].combos[0],
];

export default function Home() {
  const navigate = useNavigate();

  const handleMenuCardClick = (index: number) => {
    navigate(`/menu#${menuURL[index]}`);
  };
  return (
    <div className="home-page">
      <div className="home-page__sec1">
        <div className="home-page__sec1__sm">
          <button 
            onClick={() => handleMenuCardClick(0)}
            className="home-page__sec1__sm__button"
          >
            Explore More...
          </button>
        </div>
        <div className="home-page__sec1__text">
          <h1 className="home-page__sec1__text-line1">BURGERS.</h1>
          <p className="home-page__sec1__text-line2">
            Delicious, juicy, and made with love. Taste the difference!
          </p>
        </div>
        <div className="home-page__sec1__arrow">
          <a href="#sec2">
            <IoIosArrowDown />
          </a>
        </div>
      </div>
      <div className="home-page__sec2" id="sec2">
        {shortMenu.map((item, index) => {
          return (
            <div
              className="menu-card"
              onClick={() => handleMenuCardClick(index)}
            >
              <img
                className="menu-card__image"
                src={item.burgerSrc}
                alt={shortMenuType[index]}
              />
              <h3 className="menu-card__title">{shortMenuType[index]}</h3>
            </div>
          );
        })}
      </div>
      <div className="home-page__sec3">
        <button
          onClick={() => handleMenuCardClick(0)}
          className="home-page__sec3__button"
        >
          Explore More...
        </button>
      </div>
      <div className="home-page__sec4"></div>
    </div>
  );
}
