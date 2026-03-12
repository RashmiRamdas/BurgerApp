import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("", "routes/welcome.tsx", [
    index("routes/home.tsx"),
    route("menu", "routes/menu.tsx"),
    route("about", "routes/about.tsx"),
    route("contact", "routes/contact.tsx"),
    route("login", "routes/login.tsx"),
    route("cart", "routes/cart.tsx"),
    route("shipping", "routes/shipping.tsx"),
    route("orders", "routes/orders.tsx"),
    route("order-details", "routes/order-details.tsx"),
  ]),
] satisfies RouteConfig;
