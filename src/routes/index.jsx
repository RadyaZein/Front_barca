import { createBrowserRouter } from "react-router-dom";

import Template from "../layouts/Template";

import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";
import Matches from "../pages/public/Matches";
import MatchDetail from "../pages/public/MatchDetail";
import Checkout from "../pages/public/Checkout";

import MyTickets from "../pages/user/MyTickets";
import UserRoute from "../components/auth/UserRoute";

import Dashboard from "../pages/admin/Dashboard";
import AdminRoute from "../components/auth/AdminRoute";
import AdminMatches from "../pages/admin/Matches";
import Teams from "../pages/admin/Teams";



const router = createBrowserRouter([
  {
    path: "/",

    element: <Template />,

    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "matches",
        element: <Matches />,
      },
      {
        path: "matches/:id",
        element: <MatchDetail />,
      },
            {
        path: "checkout",
        element: (
          <UserRoute>
            <Checkout />
          </UserRoute>
        ),
      },
      {
        path: "my-tickets",
        element: (
          <UserRoute>
            <MyTickets /> 
          </UserRoute>
        ),
      },
      {
        path: "admin/teams",
        element: (
          <AdminRoute>
            <Teams />
          </AdminRoute>
        ),
      },
      {
        path: "admin/dashboard",
        element: (
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        ),
      },
      {
        path: "admin/matches",
        element: (
          <AdminRoute>
            <AdminMatches />
          </AdminRoute>
        ),
      },
    ],
  },
]);

export default router;