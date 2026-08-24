import React from "react";
import { Outlet } from "react-router";
import AdminHeader from "./AdminHeader";
import AdminFooter from "./AdminFooter";
import SideBar from "./SideBar";
import { Toaster } from "react-hot-toast";

const AdminLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      <AdminHeader />

      <div className="flex flex-1">

        <SideBar />

        <main className="flex-1 p-6">
     
          <Outlet />
        </main>

      </div>

      <AdminFooter />

    </div>
  );
};

export default AdminLayout;