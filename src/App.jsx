import { useState } from "react";
import BrowsePage from "./pages/BrowsePage";
import HomePage from "./pages/HomePage";

const ROUTES = {
	home: HomePage,
	movies: (props) => <BrowsePage {...props} mediaType="movie" />,
	tv: (props) => <BrowsePage {...props} mediaType="tv" />,
};

function App() {
	const [currentPage, setCurrentPage] = useState("home");
	const navigateTo = (page) => {
		setCurrentPage(ROUTES[page] ? page : "home");
	};

	const Page = ROUTES[currentPage] || ROUTES.home;
	return <Page navigateTo={navigateTo} />;
}

export default App;
