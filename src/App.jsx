import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "@/components/Layout";
import ProductLists from "@/view/ProductLists";
import Cart from "@/view/Cart";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: (
      <div>
        <h1> 404 - Page Not Found </h1>
      </div>
    ),
    children: [
      {
        path: "/",
        element: <ProductLists />,
      },
      {
        path: "product",
        element: <ProductLists />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
