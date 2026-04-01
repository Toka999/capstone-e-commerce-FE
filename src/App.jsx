import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout.jsx";
import Login from "./pages/Login/Login.jsx";
import Home from "./pages/Home/Home";
import Register from "./pages/Register/Register";
import Product from "./pages/Product/Product";
import Notfound from "./pages/Notfound/Notfound";
import Category from "./pages/Category/Category";
import Profile from "./pages/Profile/Profile";

function App() {

  const routes=createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      errorElement:<Notfound/>,
      children:[
        {index:true,element:<Home/>},
        {path:"home",element:<Home/>},
        {path:"login",element:<Login/>},
        {path:"register",element:<Register/>},
        {path:"products/:id",element:<Product/>},
        {path:"categories",element:<Category/>},
        {path:"profile",element:<Profile/>},
        {path:"err",element:<Notfound/>}
      ]
    }
  ]);
  return (
    <>
    <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
