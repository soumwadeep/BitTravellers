"use client";
import Image from "next/image";
import Link from "next/link";
import logo from "@/img/logo.webp";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  return (
    <ul className="nav justify-content-center sticky-top">
      <li className="nav-item">
        <Link href="/">
          <Image
            src={logo}
            className="logo"
            href="/"
            alt="logo"
            placeholder="blur"
          />{" "}
          <span className="namefont">Bit Travellers</span>
        </Link>
      </li>
      <li className="nav-item">
        <Link
          className={`nav-link ${pathname === "/ai-planner" ? "active" : ""}`}
          href="/ai-planner"
        >
          AI Planner
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${pathname === "/sign-in" ? "active" : ""}`} href="/sign-in">
          Sign In
        </Link>
      </li>
    </ul>
  );
};

export default Navbar;
