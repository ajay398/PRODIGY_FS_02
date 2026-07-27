import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { createEmployee } from "../services/employeeService";

function AddEmployee() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm();

    const onSubmit = async (data) => {

        try {

            await createEmployee(data);

            alert("Employee Added Successfully");

            navigate("/employees");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.detail ||
                "Failed to add employee."
            );
        }

    };

    return (

        <div className="container">

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    <h3>Add Employee</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit(onSubmit)}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Employee ID</label>

                                <input
                                    className="form-control"
                                    {...register("employee_id", {
                                        required: "Employee ID is required"
                                    })}
                                />

                                <small className="text-danger">
                                    {errors.employee_id?.message}
                                </small>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Full Name</label>

                                <input
                                    className="form-control"
                                    {...register("full_name", {
                                        required: "Full Name is required"
                                    })}
                                />

                                <small className="text-danger">
                                    {errors.full_name?.message}
                                </small>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Email</label>

                                <input
                                    type="email"
                                    className="form-control"
                                    {...register("email", {
                                        required: "Email is required"
                                    })}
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
                                        valueAsNumber: true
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
                            className="btn btn-success"
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? "Saving..."
                                : "Save Employee"}
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default AddEmployee;