import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

export const Private = () => {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = sessionStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        const validateUser = async () => {
            try {
                const response = await fetch(`${backendUrl}/api/private`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    sessionStorage.removeItem("token");
                    navigate("/login");
                    return;
                }

                const data = await response.json();
                setUser(data.user);
            } catch (error) {
                sessionStorage.removeItem("token");
                navigate("/login");
            } finally {
                setLoading(false);
            }
        };

        validateUser();
    }, [navigate]);

    if (loading) {
        return (
            <div className="container mt-5">
                <h1>Loading...</h1>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <div className="card">
                <div className="card-body">
                    <h1 className="card-title">Private Dashboard</h1>
                    <p className="card-text">
                        This page is protected. Only authenticated users can see it.
                    </p>

                    {user && (
                        <div className="alert alert-success">
                            Logged in as: {user.email}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};