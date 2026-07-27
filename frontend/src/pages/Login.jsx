import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../services/authService";

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!username.trim() || !password.trim()) {
            alert("Please enter username and password.");
            return;
        }

        console.log("Login button clicked");

        setLoading(true);

        try {
            console.log("Calling login API...");

            const data = await loginUser(username, password);

            console.log("Login Success:", data);

            localStorage.setItem("token", data.access_token);

            console.log("Token Saved:", localStorage.getItem("token"));

            navigate("/dashboard");

        } catch (error) {

            console.error("Login Error:", error);

            if (error.response) {
                alert(error.response.data.detail);
            } else {
                alert("Unable to connect to the backend.");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">

            <div
                className="card shadow mt-5 mx-auto"
                style={{ maxWidth: "450px" }}
            >

                <div className="card-body">

                    <h2 className="text-center mb-4">
                        Employee Management Login
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label">
                                Username
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter username"
                                value={username}
                                onChange={(e) =>
                                    setUsername(e.target.value)
                                }
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                            />

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Login;