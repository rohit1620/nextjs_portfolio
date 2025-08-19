"use client";
import React from "react";
import styles from "./Navbar.module.css";
import Link from "next/link";

const Navbar = () => {
  return (
    <div>
      <nav
        className={styles.nav}
        style={{ backgroundColor: "black", height: "70px" }}
      >
        <div className={styles.logo}>
          PORTFO<span>LIO</span>
        </div>
        <div className={styles.menu}>
          <Link href="/home" className="homes">
            Home
          </Link>
          <Link href="/about" className="abouts">
            AboutMe
          </Link>
          <Link href="/skills" className="skillss">
            Skills
          </Link>
          <Link href="/services" className="servicess">
            Projects
          </Link>
          <Link href="/contact" className="contactss">
            Contact
          </Link>
          <button
            // onClick={myResume}
            style={{
              border: "none",
              backgroundColor: "black",
              color: "white",
              fontSize: "20px",
              fontWeight: "bold",
              paddingLeft: "20px",
            }}
          >
            Resume
          </button>
        </div>
        <div className="mobile-navbar-btn">
          <ion-icon name="menu-outline" className="mobile-nav-icon"></ion-icon>
          {/* <!-- <ion-icon name="close-outline" class="mobile-nav-icon"></ion-icon> --> */}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
