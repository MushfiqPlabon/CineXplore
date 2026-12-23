import { memo } from "react";
import { formatRating, formatTitle, formatYear } from "../lib/format";
import Button from "./ui/Button";
import MovieMeta from "./ui/MovieMeta";
import PosterBox from "./ui/PosterBox";

const MovieCard = memo(function MovieCard({ movie, mediaType = "movie", onSeeDetails, onWatch }) {
	const title = formatTitle(movie, mediaType);
	const releaseYear = formatYear(movie, mediaType);
	const rating = formatRating(movie.vote_average);

	return (
		<div className="bg-card border border-border rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
			<div className="aspect-[2/3] bg-secondary flex items-center justify-center overflow-hidden">
				<PosterBox path={movie.poster_path} title={title} />
			</div>
			<div className="p-4 flex-1 flex flex-col">
				<h3 className="text-foreground font-semibold text-lg mb-2 line-clamp-1">{title}</h3>
				<MovieMeta rating={rating} releaseDate={releaseYear} />
				<div className="flex gap-2 mt-auto pt-4">
					<Button variant="primary" onClick={() => onSeeDetails(movie.id)}>
						Details
					</Button>
					<Button variant="secondary" onClick={() => onWatch(movie.id)}>
						Where to watch
					</Button>
				</div>
			</div>
		</div>
	);
});

export default MovieCard;
