import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

import {
    getEmployee,
    updateEmployee,
} from "../services/employeeService";

function EditEmployee() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const {
        register,
        handleSubmit,
        reset,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm();

    useEffect(() => {

        loadEmployee();

    }, []);

    const loadEmployee = async () => {

        try {

            const employee = await getEmployee(id);

            reset(employee);

        } catch (error) {

            console.error(error);

            alert("Unable to load employee.");

        } finally {

            setLoading(false);

        }

    };

    const onSubmit = async (data) => {

        try {

            await updateEmployee(id, data);

            alert("Employee Updated Successfully");

            navigate("/employees");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.detail ||
                "Update Failed"
            );

        }

    };

    if (loading) {

        return (
            <div className="text-center mt-5">
                <h4>Loading...</h4>
            </div>
        );

    }

    return (

        <div className="container">

            <div className="card shadow">

                <div className="card-header bg-warning">

                    <h3>Edit Employee</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit(onSubmit)}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Employee ID</label>

                                <input
                                    className="form-control"
                                    {...register("employee_id", {
                                        required: true,
                                    })}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Full Name</label>

                                <input
                                    className="form-control"
                                    {...register("full_name", {
                                        required: true,
                                    })}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Email</label>

                                <input
                                    type="email"
                                    className="form-control"
                                    {...register("email")}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Phone</label>

                                <input
                                    className="form-control"
                                    {...register("phone")}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Department</label>

                                <input
                                    className="form-control"
                                    {...register("department")}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Designation</label>

                                <input
                                    className="form-control"
                                    {...register("designation")}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Salary</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    {...register("salary", {
                                        valueAsNumber: true,
                                    })}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Joining Date</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    {...register("joining_date")}
                                />

                            </div>

                        </div>

                        <button
                            className="btn btn-warning"
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? "Updating..."
                                : "Update Employee"}
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default EditEmployee;