import { index, route } from "@react-router/dev/routes";

export default [
  route("/", "root.tsx", { id: "app" }, [
    index("routes/_index.tsx", { id: "home" }),
  ]),
];
