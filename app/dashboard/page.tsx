"use client";

import Link from "next/link";
import Button from "../../components/common/button";
import useAuth from "../../hooks/useAuth";

const DashboardPage = () => {
  const { user, logout } = useAuth();
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      {user ? (
        <>
          <h1 className="dark:text-white text-5xl">
            Welcome, <span className="text-sky-500">{user.name.first}</span>{" "}
            Dear
          </h1>
          <Button
            label="Logout"
            onClick={() => logout()}
            className="bg-red-400 text-white py-2 px-4 mt-40 rounded-lg cursor-pointer"
          />
        </>
      ) : (
        <p className="text-2xl dark:text-white">Your not Authenticated. Please log in.</p>
      )}
    </div>
  );
};

export default DashboardPage;
