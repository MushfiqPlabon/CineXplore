import { useCallback, useState } from "react";
import Footer from "../components/Footer";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Button from "../components/ui/Button";
import WatchProvidersModal from "../components/WatchProvidersModal";
import { useMedia } from "../hooks/useMedia";

export default function BrowsePage({ navigateTo, mediaType = "movie" }) {
	const isTV = mediaType === "tv";
	const { items, loading, error, search, retry } = useMedia(mediaType);
	const [selectedId, setSelectedId] = useState(null);
	const [watchId, setWatchId] = useState(null);

	const handleSeeDetails = useCallback((id) => setSelectedId(id), []);
	const handleWatch = useCallback((id) => setWatchId(id), []);
	const handleCloseModal = useCallback(() => setSelectedId(null), []);
	const handleCloseWatch = useCallback(() => setWatchId(null), []);

	const renderContent = () => {
		if (loading) {
			return (
				<div className="flex items-center justify-center py-12">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
				</div>
			);
		}

		if (error) {
			return (
				<div className="text-center py-12">
					<p className="text-destructive mb-4">{error}</p>
					<Button onClick={retry}>Retry</Button>
				</div>
			);
		}

		if (items.length === 0) {
			return (
				<div className="text-center py-12">
					<p className="text-muted-foreground">No results found</p>
				</div>
			);
		}

		return (
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
				{items.map((item) => (
					<MovieCard
						key={item.id}
						movie={item}
						mediaType={mediaType}
						onSeeDetails={handleSeeDetails}
						onWatch={handleWatch}
					/>
				))}
			</div>
		);
	};

	return (
		<>
			<Navbar navigateTo={navigateTo} />
			<main className="flex-1">
				<div className="container mx-auto px-4 py-8">
					<SearchBar
						onSearch={search}
						loading={loading}
						ariaLabel={isTV ? "Search TV shows" : "Search movies"}
					/>
					{renderContent()}
				</div>
			</main>
			<Footer />
			{selectedId && (
				<MovieModal
					movieId={selectedId}
					mediaType={mediaType}
					onClose={handleCloseModal}
					onWatch={handleWatch}
				/>
			)}
			{watchId && (
				<WatchProvidersModal movieId={watchId} mediaType={mediaType} onClose={handleCloseWatch} />
			)}
		</>
	);
}
