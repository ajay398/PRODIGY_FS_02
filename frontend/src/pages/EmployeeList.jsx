import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    getEmployees,
    deleteEmployee,
} from "../services/employeeService";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("");
    const [designationFilter, setDesignationFilter] = useState("");

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        try {

            setLoading(true);
            setError("");

            const data = await getEmployees();

            setEmployees(data);

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.detail ||
                "Unable to load employees."
            );

        } finally {

            setLoading(false);

        }
    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) return;

        try {

            await deleteEmployee(id);

            alert("Employee deleted successfully.");

            loadEmployees();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.detail ||
                "Unable to delete employee."
            );

        }

    };

    const filteredEmployees = useMemo(() => {

        return employees.filter((employee) => {

            const matchesSearch =
                employee.full_name
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) ||

                employee.employee_id
                    ?.toLowerCase()
                    .includes(search.toLowerCase());

            const matchesDepartment =
                departmentFilter === "" ||
                employee.department === departmentFilter;

            const matchesDesignation =
                designationFilter === "" ||
                employee.designation === designationFilter;

            return (
                matchesSearch &&
                matchesDepartment &&
                matchesDesignation
            );

        });

    }, [
        employees,
        search,
        departmentFilter,
        designationFilter,
    ]);

    const departments = [
        ...new Set(
            employees.map((e) => e.department)
        ),
    ];

    const designations = [
        ...new Set(
            employees.map((e) => e.designation)
        ),
    ];

    if (loading) {
        return (
            <div className="text-center mt-5">
                <div
                    className="spinner-border"
                    role="status"
                ></div>
                <p className="mt-3">
                    Loading Employees...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger">
                {error}
            </div>
        );
    }

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>Employees</h2>

                <Link
                    to="/employees/add"
                    className="btn btn-primary"
                >
                    + Add Employee
                </Link>

            </div>

            <div className="card shadow">

                <div className="card-body">

                    <div className="row mb-3">

                        <div className="col-md-4">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by Name or Employee ID"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />

                        </div>

                        <div className="col-md-3">

                            <select
                                className="form-select"
                                value={departmentFilter}
                                onChange={(e) =>
                                    setDepartmentFilter(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="">
                                    All Departments
                                </option>

                                {departments.map((department) => (

                                    <option
                                        key={department}
                                        value={department}
                                    >
                                        {department}
                                    </option>

                                ))}

                            </select>

                        </div>

                        <div className="col-md-3">

                            <select
                                className="form-select"
                                value={designationFilter}
                                onChange={(e) =>
                                    setDesignationFilter(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="">
                                    All Designations
                                </option>

                                {designations.map((designation) => (

                                    <option
                                        key={designation}
                                        value={designation}
                                    >
                                        {designation}
                                    </option>

                                ))}

                            </select>

                        </div>

                        <div className="col-md-2">

                            <button
                                className="btn btn-secondary w-100"
                                onClick={() => {

                                    setSearch("");

                                    setDepartmentFilter("");

                                    setDesignationFilter("");

                                }}
                            >
                                Clear
                            </button>

                        </div>

                    </div>

                    <table className="table table-bordered table-hover">

                        <thead className="table-dark">

                            <tr>

                                <th>ID</th>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Salary</th>
                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredEmployees.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center"
                                    >
                                        No Employees Found
                                    </td>

                                </tr>

                            ) : (

                                filteredEmployees.map((employee) => (

                                    <tr key={employee.id}>

                                        <td>{employee.id}</td>
                                        <td>{employee.employee_id}</td>
                                        <td>{employee.full_name}</td>
                                        <td>{employee.email}</td>
                                        <td>{employee.department}</td>
                                        <td>{employee.designation}</td>
                                        <td>₹ {employee.salary}</td>

                                        <td>

                                            <Link
                                                to={`/employees/edit/${employee.id}`}
                                                className="btn btn-warning btn-sm me-2"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    handleDelete(employee.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default EmployeeList;