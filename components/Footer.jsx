import Link from "next/link";

const Footer = () => {
  return (
    <footer className="text-center mt-3 fw-semibold">
      <Link className="nav-link" href="#">
        {" "}
        Copyright 2024. All Rights Reserved.
      </Link>
    </footer>
  );
};

export default Footer;
