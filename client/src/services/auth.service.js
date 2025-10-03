import axios from "axios";

export class AuthService {
    static async signIn(email, password) {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/auth/signin`,
                {
                    email,
                    password,
                }
            );
            return response.data;
        } catch (error) {
            console.error("Error during login", error);
            return {
                success: false,
                data: null,
                message: error,
            };
        }
    }

    static async signUp(name, email, password) {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/auth/signup`,
                {
                    name,
                    email,
                    password,
                }
            );
            return response.data;
        } catch (error) {
            console.error("Error during login", error);
            return {
                success: false,
                data: null,
                message: error,
            };
        }
    }
}
