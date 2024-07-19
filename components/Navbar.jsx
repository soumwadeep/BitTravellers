import Image from "next/image";
import Link from "next/link";
import logo from "@/img/logo.webp";

const Navbar = () => {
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
          <span className="text-danger fw-bold">Bit Travellers</span>
        </Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" href="/ai-planner">
          AI Planner
        </Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" href="/sign-in">
          Sign In
        </Link>
      </li>
    </ul>
  );
};

export default Navbar;
