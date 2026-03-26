import Navbar from "../components/Navbar";
import { Outlet } from "react-router";

export default function Auth() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
