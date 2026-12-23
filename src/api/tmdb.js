const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

if (!API_KEY) {
	throw new Error("VITE_TMDB_API_KEY is required. Set it in .env");
}

// --- HTTP helpers ---

function buildUrl(path, params = {}) {
	const url = new URL(`${BASE_URL}${path}`);
	url.searchParams.append("api_key", API_KEY);
	Object.entries(params).forEach(([key, value]) => {
		if (value !== undefined && value !== null && value !== "") {
			url.searchParams.append(key, value);
		}
	});
	return url.toString();
}

async function fetchJson(url) {
	const response = await fetch(url);
	if (!response.ok) {
		const message =
			response.status === 401
				? "Invalid API key"
				: response.status === 404
					? "Resource not found"
					: response.status === 429
						? "Rate limit reached. Please wait a moment."
						: "Something went wrong";
		throw new Error(message);
	}
	return response.json();
}

// --- Path resolution ---

const PATHS = {
	movie: { popular: "/movie/popular", search: "/search/movie", detail: "/movie/{id}" },
	tv: { popular: "/tv/popular", search: "/search/tv", detail: "/tv/{id}" },
};

function resolvePath(mediaType, kind, id) {
	const entry = PATHS[mediaType] ?? PATHS.movie;
	const template = entry[kind];
	if (typeof template === "function") return template(id);
	return template?.replace("{id}", id) ?? template;
}

// --- Service functions ---

export async function getPopularMedia(mediaType) {
	const path = resolvePath(mediaType, "popular");
	const data = await fetchJson(buildUrl(path));
	return data.results || [];
}

export async function searchMedia(query, mediaType) {
	const trimmed = query?.trim();
	if (!trimmed) {
		return getPopularMedia(mediaType);
	}
	const path = resolvePath(mediaType, "search");
	const data = await fetchJson(buildUrl(path, { query: trimmed }));
	return data.results || [];
}

export async function getMediaDetail(id, mediaType, opts = {}) {
	const path = resolvePath(mediaType, "detail", id);
	const params = opts.appendToResponse ? { append_to_response: opts.appendToResponse } : {};
	return fetchJson(buildUrl(path, params));
}

export async function getWatchProviders(id, mediaType) {
	const kind = mediaType === "tv" ? "tv" : "movie";
	const data = await fetchJson(buildUrl(`/${kind}/${id}/watch/providers`));
	return data.results || {};
}

export function imageUrl(path, size = "w500") {
	return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
