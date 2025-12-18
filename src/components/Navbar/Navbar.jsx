import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className=" fixed w-full z-10 top-0 drop-shadow-2xl">
        <div className="container mx-auto px-5 py-7 flex justify-between items-center">
          {/*--logo--*/}
          <Link to="/">
            <h1 className="uppercase font-bold text-2xl text-nowrap">
              start framework
            </h1>
          </Link>
          <ul className="hidden xl:flex flex-nowrap font-bold">
            <li>
              <NavLink
                className="px-4 py-1 rounded-4xl transition duration-300"
                to="/about"
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                className="px-4 py-1 rounded-4xl transition duration-300"
                to="/portfolio"
              >
                Portfolio
              </NavLink>
            </li>
            <li>
              <NavLink
                className="px-4 py-1 rounded-4xl transition duration-300"
                to="/contact"
              >
                Contact
              </NavLink>
            </li>
          </ul>
          {/*--mobile button--*/}
          <button className="xl:hidden text-3xl" onClick={() => setOpen(!open)}>
            {open ? (
              <i className="fa-solid fa-x"></i>
            ) : (
              <i className="fa-solid fa-bars"></i>
            )}
          </button>
          {/*--mobile menu--*/}
          <div
            className={`xl:hidden fixed top-[72px] z-30 left-0 w-full bg-black dark:bg-cyan-900 text-white transform transition-transform duration-300 ease-in-out
        ${
          open
            ? "translate-y-0 opacity-100"
            : "-translate-y-20 opacity-0 pointer-events-none"
        }`}
          >
            <ul className="text-center">
              <li className="border-b">
                <NavLink
                  to="/"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2"
                >
                  Home
                </NavLink>
              </li>
              <li className="border-b">
                <NavLink
                  to="/about"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2"
                >
                  About
                </NavLink>
              </li>
              <li className="border-b">
                <NavLink
                  to="/portfolio"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2"
                >
                  Portfolio
                </NavLink>
              </li>
              <li className="border-b">
                <NavLink
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
