import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

import {
  Menu,
  X,
  ChevronDown
} from "lucide-react";

function Navbar() {

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navbarRef = useRef(null);

  useEffect(() => {

    function handleOutsideClick(e) {

      if (
        navbarRef.current &&
        !navbarRef.current.contains(e.target)
      ) {
        setActiveDropdown(null);
        setMobileOpen(false);
      }

    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

  }, []);

  const toggleDropdown = (menu) => {

    setActiveDropdown(
      activeDropdown === menu ? null : menu
    );

  };

  const closeMenus = () => {

    setMobileOpen(false);
    setActiveDropdown(null);

  };

  return (

    <nav
      className="custom-navbar"
      ref={navbarRef}
    >

      <div className="container navbar-container">

        {/* LOGO */}

        <NavLink
          to="/"
          className="navbar-logo"
          onClick={closeMenus}
        >

          <div className="logo-image">
            <img
            src="/logo192.png"
            alt=""
            className="school-logo"
            />
            </div>
            <div className="logo-text">
              <h4>IMMORTAL</h4>
              <span>SCHOOL</span>
              </div>

        </NavLink>

        {/* DESKTOP MENU */}

        <ul className="navbar-links">

          <li>

            <NavLink to="/">
              Home
            </NavLink>

          </li>

          {/* ABOUT */}

          <li className="dropdown">

            <button
              className="dropdown-toggle"
              onClick={() =>
                toggleDropdown("about")
              }
            >

              About

              <ChevronDown
                size={17}
                className={
                  activeDropdown === "about"
                    ? "rotate"
                    : ""
                }
              />

            </button>

            <div
              className={
                activeDropdown === "about"
                  ? "dropdown-menu show"
                  : "dropdown-menu"
              }
            >

              <NavLink
                to="/about/overview"
                onClick={closeMenus}
              >
                School Overview
              </NavLink>

              <NavLink
                to="/about/leadership"
                onClick={closeMenus}
              >
                Leadership
              </NavLink>

              <NavLink
                to="/about/vision-mission"
                onClick={closeMenus}
              >
                Vision & Mission
              </NavLink>

              <NavLink
                to="/about/structure"
                onClick={closeMenus}
              >
                School Structure
              </NavLink>

            </div>

          </li>

          {/* PROGRAMMES */}

          <li className="dropdown">

            <button
              className="dropdown-toggle"
              onClick={() =>
                toggleDropdown("programmes")
              }
            >

              Programmes

              <ChevronDown
                size={17}
                className={
                  activeDropdown === "programmes"
                    ? "rotate"
                    : ""
                }
              />

            </button>

            <div
              className={
                activeDropdown === "programmes"
                  ? "dropdown-menu show"
                  : "dropdown-menu"
              }
            >

              <NavLink
                to="/programmes/primary"
                onClick={closeMenus}
              >
                Primary School
              </NavLink>

              <NavLink
                to="/programmes/junior-secondary"
                onClick={closeMenus}
              >
                Junior Secondary
              </NavLink>

              <NavLink
                to="/programmes/ict"
                onClick={closeMenus}
              >
                ICT Programme
              </NavLink>

              <NavLink
                to="/programmes/activities"
                onClick={closeMenus}
              >
                Activities
              </NavLink>

            </div>

          </li>

          {/* ADMISSIONS */}

          <li className="dropdown">

            <button
              className="dropdown-toggle"
              onClick={() =>
                toggleDropdown("admissions")
              }
            >

              Admissions

              <ChevronDown
                size={17}
                className={
                  activeDropdown === "admissions"
                    ? "rotate"
                    : ""
                }
              />

            </button>

            <div
              className={
                activeDropdown === "admissions"
                  ? "dropdown-menu show"
                  : "dropdown-menu"
              }
            >

              <NavLink
                to="/admissions/process"
                onClick={closeMenus}
              >
                Admission Process
              </NavLink>

              <NavLink
                to="/admissions/requirements"
                onClick={closeMenus}
              >
                Requirements
              </NavLink>

              <NavLink
                to="/admissions/fees"
                onClick={closeMenus}
              >
                Fee Structure
              </NavLink>

              <NavLink
                to="/admissions/download-form"
                onClick={closeMenus}
              >
                Download Form
              </NavLink>

            </div>

          </li>

          <li>

            <NavLink to="/news">
              News
            </NavLink>

          </li>

          <li>

            <NavLink to="/contact">
              Contact
            </NavLink>

          </li>

        </ul>

        {/* RIGHT SIDE */}

        <div className="navbar-right">

          <NavLink
            to="/admissions/process"
            className="admission-btn"
            onClick={closeMenus}
          >
            Apply Now
          </NavLink>

          <button
            className="mobile-menu-btn"
            onClick={() =>
              setMobileOpen(!mobileOpen)
            }
          >

            {
              mobileOpen
                ? <X size={28}/>
                : <Menu size={28}/>
            }

          </button>

        </div>

      </div>

      {/* MOBILE MENU */}

      <div
        className={
          mobileOpen
            ? "mobile-menu open"
            : "mobile-menu"
        }
      >

        <NavLink to="/" onClick={closeMenus}>
          Home
        </NavLink>

        <NavLink to="/about/overview" onClick={closeMenus}>
          School Overview
        </NavLink>

        <NavLink to="/about/leadership" onClick={closeMenus}>
          Leadership
        </NavLink>

        <NavLink to="/about/vision-mission" onClick={closeMenus}>
          Vision & Mission
        </NavLink>

        <NavLink to="/about/structure" onClick={closeMenus}>
          School Structure
        </NavLink>

        <NavLink to="/programmes/primary" onClick={closeMenus}>
          Primary School
        </NavLink>

        <NavLink to="/programmes/junior-secondary" onClick={closeMenus}>
          Junior Secondary
        </NavLink>

        <NavLink to="/programmes/ict" onClick={closeMenus}>
          ICT Programme
        </NavLink>

        <NavLink to="/programmes/activities" onClick={closeMenus}>
          Activities
        </NavLink>

        <NavLink to="/admissions/process" onClick={closeMenus}>
          Admission Process
        </NavLink>

        <NavLink to="/admissions/requirements" onClick={closeMenus}>
          Requirements
        </NavLink>

        <NavLink to="/admissions/fees" onClick={closeMenus}>
          Fee Structure
        </NavLink>

        <NavLink to="/admissions/download-form" onClick={closeMenus}>
          Download Form
        </NavLink>

        <NavLink to="/news" onClick={closeMenus}>
          News
        </NavLink>

        <NavLink to="/contact" onClick={closeMenus}>
          Contact
        </NavLink>

      </div>

    </nav>

  );

}

export default Navbar;