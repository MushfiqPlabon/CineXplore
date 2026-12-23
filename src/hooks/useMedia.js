import { useCallback, useEffect, useRef, useState } from "react";
import { getPopular, search } from "../api/media";

export function useMedia(mediaType) {
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [lastQuery, setLastQuery] = useState("");
	const requestId = useRef(0);

	const load = useCallback(
		async (query) => {
			const id = ++requestId.current;
			setLoading(true);
			setError(null);
			try {
				const data = query.trim() ? await search(query, mediaType) : await getPopular(mediaType);
				if (id !== requestId.current) return;
				setItems(data);
				setLastQuery(query);
			} catch (err) {
				if (id !== requestId.current) return;
				setError(err.message || "Something went wrong");
			} finally {
				if (id === requestId.current) setLoading(false);
			}
		},
		[mediaType],
	);

	useEffect(() => {
		load("");
		return () => {
			requestId.current += 1;
		};
	}, [load]);

	const retry = useCallback(() => load(lastQuery), [load, lastQuery]);

	return { items, loading, error, search: load, retry, lastQuery };
}
