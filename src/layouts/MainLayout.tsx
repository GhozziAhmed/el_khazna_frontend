import React, { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { Menu, LogOut, X } from "lucide-react";
import AvatarInitialSVG from "@/lib/AvatarSvg";

const MainLayout: React.FC = () => {
  const { logout, user } = useAuthStore();
  const [isShown, setIsShown] = useState(false);
  return (
    <div className="">
      <div className="w-full px-6 md:px-8 lg:px-12 py-5 shadow rounded-b-2xl">
        <div className="flex justify-between items-center">
          <img src="/khaznaaa.png" alt="logo" className="w-32" />
          <div className="space-x-6 text-md text-zinc-800 hidden lg:block">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `p-3 rounded-xl ${
                  isActive
                    ? "bg-blue-500 text-white hover:opacity-90"
                    : "hover:bg-blue-100"
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/transactions"
              className={({ isActive }) =>
                `p-3 rounded-xl ${
                  isActive
                    ? "bg-blue-500 text-white hover:opacity-90"
                    : "hover:bg-blue-100"
                }`
              }
            >
              Transactions
            </NavLink>
            <NavLink
              to="/budgets"
              className={({ isActive }) =>
                `p-3 rounded-xl ${
                  isActive
                    ? "bg-blue-500 text-white hover:opacity-90"
                    : "hover:bg-blue-100"
                }`
              }
            >
              Budgets
            </NavLink>
            <NavLink
              to="/categories"
              className={({ isActive }) =>
                `p-3 rounded-xl ${
                  isActive
                    ? "bg-blue-500 text-white hover:opacity-90"
                    : "hover:bg-blue-100"
                }`
              }
            >
              Categories
            </NavLink>
            <NavLink
              to="/accounts"
              className={({ isActive }) =>
                `p-3 rounded-xl ${
                  isActive
                    ? "bg-blue-500 text-white hover:opacity-90"
                    : "hover:bg-blue-100"
                }`
              }
            >
              Accounts
            </NavLink>
          </div>
          <div className="items-center space-x-2 hidden lg:flex">
            <Link to="/profile" className="">
              <AvatarInitialSVG
                initial={user?.username[0] as string}
                bgColor="rgb(230 245 240)" // gray-200
                textColor="rgb(49 130 206)" // blue-600
                size={48} // size-11
              />
            </Link>
            <button
              onClick={logout}
              className="cursor-pointer bg-rose-500 text-white rounded-xl p-2 flex gap-x-1 hover:text-rose-500 hover:bg-white border-2 border-rose-500"
            >
              Logout
              <LogOut className="size-6" />
            </button>
          </div>
          <button
            className="cursor-pointer rounded-full p-2 lg:hidden hover:bg-blue-100"
            onClick={() => setIsShown(true)}
          >
            <Menu className="size-8 text-zinc-800" />
          </button>
        </div>
        <div
          // panel container: fixed so it slides over content; use transform translateX for smooth animation
          className={`fixed top-0 right-0 h-screen z-50 w-72 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
            isShown ? "translate-x-0" : "translate-x-full"
          }`}
          aria-hidden={!isShown}
        >
          <div className="p-4 flex items-center justify-between border-b border-zinc-300">
            <div className="font-semibold">Menu</div>
            <button
              onClick={() => setIsShown(false)}
              aria-label="Close menu"
              className="p-2 rounded-full hover:bg-blue-100 cursor-pointer"
            >
              <X />
            </button>
          </div>

          <nav className="p-4 space-y-2">
            <NavLink
              to="/dashboard"
              onClick={() => setIsShown(false)}
              className={({ isActive }) =>
                `block p-3 rounded ${
                  isActive ? "bg-blue-500 text-white" : "hover:bg-blue-100"
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/transactions"
              onClick={() => setIsShown(false)}
              className={({ isActive }) =>
                `block p-3 rounded ${
                  isActive ? "bg-blue-500 text-white" : "hover:bg-blue-100"
                }`
              }
            >
              Transactions
            </NavLink>
            <NavLink
              to="/budgets"
              onClick={() => setIsShown(false)}
              className={({ isActive }) =>
                `block p-3 rounded ${
                  isActive ? "bg-blue-500 text-white" : "hover:bg-blue-100"
                }`
              }
            >
              Budgets
            </NavLink>
            <NavLink
              to="/categories"
              onClick={() => setIsShown(false)}
              className={({ isActive }) =>
                `block p-3 rounded ${
                  isActive ? "bg-blue-500 text-white" : "hover:bg-blue-100"
                }`
              }
            >
              Categories
            </NavLink>
            <NavLink
              to="/accounts"
              onClick={() => setIsShown(false)}
              className={({ isActive }) =>
                `block p-3 rounded ${
                  isActive ? "bg-blue-500 text-white" : "hover:bg-blue-100"
                }`
              }
            >
              Accounts
            </NavLink>
          </nav>
          <div className="pt-4 border-t border-zinc-300">
            <div className="flex justify-between items-center px-4">
              <Link
                to="/profile"
                onClick={() => setIsShown(false)}
                className=""
              >
                <AvatarInitialSVG
                  initial={user?.username[0] as string}
                  bgColor="rgb(230 245 240)" // gray-200
                  textColor="rgb(49 130 206)" // blue-600
                  size={48} // size-11
                />
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsShown(false);
                }}
                className="w-fit cursor-pointer text-left bg-rose-500 text-white rounded-xl py-2 px-4 flex gap-x-1 items-center justify-center hover:text-rose-500 hover:bg-white border-2 border-rose-500"
              >
                Logout
                <LogOut />
              </button>
            </div>
          </div>
        </div>
      </div>
      <Outlet />
    </div>
  );
};

export default MainLayout;
