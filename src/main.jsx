import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";

import { Countdown } from "./views/Countdown/CountDown.jsx";
import { Page404 } from "./views/Page404/Page404.jsx";
import "./common.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Countdown />,
  },
  {
    path: "*",
    element: <Page404 />,
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
