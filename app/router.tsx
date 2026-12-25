import { createBrowserRouter } from "react-router";
import Root from "./root";
import Home from "./routes/_index";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [{ index: true, Component: Home }],
  },
]);
