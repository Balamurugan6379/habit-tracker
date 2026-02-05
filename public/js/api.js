const API_URL = 'http://localhost:5000/api';

class APIService {
    constructor() {
        this.token = localStorage.getItem('token');
    }

    setToken(token) {
        this.token = token;
        localStorage.setItem('token', token);
    }

    getToken() {
        return this.token;
    }

    clearToken() {
        this.token = null;
        localStorage.removeItem('token');
    }

    getHeaders() {
        const headers = {
            'Content-Type': 'application/json'
        };
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        return headers;
    }

    async request(endpoint, method = 'GET', body = null) {
        try {
            const options = {
                method,
                headers: this.getHeaders()
            };

            if (body) {
                options.body = JSON.stringify(body);
            }

            const response = await fetch(`${API_URL}${endpoint}`, options);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'API request failed');
            }

            return data;
        } catch (error) {
            throw error;
        }
    }

    // Auth endpoints
    async register(name, email, password) {
        return this.request('/auth/register', 'POST', { name, email, password });
    }

    async login(email, password) {
        return this.request('/auth/login', 'POST', { email, password });
    }

    async getMe() {
        return this.request('/auth/me');
    }

    // Habit endpoints
    async getHabits() {
        return this.request('/habits');
    }

    async getHabit(id) {
        return this.request(`/habits/${id}`);
    }

    async createHabit(name, description, frequency, category) {
        return this.request('/habits', 'POST', { name, description, frequency, category });
    }

    async updateHabit(id, data) {
        return this.request(`/habits/${id}`, 'PUT', data);
    }

    async deleteHabit(id) {
        return this.request(`/habits/${id}`, 'DELETE');
    }

    // Log endpoints
    async logHabit(habitId, completed, notes = '', date = new Date()) {
        return this.request('/logs', 'POST', { habitId, completed, notes, date });
    }

    async getLogs() {
        return this.request('/logs');
    }

    async getHabitLogs(habitId) {
        return this.request(`/logs/habit/${habitId}`);
    }

    async updateLog(id, data) {
        return this.request(`/logs/${id}`, 'PUT', data);
    }

    async deleteLog(id) {
        return this.request(`/logs/${id}`, 'DELETE');
    }

    // Stats endpoints
    async getWeeklyStats() {
        return this.request('/stats/weekly');
    }

    async getMonthlyStats() {
        return this.request('/stats/monthly');
    }

    async getHabitProgress(habitId, days = 30) {
        return this.request(`/stats/habit/${habitId}?days=${days}`);
    }

    async getOverviewStats() {
        return this.request('/stats/overview');
    }
}

const api = new APIService();
