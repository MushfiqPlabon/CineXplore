import { useEffect, useState } from "react";
import { getDetail, imageUrl } from "../api/media";
import { formatDirector, formatRating, formatTitle } from "../lib/format";
import Modal from "./Modal";
import Button from "./ui/Button";
import MovieMeta from "./ui/MovieMeta";

export default function MovieModal({ movieId, mediaType = "movie", onClose, onWatch }) {
	const [movie, setMovie] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		if (!movieId) return;
		setMovie(null);
		setLoading(true);
		setError(null);
		let cancelled = false;

		(async () => {
			try {
				const detail = await getDetail(movieId, mediaType, { appendToResponse: "credits" });
				if (cancelled) return;
				setMovie(detail);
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

	const title = formatTitle(movie, mediaType);
	const dateStr = movie ? (mediaType === "tv" ? movie.first_air_date : movie.release_date) : null;
	const backdropUrl = imageUrl(movie?.backdrop_path, "w1280");
	const posterUrl = imageUrl(movie?.poster_path);
	const rating = formatRating(movie?.vote_average);
	const releaseDate = dateStr ? new Date(dateStr).toLocaleDateString() : "N/A";
	const genres = movie?.genres || [];
	const director = movie ? formatDirector(movie, mediaType) : "Unknown";

	return (
		<Modal onClose={onClose} ariaLabel={title || "Movie details"}>
			{loading ? (
				<div className="p-8 flex items-center justify-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
				</div>
			) : error ? (
				<div className="p-8 text-center">
					<p className="text-destructive mb-4">{error}</p>
					<Button variant="primary" onClick={onClose}>
						Close
					</Button>
				</div>
			) : (
				movie && (
					<>
						<div className="relative">
							{backdropUrl ? (
								<img
									src={backdropUrl}
									alt={title}
									className="w-full h-64 md:h-80 object-cover rounded-t-2xl"
								/>
							) : posterUrl ? (
								<img
									src={posterUrl}
									alt={title}
									className="w-full h-64 md:h-80 object-cover rounded-t-2xl"
								/>
							) : (
								<div className="w-full h-64 md:h-80 bg-secondary rounded-t-2xl flex items-center justify-center text-muted-foreground">
									No poster available
								</div>
							)}
							<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-t-2xl"></div>
						</div>

						<div className="p-6 md:p-8">
							<h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{title}</h2>

							<MovieMeta
								rating={`Rating: ${rating}`}
								releaseDate={`Release: ${releaseDate}`}
								size={18}
								className="mb-6 flex-wrap"
							/>

							{genres.length > 0 && (
								<p className="text-sm text-muted-foreground mb-4">
									Genres: {genres.map((g) => g.name).join(", ")}
								</p>
							)}

							<p className="text-sm text-muted-foreground mb-4">
								{mediaType === "tv" ? "Creator" : "Director"}: {director}
							</p>

							<div className="mt-4">
								<h3 className="text-sm font-semibold text-foreground mb-2">Overview</h3>
								<p className="text-muted-foreground leading-relaxed">
									{movie.overview || "No overview available"}
								</p>
							</div>

							<div className="mt-6">
								<Button variant="primary" onClick={() => onWatch?.(movie.id)}>
									Where to watch
								</Button>
							</div>
						</div>
					</>
				)
			)}
		</Modal>
	);
}
