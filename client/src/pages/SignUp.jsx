import { useState } from "react";
import { useAuth } from "../context/useAuth";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
    const { signup } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            await signup(name, email, password);
            navigate("/products");
        } catch (e) {
            setError(e.message);
        }
    };

    return (
        <div className="container mx-auto p-4 bg-gray-900 text-gray-100 min-h-screen flex items-center justify-center">
            <div className="w-full max-w-md bg-gray-800 p-6 rounded-md border border-gray-700">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                    Sign Up
                </h2>
                <form onSubmit={onSubmit} className="space-y-4">
                    <input
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        placeholder="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
                    >
                        Create Account
                    </button>
                </form>
                <p className="text-gray-300 mt-4 text-center">
                    Have an account?{" "}
                    <Link
                        to="/signin"
                        className="text-blue-400 hover:text-blue-300 transition"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    );
}
