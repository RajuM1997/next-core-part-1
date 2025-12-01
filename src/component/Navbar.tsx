"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  return (
    <nav className="w-full bg-gray-900 text-white py-5 px-6 flex items-center justify-between">
      <div className="text-xl font-bold">
        <Link href={"/"}>NextJs</Link>
      </div>
      <div className="flex space-x-6">
        <Link
          href="/product"
          className={`${
            pathname === "/product"
              ? "text-blue-500 font-bold underline"
              : "text-white hover:underline"
          }`}
        >
          Product
        </Link>
        <Link
          href="/about"
          className={`${
            pathname === "/about"
              ? "text-blue-500 font-bold underline"
              : "text-white hover:underline"
          }`}
        >
          About
        </Link>
        <Link
          href="/contact"
          className={`${
            pathname === "/contact"
              ? "text-blue-500 font-bold underline"
              : "text-white hover:underline"
          }`}
        >
          Contact
        </Link>
        <Link
          href="/dashboard"
          className={`${
            pathname === "/dashboard"
              ? "text-blue-500 font-bold underline"
              : "text-white hover:underline"
          }`}
        >
          Dashboard
        </Link>
        <Link
          href="/login"
          className={`${
            pathname === "/login"
              ? "text-blue-500 font-bold underline"
              : "text-white hover:underline"
          }`}
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
