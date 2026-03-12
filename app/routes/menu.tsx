import SideMenu from "~/components/menu/SideMenu";
import { menuItems } from "../components/menu/menu";
import MenuContent from "~/components/menu/MenuContent";

const Menu = () => {
  console.log("menuItems ", menuItems);
  const handleScroll = (ev) => {
    console.log("scrolling", ev);
  }
  return (
    <div className="menu-page" onScroll={handleScroll}>
      <SideMenu></SideMenu>
      <MenuContent></MenuContent>
    </div>
  );
};

export default Menu;
