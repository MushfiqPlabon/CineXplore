import { useEffect, useState } from "react";
import { getWatchProviders, imageUrl } from "../api/media";
import Modal from "./Modal";
import Button from "./ui/Button";

const REGIONS = (results) => Object.keys(results || {}).sort();

export default function WatchProvidersModal({ movieId, mediaType = "movie", onClose }) {
	const [results, setResults] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [region, setRegion] = useState(null);

	useEffect(() => {
		if (!movieId) return;
		setResults(null);
		setLoading(true);
		setError(null);
		let cancelled = false;
		(async () => {
			try {
				const data = await getWatchProviders(movieId, mediaType);
				if (cancelled) return;
				setResults(data);
				const regions = REGIONS(data);
				setRegion(regions.includes("US") ? "US" : (regions[0] ?? null));
			} catch (err) {
				if (cancelled) return;
				setError(err.message || "Something went wrong");
			} finally {
				if (!cancelled) setLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [movieId, mediaType]);

	const regions = REGIONS(results);
	const entry = region ? results?.[region] : null;
	const providers = (key) =>
		(entry?.[key] || []).slice().sort((a, b) => a.display_priority - b.display_priority);

	const renderProvider = (p) => (
		<a
			key={p.provider_id}
			href={entry?.link || "#"}
			target="_blank"
			rel="noopener noreferrer"
			className="flex items-center gap-2 p-2 rounded-lg hover:bg-secondary transition-colors"
		>
			{p.logo_path ? (
				<img src={imageUrl(p.logo_path, "w92")} alt={p.provider_name} className="w-8 h-8 rounded" />
			) : null}
			<span className="text-sm text-foreground">{p.provider_name}</span>
		</a>
	);

	const section = (title, key) => {
		const list = providers(key);
		if (!list.length) return null;
		return (
			<div className="mb-4">
				<h3 className="text-sm font-semibold text-foreground mb-2">{title}</h3>
				<div className="flex flex-wrap gap-2">{list.map(renderProvider)}</div>
			</div>
		);
	};

	return (
		<Modal onClose={onClose} ariaLabel="Where to watch">
			<div className="p-6 md:p-8">
				<h2 className="text-2xl font-bold text-foreground mb-4">Where to watch</h2>
				{loading ? (
					<div className="flex items-center justify-center py-8">
						<div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary" />
					</div>
				) : error ? (
					<p className="text-destructive mb-4">{error}</p>
				) : regions.length === 0 ? (
					<p className="text-muted-foreground">No watch options listed.</p>
				) : (
					<>
						{regions.length > 1 && (
							<label className="block mb-4 text-sm text-muted-foreground">
								Region
								<select
									className="ml-2 rounded border border-border bg-card text-foreground"
									value={region || ""}
									onChange={(e) => setRegion(e.target.value)}
								>
									{regions.map((r) => (
										<option key={r} value={r}>
											{r}
										</option>
									))}
								</select>
							</label>
						)}
						{section("Stream", "flatrate")}
						{section("Rent", "rent")}
						{section("Buy", "buy")}
						{!entry?.flatrate?.length && !entry?.rent?.length && !entry?.buy?.length && (
							<p className="text-muted-foreground">No providers for this region.</p>
						)}
						{entry?.link && (
							<div className="mt-4">
								<Button
									variant="secondary"
									onClick={() => window.open(entry.link, "_blank", "noopener,noreferrer")}
								>
									Open on TMDB
								</Button>
							</div>
						)}
					</>
				)}
			</div>
		</Modal>
	);
}
