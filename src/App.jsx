import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import MoviesPage from "./pages/MoviesPage";

function hashRoute() {
  return typeof window !== "undefined"
    ? window.location.hash.slice(1).split("?")[0].replace(/^\/+/, "") || "home"
    : "home";
}

function App() {
  const [currentPage, setCurrentPage] = useState(() => hashRoute());

  const navigateTo = (page) => {
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      window.location.hash = `/${page}`;
    }
  };

  useEffect(() => {
    const onHashChange = () => setCurrentPage(hashRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <>
      {currentPage === "home" ? (
        <HomePage navigateTo={navigateTo} />
      ) : (
        <MoviesPage navigateTo={navigateTo} />
      )}
    </>
  );
}

export default App;
