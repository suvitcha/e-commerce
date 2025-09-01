import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div>
      <Navbar />
      <div className="p-6 w-full">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
