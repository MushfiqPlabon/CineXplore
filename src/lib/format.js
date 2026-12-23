export function formatTitle(item, mediaType) {
	return mediaType === "tv" ? item?.name : item?.title;
}

export function formatYear(item, mediaType) {
	const dateStr = mediaType === "tv" ? item?.first_air_date : item?.release_date;
	return dateStr ? new Date(dateStr).getFullYear() : "N/A";
}

export function formatRating(value) {
	return value ? Number(value).toFixed(1) : "N/A";
}

export function formatDirector(detail, mediaType) {
	if (mediaType === "tv") {
		return detail?.created_by?.[0]?.name || "Unknown";
	}
	const crew = detail?.credits?.crew || [];
	const dir = crew.find((c) => c.job === "Director");
	return dir ? dir.name : "Unknown";
}
