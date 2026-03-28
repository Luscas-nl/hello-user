import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/mapa", "routes/mapa.tsx"),
] satisfies RouteConfig;
