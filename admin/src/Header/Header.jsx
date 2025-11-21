import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { Link, useHistory } from "react-router-dom";

function Header() {
  const { user, dispatch } = useContext(AuthContext);
  const history = useHistory();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("user");
    history.push("/login");
  };

  return (
    <header className="topbar" data-navbarbg="skin6">
      <nav className="navbar top-navbar navbar-expand-md">
        <div className="navbar-brand">
          <Link to="/">Admin Page</Link>
        </div>
        <ul className="navbar-nav ml-auto">
          <li className="nav-item">
            <span className="nav-link">Hello, {user ? user.email : ""}</span>
          </li>
          <li className="nav-item">
            <button className="btn btn-link nav-link" onClick={handleLogout}>
              <i data-feather="power" className="svg-icon mr-2 ml-1"></i>
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
