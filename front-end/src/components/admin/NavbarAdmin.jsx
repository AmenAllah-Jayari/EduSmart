import "./NavbarAdmin.css";
import { Navigate, NavLink } from "react-router-dom";

const AdminNavbar = () => {
  return (
    <div className="admin-navbar">
      <h3>Admin Panel</h3>

      <ul>
        <li>
          <NavLink to="/admin/addsubject">Add</NavLink>
        </li>
        <li>
          <NavLink to="/admin/deletesubject">Delete</NavLink>
        </li>
        <li>
          <NavLink to="/admin/updatesubject">update</NavLink>
        </li>
       
      </ul>
    </div>
  );
};

export default AdminNavbar;
