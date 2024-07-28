"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const GoToTop = ({ url }) => {
  const pathname = usePathname();
  // console.log(pathname)
  return (
    <Link
      href={url ? url : pathname}
      className="btn btn-info shadow-lg rounded border-0 topbtn"
    >
      <i className="bi bi-chevron-double-up fs-4"></i>
    </Link>
  );
};

export default GoToTop;
