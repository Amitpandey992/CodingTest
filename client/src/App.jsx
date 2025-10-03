import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import AuthProvider from "./context/AuthProvider.jsx";
import { useAuth } from "./context/useAuth.js";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Products from "./pages/Products";

function PrivateRoute({ children }) {
    const { token } = useAuth();
    return token ? children : <Navigate to="/signin" replace />;
}

function PublicRoute({ children }) {
    const { token } = useAuth();
    return token ? <Navigate to="/products" replace /> : children;
}

function Layout({ children }) {
    return (
        <div className="bg-gray-900 text-gray-100 min-h-screen">
            <nav className="container mx-auto p-4 flex gap-4 mb-6">
                <Link
                    to="/products"
                    className="text-blue-400 hover:text-blue-300 transition"
                >
                    Products
                </Link>
                <Link
                    to="/signin"
                    className="text-blue-400 hover:text-blue-300 transition"
                >
                    Sign In
                </Link>
                <Link
                    to="/signup"
                    className="text-blue-400 hover:text-blue-300 transition"
                >
                    Sign Up
                </Link>
            </nav>
            <main className="container mx-auto p-4">{children}</main>
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Layout>
                    <Routes>
                        <Route
                            path="/"
                            element={<Navigate to="/products" replace />}
                        />
                        <Route
                            path="/signin"
                            element={
                                <PublicRoute>
                                    <SignIn />
                                </PublicRoute>
                            }
                        />
                        <Route
                            path="/signup"
                            element={
                                <PublicRoute>
                                    <SignUp />
                                </PublicRoute>
                            }
                        />
                        <Route
                            path="/products"
                            element={
                                <PrivateRoute>
                                    <Products />
                                </PrivateRoute>
                            }
                        />
                        <Route path="*" element={<p>Not Found</p>} />
                    </Routes>
                </Layout>
            </BrowserRouter>
        </AuthProvider>
    );
}
