"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const GoToTop = () => {
  const pathname = usePathname();
  return (
    <Link href={pathname} className="btn shadow-lg rounded border-0 topbtn">
      <i className="bi bi-chevron-double-up fs-4"></i>
    </Link>
  );
};

export default GoToTop;
