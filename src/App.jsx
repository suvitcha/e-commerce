import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductLists from "@/view/ProductLists";
import Layout from "@/components/Layout";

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
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
