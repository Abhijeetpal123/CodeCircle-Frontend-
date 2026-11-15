import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Body() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="min-h-screen min-w-0 pt-18 md:ml-60">
        <Outlet />
      </main>
    </div>
  );
}