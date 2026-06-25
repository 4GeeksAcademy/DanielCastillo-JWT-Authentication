import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
    const navigate = useNavigate();
    const token = sessionStorage.getItem("token");

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-light bg-light">
            <div className="container">
                <Link to="/" className="text-decoration-none">
                    <span className="navbar-brand mb-0 h1">JWT Authentication</span>
                </Link>

                <div className="d-flex gap-2">
                    <Link to="/">
                        <button className="btn btn-outline-secondary">Home</button>
                    </Link>

                    {token ? (
                        <>
                            <Link to="/private">
                                <button className="btn btn-primary">Private</button>
                            </Link>

                            <button onClick={handleLogout} className="btn btn-danger">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                <button className="btn btn-outline-primary">Login</button>
                            </Link>

                            <Link to="/signup">
                                <button className="btn btn-primary">Signup</button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};