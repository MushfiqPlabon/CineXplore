import Footer from "../components/Footer";
import HeroBanner from "../components/HeroBanner";
import Navbar from "../components/Navbar";

export default function HomePage({ navigateTo }) {
	return (
		<>
			<Navbar navigateTo={navigateTo} />
			<main className="flex-1">
				<HeroBanner navigateTo={navigateTo} />
			</main>
			<Footer />
		</>
	);
}
