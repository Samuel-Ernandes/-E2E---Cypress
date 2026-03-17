import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Products from "../pages/Products";
import About from "../pages/About";
import ProductForm from "../pages/ProductForm";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Products />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/create-product",
                element: <ProductForm />
            },
            {
                path: "/edit-product/:id",
                element: <ProductForm />
            }
        ]
    }
]);

export default router;
