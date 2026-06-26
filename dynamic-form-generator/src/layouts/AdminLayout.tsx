import { Link, Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <>
      <div className="navbar">
        <h1>Dynamic Form Generator</h1>

        <div className="nav-actions">
          <Link className="nav-link" to="/admin">
            Admin Portal
          </Link>

          <Link className="nav-link" to="/">
            User Portal
          </Link>

          <span className="testing-note">
            Testing only — switch using these buttons (don't refresh the page)
          </span>
        </div>
      </div>

      <div className="page">
        <Outlet />
      </div>
    </>
  );
};

export default AdminLayout;
