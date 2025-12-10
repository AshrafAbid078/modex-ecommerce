import { UserButton, useUser ,SignedIn, SignedOut, SignInButton } from "@clerk/clerk-react";
import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

const ResponsiveMenu = ({ openNav, setOpenNav }) => {
  const { user } = useUser();
  return (
    <div
      className={`${
        openNav ? "left-0" : "-left-full"
      } fixed bottom-0 top-0 z-20 flex h-screen w-[75%] flex-col justify-between bg-white px-8 pb-6 pt-16 text-black md:hidden rounded-r-xl shadow-md transition-all`}
    >
      <div>
        <div className="flex items-center justify-start gap-3">
          <div className="flex items-center justify-start gap-3">
  {/* logged OUT */}
  <SignedOut>
   <div className="mr-10">
    <p className="text-xs uppercase tracking-wide text-slate-400">
      Welcome
    </p>
    <p className="text-base font-semibold">
      Hello, <span className="text-red-500">Guest</span>
    </p>
    <p className="text-xs text-slate-500">
      Please sign in to continue
    </p>
  </div>
          
    <SignInButton mode="modal">
        
      <button className="bg-red-500 py-1 px-3 text-white rounded-md cursor-pointer">
        Login
      </button>
    </SignInButton>
  </SignedOut>

  {/* logged IN */}
  <SignedIn>
    <UserButton />
    <div>
      <h1>Hello, {user?.firstName}</h1>
      <h1 className="text-sm text-slate-500">Premium User</h1>
    </div>
  </SignedIn>
</div>

        </div>
        <nav className="mt-12">
          <ul className="flex flex-col gap-7 text-2xl font-semibold">
            <Link
              to={"/"}
              onClick={() => setOpenNav(false)}
              className="cursor-pointer"
            >
              <li>Home</li>
            </Link>
            <Link
              to={"/products"}
              onClick={() => setOpenNav(false)}
              className="cursor-pointer"
            >
              <li>Products</li>
            </Link>
            <Link
              to={"/about"}
              onClick={() => setOpenNav(false)}
              className="cursor-pointer"
            >
              <li>About</li>
            </Link>
            <Link
              to={"/contact"}
              onClick={() => setOpenNav(false)}
              className="cursor-pointer"
            >
              <li>Contact</li>
            </Link>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default ResponsiveMenu;
