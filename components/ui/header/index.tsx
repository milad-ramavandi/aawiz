"use client";
import useTheme from "@/hooks/useTheme";
import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import React from "react";

const Header = () => {
  const {theme, toggleTheme} = useTheme();
  return (
    <div className="mt-5 rounded-lg flex items-center justify-between bg-gray-500 text-white px-5 py-2">
      <Link href={"/"} className="text-[#b1ff33] text-2xl">
        Aawiz
      </Link>
      <div className="flex items-center space-x-2">
        <button
            onClick={() => toggleTheme()}
            className={`relative w-20 h-10 p-1 rounded-full transition-colors bg-black flex items-center justify-between`}
          >
            <div
              className={`absolute top-1 w-8 h-8 rounded-full shadow-md flex items-center justify-center bg-white transition-all duration-300`}
              style={{
                left: `${theme === "dark" ? "4px" : "44px"}`
              }}
            ></div>
            <Sun className="w-6 h-6" />
            <Moon className="w-6 h-6" />
          </button>
        <Link
          href={"/login"}
          className={
            "px-4 py-2 bg-black text-white hover:bg-black/50 transition duration-300 rounded-md"
          }
        >
          Login
        </Link>
        <Link
          href={"/dashboard"}
          className={
            "px-4 py-2 bg-black text-white hover:bg-black/50 transition duration-300 rounded-md"
          }
        >
          Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Header;
