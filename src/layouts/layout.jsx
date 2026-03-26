import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

export default function Layout() {
  return (
    <>
      <Navbar />
        <main className="container-fluid">
            <section className="row">
                <article className="col-2">
                    <h2>Sidebar</h2>
                </article>
                <article className="col-10">
                    <Outlet />
                </article>
            </section>
        </main>

     
    </>
  );
}
