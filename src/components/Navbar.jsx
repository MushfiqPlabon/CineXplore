import { useState } from "react";
import Button from "./ui/Button";

function NavLink({ label, onClick }) {
	return (
		<Button variant="secondary" className="text-sm" onClick={onClick}>
			{label}
		</Button>
	);
}

export default function Navbar({ navigateTo }) {
	const [menuOpen, setMenuOpen] = useState(false);

	const go = (page) => {
		setMenuOpen(false);
		navigateTo(page);
	};

	return (
		<nav className="bg-card border-b border-border sticky top-0 z-10">
			<div className="container mx-auto px-4 h-16 flex items-center justify-between">
				<button
					type="button"
					className="text-xl font-semibold text-foreground cursor-pointer"
					onClick={() => navigateTo("home")}
					aria-label="Go home"
				>
					CineXplore
				</button>
				<div className="hidden md:flex items-center space-x-6">
					<NavLink label="Movies" onClick={() => navigateTo("movies")} />
					<NavLink label="TV Shows" onClick={() => navigateTo("tv")} />
				</div>
				<button
					type="button"
					className="md:hidden p-2 rounded-lg text-foreground hover:bg-secondary transition-colors"
					onClick={() => setMenuOpen(!menuOpen)}
					aria-label="Toggle menu"
				>
					{menuOpen ? (
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							aria-label="Close menu"
						>
							<title>Close menu</title>
							<line x1="18" y1="6" x2="6" y2="18" />
							<line x1="6" y1="6" x2="18" y2="18" />
						</svg>
					) : (
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							aria-label="Open menu"
						>
							<title>Open menu</title>
							<line x1="3" y1="12" x2="21" y2="12" />
							<line x1="3" y1="6" x2="21" y2="6" />
							<line x1="3" y1="18" x2="21" y2="18" />
						</svg>
					)}
				</button>
				{menuOpen && (
					<div className="absolute top-16 left-0 right-0 bg-card border-b border-border md:hidden">
						<NavLink label="Movies" onClick={() => go("movies")} />
						<NavLink label="TV Shows" onClick={() => go("tv")} />
					</div>
				)}
			</div>
		</nav>
	);
}
