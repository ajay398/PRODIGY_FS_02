import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <div
            className="bg-dark text-white p-3"
            style={{
                width: "250px",
                minHeight: "100vh",
            }}
        >
            <h3 className="text-center mb-4">
                EMS
            </h3>

            <NavLink
                to="/dashboard"
                className="btn btn-dark w-100 mb-2 text-start"
            >
                Dashboard
            </NavLink>

            <NavLink
                to="/employees"
                className="btn btn-dark w-100 text-start"
            >
                Employees
            </NavLink>

            <NavLink
                to="/employees"
                className="btn btn-dark w-100 text-start mb-2"
            >
                Employees
            </NavLink>
        </div>
    );
}

export default Sidebar;