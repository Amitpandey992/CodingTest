import { useEffect, useMemo, useState, useCallback } from "react";
import { useAuth } from "../context/useAuth";
import { ProductService } from "../services/product.service";
import ProductModal from "../components/ProductModal";

export default function Products() {
    const { user, signout } = useAuth();
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const pages = useMemo(
        () => Math.max(Math.ceil(total / limit), 1),
        [total, limit]
    );

    const load = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const response = await ProductService.getProducts({
                page,
                limit,
                search,
            });
            console.log(response);
            const dataItems = response.data.items;
            setItems(dataItems);
            setTotal(response.data.total ?? dataItems.length);
        } catch (e) {
            if (e.code === 401) {
                window.location.href = "/signin";
                return;
            }
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }, [page, limit, search]);

    useEffect(() => {
        load();
    }, [page, limit, load]);

    const openCreateModal = () => {
        setEditingProduct(null);
        setModalOpen(true);
    };

    const openEditModal = (product) => {
        setEditingProduct(product);
        setModalOpen(true);
    };

    const handleModalSubmit = async (data) => {
        try {
            if (editingProduct) {
                await ProductService.updateProduct(editingProduct._id, data);
            } else {
                await ProductService.createProduct(data.name, data.price, data.description);
            }
            setModalOpen(false);
            setEditingProduct(null);
            load();
        } catch (e) {
            alert(e.message);
        }
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditingProduct(null);
    };

    const onDelete = async (id) => {
        if (!confirm("Delete product?")) return;
        try {
            await ProductService.deleteProduct(id);
            load();
        } catch (e) {
            alert(e.message);
        }
    };

    return (
        <div className="container mx-auto p-4 bg-gray-900 text-gray-100 min-h-screen">
            <header className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Products</h2>
                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <span className="text-gray-300">
                                Hello, {user.name}
                            </span>
                            <button
                                onClick={signout}
                                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition"
                            >
                                Sign out
                            </button>
                        </>
                    ) : null}
                </div>
            </header>

            <div className="flex flex-wrap gap-4 mb-6">
                <input
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 p-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    onClick={() => {
                        setPage(1);
                        load();
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
                >
                    Search
                </button>
                <select
                    value={limit}
                    onChange={(e) => {
                        setLimit(Number(e.target.value));
                        setPage(1);
                    }}
                    className="p-2 bg-gray-800 border border-gray-700 rounded-md text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {[5, 10, 20, 50].map((n) => (
                        <option key={n} value={n} className="bg-gray-800">
                            {n} / page
                        </option>
                    ))}
                </select>
                <button
                    onClick={openCreateModal}
                    disabled={!user}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    New
                </button>
            </div>

            {loading ? (
                <p className="text-gray-300">Loading...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full bg-gray-800 border border-gray-700 rounded-md">
                        <thead>
                            <tr className="bg-gray-700">
                                <th className="p-3 text-left text-gray-200">
                                    Name
                                </th>
                                <th className="p-3 text-left text-gray-200">
                                    Description
                                </th>
                                <th className="p-3 text-left text-gray-200">
                                    Price
                                </th>
                                <th className="p-3 text-left text-gray-200">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((p) => (
                                <tr
                                    key={p._id}
                                    className="border-t border-gray-700 hover:bg-gray-700"
                                >
                                    <td className="p-3">{p.name}</td>
                                    <td className="p-3">{p.description}</td>
                                    <td className="p-3">
                                        ${Number(p.price).toFixed(2)}
                                    </td>
                                    <td className="p-3 flex gap-2">
                                        <button
                                            onClick={() => openEditModal(p)}
                                            disabled={!user}
                                            className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => onDelete(p._id)}
                                            disabled={!user}
                                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="flex items-center gap-4 mt-6">
                <button
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Prev
                </button>
                <span className="text-gray-300">
                    Page {page} of {pages}
                </span>
                <button
                    onClick={() => setPage((p) => Math.min(p + 1, pages))}
                    disabled={page === pages}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next
                </button>
            </div>

            <ProductModal
                isOpen={modalOpen}
                onClose={closeModal}
                onSubmit={handleModalSubmit}
                product={editingProduct}
                title={editingProduct ? "Edit Product" : "Add Product"}
            />
        </div>
    );
}
