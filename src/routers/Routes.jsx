import { createBrowserRouter } from "react-router-dom";
import Root from "../mainLayout/Root";
import Home from "../pages/Home";
import Login from './../pages/Login';
import Register from './../pages/Register';
import GameDetails from './../pages/GameDetails';
import AllGames from './../pages/AllGames';
import ForgetPassword from './../components/ForgetPassword';
import MyProfilePage from './../pages/MyProfilePage';
import PrivateRoute from "../mainLayout/PrivateRoute";
import Lodaer from "../components/Lodaer";
import NotFound from "../pages/NotFound";
import Profile from "../pages/Profile";
import AboutUs from './../pages/AboutUs';
import Contact from './../pages/Contact';
import CategoryPage from "../components/CategoryPage";


export const router = createBrowserRouter([
  {
    path: "/",
    hydrateFallbackElement: <Lodaer />,
    element: <Root />,
    children: [
      {
        index: true,
        loader: () => fetch("/data.json"),
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/forgetpass",
        element: <ForgetPassword />,
      },
      {
        path: "/profile",
        hydrateFallbackElement: <Lodaer />,
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/myprofile",
        hydrateFallbackElement: <Lodaer />,
        element: (
          <PrivateRoute>
            <MyProfilePage />
          </PrivateRoute>
        ),
      },
      {
        path: "/games",
        loader: () => fetch("/data.json"),
        hydrateFallbackElement: <Lodaer />,
        element: <AllGames />,
      },
      {
        path: "/about",
        hydrateFallbackElement: <Lodaer />,
        element: <AboutUs />,
      },
      {
        path: "/contact",
        hydrateFallbackElement: <Lodaer />,
        element: <Contact />,
      },
      {
        path: "/category/:name",
        hydrateFallbackElement: <Lodaer />,
        loader: () => fetch("/data.json"),
        element: <CategoryPage />,
      },
      {
        path: "/gamedetail/:id",
        loader: () => fetch("/data.json"),
        hydrateFallbackElement: <Lodaer />,
        element: (
          <GameDetails />
          /*  <PrivateRoute>
            <GameDetails />
          </PrivateRoute> */
        ),
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);