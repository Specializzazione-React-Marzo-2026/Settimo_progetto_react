import { Link } from "react-router";
import routes from "../router/routes";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to={routes.home}>
            Navbar
          </Link>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  aria-current="page"
                  to={routes.home}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to={routes.info}>
                  Info
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to={routes.register}>
                  Registrati
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to={routes.login}>
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
