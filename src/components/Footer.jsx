export default function Footer() {
	return (
		<footer className="bg-card border-t border-border mt-auto py-6">
			<div className="container mx-auto px-4 text-center">
				<p className="text-muted-foreground text-sm"> © 2026 CineXplore</p>
				<p className="text-muted-foreground text-xs mt-2">
					This product uses the TMDB API but is not endorsed or certified by TMDB.{" "}
					<a
						href="https://www.themoviedb.org"
						target="_blank"
						rel="noopener noreferrer"
						className="underline"
					>
						themoviedb.org
					</a>
				</p>
			</div>
		</footer>
	);
}
