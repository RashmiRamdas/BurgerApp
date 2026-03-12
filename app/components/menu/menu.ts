// non veg burgers
import BlueCheeseOnionBurger from "../../assets/burgers/BlueCheeseOnionBurger.png";
import BuffaloChickenBurger from "../../assets/burgers/BuffaloChickenBurger.png";
import DeviledBurger from "../../assets/burgers/DeviledBurger.png";
import ItalianSausageBurger from "../../assets/burgers/ItalianSausageBurger.png";
import LoadedChickenBurger from "../../assets/burgers/LoadedChickenBurger.png";
import SalmonBurger from "../../assets/burgers/SalmonBurger.png";
import SalmonCabbageAppleBurger from "../../assets/burgers/SalmonCabbageAppleBurger.png";
import ShrimpBurger from "../../assets/burgers/ShrimpBurger.png";
import TexasBrisketBurger from "../../assets/burgers/TexasBrisketBurger.png";

//veg burgers
import VegBLT from "../../assets/burgers/VegBLT.png";
import GrilledVeggieBurger from "../../assets/burgers/GrilledVeggieBurger.png";
import GreenChileCheeseburger from "../../assets/burgers/GreenChileCheeseburger.png";
import LentilBurger from "../../assets/burgers/LentilBurger.png";

// combo burgers
// Remove these imports temporarily to test if the build works:
import BurgerCokeFriesCombo from "../../assets/burgers/BurgerCokeFriesCombo.png";
import ClassicBurgerFriesCombo from "../../assets/burgers/ClassicBurgerFriesCombo.png";

export const menuItems = [
  {
    nonveg: [
      {
        itemNum: 1,
        burgerSrc: BlueCheeseOnionBurger,
        price: 300,
        title: "Blue Cheese & Onion Burger",
        description:
          "Juicy beef patty topped with creamy blue cheese and caramelized onions on a toasted brioche bun",
      },
      {
        itemNum: 2,
        burgerSrc: BuffaloChickenBurger,
        price: 320,
        title: "Buffalo Chicken Burger",
        description:
          "Crispy chicken breast tossed in tangy buffalo sauce with cool ranch dressing and fresh lettuce",
      },
      {
        itemNum: 3,
        burgerSrc: DeviledBurger,
        price: 340,
        title: "Deviled Spicy Burger",
        description:
          "Fire-grilled beef patty with jalapeños, pepper jack cheese, and spicy chipotle mayo that brings the heat",
      },
      {
        itemNum: 4,
        burgerSrc: ItalianSausageBurger,
        price: 350,
        title: "Italian Sausage Burger",
        description:
          "Authentic Italian sausage patty with marinara sauce, mozzarella cheese, and fresh basil leaves",
      },
      {
        itemNum: 5,
        burgerSrc: LoadedChickenBurger,
        price: 330,
        title: "Loaded Chicken Burger",
        description:
          "Grilled chicken breast loaded with bacon, avocado, swiss cheese, and honey mustard sauce",
      },
      {
        itemNum: 6,
        burgerSrc: SalmonBurger,
        price: 380,
        title: "Grilled Salmon Burger",
        description:
          "Fresh Atlantic salmon fillet grilled to perfection with dill sauce and mixed greens on a whole wheat bun",
      },
      {
        itemNum: 7,
        burgerSrc: SalmonCabbageAppleBurger,
        price: 390,
        title: "Salmon Cabbage Apple Burger",
        description:
          "Pan-seared salmon with crispy cabbage slaw, thinly sliced green apples, and citrus aioli",
      },
      {
        itemNum: 8,
        burgerSrc: ShrimpBurger,
        price: 360,
        title: "Crispy Shrimp Burger",
        description:
          "Golden fried shrimp with coleslaw, tomatoes, and zesty remoulade sauce on a buttery roll",
      },
      {
        itemNum: 9,
        burgerSrc: TexasBrisketBurger,
        price: 420,
        title: "Texas BBQ Brisket Burger",
        description:
          "Slow-smoked brisket with tangy BBQ sauce, pickled onions, and crispy onion strings",
      },
    ],

    veg: [
      {
        itemNum: 100,
        burgerSrc: VegBLT,
        price: 250,
        title: "Veggie BLT Burger",
        description:
          "Plant-based patty with crispy tempeh bacon, fresh lettuce, vine-ripened tomatoes, and vegan mayo",
      },
      {
        itemNum: 101,
        burgerSrc: GrilledVeggieBurger,
        price: 240,
        title: "Grilled Veggie Burger",
        description:
          "House-made veggie patty with grilled portobello mushrooms, roasted red peppers, and herb aioli",
      },
      {
        itemNum: 102,
        burgerSrc: GreenChileCheeseburger,
        price: 270,
        title: "Green Chile Cheeseburger",
        description:
          "Spiced black bean patty topped with roasted green chiles, pepper jack cheese, and cilantro lime sauce",
      },
      {
        itemNum: 103,
        burgerSrc: LentilBurger,
        price: 230,
        title: "Hearty Lentil Burger",
        description:
          "Protein-packed lentil and quinoa patty with avocado, sprouts, and tahini dressing on multigrain bun",
      },
    ],

    combos: [
      {
        itemNum: 300,
        burgerSrc: BurgerCokeFriesCombo,
        price: 480,
        title: "Burger, Coke & Fries Combo",
        description:
          "Your choice of burger served with crispy golden fries and an ice-cold Coca-Cola",
      },
      {
        itemNum: 301,
        burgerSrc: ClassicBurgerFriesCombo,
        price: 450,
        title: "Classic Burger & Fries Combo",
        description:
          "Traditional beef burger with lettuce, tomato, onion, and our signature sauce plus seasoned fries",
      },
    ],
  },
];
