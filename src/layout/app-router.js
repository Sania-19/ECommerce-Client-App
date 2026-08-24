import { createBrowserRouter } from "react-router";
import MainLayout from "./userlayout/MainLayout";
import Home from "../users/Home";
import About from "../users/About";
import AdminLayout from "./adminlayout/AdminLayout";
import AdminDashboard from "../admin/AdminDashboard";
import PageNotFound from "../../PageNotFound";
import Login from "../users/Login";
import Signup from "../users/Signup";
import Products from "../users/Products";
import ProductDetails from "../users/ProductDetails";
import Cart from "../users/Cart";
import Wishlist from "../users/Wishlist";
import CategoryList from "../admin/categories/CategoryList";
import CreateCategory from "../admin/categories/CreateCategory";
import CategoryDetails from "../admin/categories/CategoryDetails";
import UpdateCategory from "../admin/categories/UpdateCategory";
import DeleteCategory from "../admin/categories/DeleteCategory";
import AdminList from "../admin/admin-management/AdminList";
import CreateAdmin from "../admin/admin-management/CreateAdmin";
import UpdateAdmin from "../admin/admin-management/UpdateAdmin";
import CreateProduct from "../admin/products/CreateProduct";
import ProductList from "../admin/products/ProductList";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
      { path: "cart", Component: Cart },
      { path: "wishlist", Component: Wishlist },
      { path: "products/:catId", Component: Products },
      { path: "products/details/:pdid", Component: ProductDetails },
    ],
  },
  {
    path: "admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboard },

      // Categories
      { path: "categoryList", Component: CategoryList },
      { path: "categories/create", Component: CreateCategory },
      { path: "categories/categoryDetails/:catId", Component: CategoryDetails },
      { path: "categories/UpdateCategory/:catId", Component: UpdateCategory },
      { path: "categories/DeleteCategory/:id", Component: DeleteCategory },

      // Admin Management
      { path: "adminList", Component: AdminList },
      { path: "createAdmin", Component: CreateAdmin },
      { path: "admins/update/:id", Component: UpdateAdmin },

      // Products
      { path: "products", Component: ProductList },
      { path: "products/create", Component: CreateProduct },
    ],
  },

  {
    path: "*",
    Component: PageNotFound,
  },
]);
export default router;
