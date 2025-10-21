import { createBrowserRouter } from "react-router";
import Header from "../components/Header/Header";
import HomeLayout from "../layouts/HomeLayout";
import HomePage from "../pages/HomePage/HomePage";
import CategoryNews from "../pages/HomePage/CategoryNews/CategoryNews";
import LoginPage from "../pages/LoginPage/LoginPage";
import RegisterPage from "../pages/RegisterPage/RegisterPage";
import AuthLayout from "../layouts/AuthLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      { path: "/", element: <HomePage></HomePage> },
      {
        path: "/category/:id",
        element: <CategoryNews></CategoryNews>,
        loader: () => fetch("/news.json"),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      { path: "/auth/login", element: <LoginPage></LoginPage> },
      { path: "/auth/register", element: <RegisterPage></RegisterPage> },
    ],
  },
  {
    path: "/news",
    element: <div>News Page</div>,
  },
  {
    path: "/*",
    element: <div>404 Not Found</div>,
  },
]);

export default router;
