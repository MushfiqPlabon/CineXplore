import { imageUrl } from "../../api/media";

export default function PosterBox({ path, title, size = "w500" }) {
	const url = imageUrl(path, size);
	if (url) {
		return <img src={url} alt={title} className="w-full h-full object-cover" loading="lazy" />;
	}
	return (
		<div className="w-full h-full flex items-center justify-center text-muted-foreground">
			No poster available
		</div>
	);
}
