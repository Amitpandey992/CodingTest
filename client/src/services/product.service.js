import axios from "axios";

export class ProductService {
    static async createProduct(name, price, description) {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/products`,
                {
                    name,
                    price,
                    description,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "token"
                        )}`,
                    },
                }
            );

            return response.data;
        } catch (error) {
            console.error("error during product creation", error);
            return {
                success: false,
                data: null,
                message: error?.response?.data?.message || error?.message,
            };
        }
    }

    static async getProducts() {
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_API_BASE_URL}/products`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "token"
                        )}`,
                    },
                }
            );

            return response.data;
        } catch (error) {
            console.error("error fetching products", error);
            return {
                success: false,
                data: null,
                message: error?.response?.data?.message || error?.message,
            };
        }
    }

    static async getProduct(id) {
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_API_BASE_URL}/products/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "token"
                        )}`,
                    },
                }
            );

            return response.data;
        } catch (error) {
            console.error("error fetching product by id", error);
            return {
                success: false,
                data: null,
                message: error?.response?.data?.message || error?.message,
            };
        }
    }

    static async updateProduct(id, data) {
        try {
            const response = await axios.put(
                `${import.meta.env.VITE_API_BASE_URL}/products/${id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "token"
                        )}`,
                    },
                }
            );

            return response.data;
        } catch (error) {
            console.error("error updating product by id", error);
            return {
                success: false,
                data: null,
                message: error?.response?.data?.message || error?.message,
            };
        }
    }

    static async deleteProduct(id) {
        try {
            const response = await axios.delete(
                `${import.meta.env.VITE_API_BASE_URL}/products/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "token"
                        )}`,
                    },
                }
            );

            return response.data;
        } catch (error) {
            console.error("error deleting product by id", error);
            return {
                success: false,
                data: null,
                message: error?.response?.data?.message || error?.message,
            };
        }
    }
}
