import { CalendarIcon, StarIcon } from "../Icon";

export default function MovieMeta({ rating, releaseDate, size = 16, className = "" }) {
	return (
		<div className={`flex items-center gap-4 text-sm text-muted-foreground ${className}`}>
			<div className="flex items-center gap-1">
				<StarIcon size={size} />
				<span>{rating}</span>
			</div>
			<div className="flex items-center gap-1">
				<CalendarIcon size={size} />
				<span>{releaseDate}</span>
			</div>
		</div>
	);
}
