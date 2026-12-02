import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import useNavbarAuth from "../hooks/useNavbarAuth";

export default function Body() {
  // Auth is read ONCE here and passed down to Navbar,
  // so the layout can change depending on logged-in state.
  const { isLoggedIn, user, handleLogOut } = useNavbarAuth();

  return (
    <div className="min-h-dvh w-full">
      <Navbar isLoggedIn={isLoggedIn} user={user} handleLogOut={handleLogOut} />

      {/*
        Logged in  -> leave room for the fixed sidebar (left) and topbar (top)
        Logged out -> no offsets at all (the navbar is a normal sticky header)
      */}
      <main
        className={
          isLoggedIn
            ? "min-h-dvh min-w-0 pt-18 md:ml-60"
            : "min-h-[calc(100dvh-var(--nav-h))] w-full min-w-0"
        }
      >
        <Outlet />
      </main>
    </div>
  );
}