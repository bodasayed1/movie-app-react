import { Route, Routes } from "react-router";
import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Discover from "./pages/Discover";
import Movies from "./pages/Movies";
import TvShows from "./pages/TvShows";
import Browse from "./pages/Browse";
import Details from "./pages/Details";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <div className="flex min-h-screen flex-col bg-page text-ink transition-all duration-300">
      <ScrollToTop />
      <Header />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/tv" element={<TvShows />} />
          <Route path="/browse/:type/:category" element={<Browse />} />
          <Route path="/movies/:id" element={<Details type="movie" />} />
          <Route path="/tv/:id" element={<Details type="tv" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;
