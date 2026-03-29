import { Link, NavLink, Outlet } from "react-router";
import { useNavigate } from "react-router";
import "../src/App.css";
export function Navbar() {
  const data = useNavigate();
  console.log(data);
  const handledata = () => {
    data("/about");
  };
  return (
    <div>
      <div className="header">
        <div>
          <Link className="link">
            <h2>Logo!</h2>
          </Link>
        </div>
        <div>
          <ul>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "custom-active link" : "link"
                }
                to="/"
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "custom-active link" : "link"
                }
                to="/in/Login"
              >
                Login
              </NavLink>
            </li>

            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "custom-active link" : "link"
                }
                to="/About"
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "custom-active link" : "link"
                }
                to="/College"
              >
                College
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
      <h2>About page redircet by button!</h2>
      <button onClick={handledata}>Go to homepage!</button>
      <Outlet />
    </div>
  );
}
