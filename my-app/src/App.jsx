import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import Layout from "./Pages/Layout";
import Movies from "./Pages/Movies";
import UserDetails from "./Pages/UserDetails";
import Home from "./Pages/Home";

import Favourites from "./Pages/Favourites";
import Register from "./Pages/Register";

import Error from "./Pages/Error";
import Profile from "./Pages/Profile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <Error />,
    children: [
      { index: true, element: <Home /> },
      { path: "movies", element: <Movies /> },
      { path: "movies/:movieId", element: <UserDetails /> },
      { path: "favourites", element: <Favourites /> },
      { path: "register", element: <Register /> },
      { path: "profile", element: <Profile /> },
    ],
  },
]);

function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  );
}

export default App;
