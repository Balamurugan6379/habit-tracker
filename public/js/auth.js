// Authentication management
class AuthManager {
    constructor() {
        this.isAuthenticated = !!localStorage.getItem('token');
    }

    async login(email, password) {
        try {
            const response = await api.login(email, password);
            api.setToken(response.token);
            this.isAuthenticated = true;
            return response;
        } catch (error) {
            throw error;
        }
    }

    async register(name, email, password) {
        try {
            const response = await api.register(name, email, password);
            api.setToken(response.token);
            this.isAuthenticated = true;
            return response;
        } catch (error) {
            throw error;
        }
    }

    logout() {
        api.clearToken();
        this.isAuthenticated = false;
    }

    async getCurrentUser() {
        try {
            return await api.getMe();
        } catch (error) {
            this.isAuthenticated = false;
            throw error;
        }
    }
}

const auth = new AuthManager();
