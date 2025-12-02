import { PRIVATE_API_URL } from '$env/static/private';

export function createApiClient(event) {
	const token = event.cookies.get('auth_token');

	const baseHeaders = {
		Accept: 'application/json',
		'Content-Type': 'application/json'
	};

	const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

	function buildUrl(path) {
		return `${PRIVATE_API_URL}${path}`;
	}

	async function handleResponse(path, res) {
		const data = await res.json().catch(() => null);

		if (!res.ok) {
			const err = new Error(data?.message || `Error en petición ${path}`);
			err.status = res.status;
			err.data = data;
			throw err;
		}

		return data;
	}

	async function get(path) {
		const res = await event.fetch(buildUrl(path), {
			method: 'GET',
			headers: {
				...baseHeaders,
				...authHeaders
			}
		});

		return handleResponse(path, res);
	}

	async function post(path, body = {}) {
		const res = await event.fetch(buildUrl(path), {
			method: 'POST',
			headers: {
				...baseHeaders,
				...authHeaders
			},
			body: JSON.stringify(body)
		});

		return handleResponse(path, res);
	}

	async function put(path, body = {}) {
		const res = await event.fetch(buildUrl(path), {
			method: 'PUT',
			headers: {
				...baseHeaders,
				...authHeaders
			},
			body: JSON.stringify(body)
		});

		return handleResponse(path, res);
	}

	async function del(path) {
		const res = await event.fetch(buildUrl(path), {
			method: 'DELETE',
			headers: {
				...baseHeaders,
				...authHeaders
			}
		});

		return handleResponse(path, res);
	}

	return { get, post, put, del };
}
