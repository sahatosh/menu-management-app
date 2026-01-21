import axios from 'axios';

const api = axios.create({
	baseURL: 'http://localhost:3001',
});

/**
 * Interviewer note:
 * - We use JSON Server as a lightweight mock backend. It exposes RESTful endpoints
 *   (GET/POST/PUT/DELETE) based on a simple db.json file, which is perfect to
 *   validate business logic quickly without building a full backend.
 * - Axios instance centralizes the baseURL and allows cross-cutting concerns
 *   (interceptors, headers) to be added in one place if needed.
 */
const createResourceClient = (resource) => ({
	/**
	 * CRUD helpers:
	 * - getAll: GET /<resource> → returns the collection
	 * - add: POST /<resource> with body → returns created entity (with id)
	 * - update: PUT /<resource>/:id with updated entity → returns updated entity
	 * - delete: DELETE /<resource>/:id → returns empty object
	 *
	 * These small, predictable wrappers keep UI components simple and reusable.
	 */
	getAll: async () => {
		const response = await api.get(`/${resource}`);
		return response.data;
	},
	add: async (data) => {
		const response = await api.post(`/${resource}`, data);
		return response.data;
	},
	update: async (id, data) => {
		const response = await api.put(`/${resource}/${id}`, data);
		return response.data;
	},
	delete: async (id) => {
		const response = await api.delete(`/${resource}/${id}`);
		return response.data;
	},
});

// Reusable clients — any future resource can be added by calling createResourceClient('name')
export const singleMenus = createResourceClient('singleMenus');
export const subMenus = createResourceClient('subMenus');

export default api;

