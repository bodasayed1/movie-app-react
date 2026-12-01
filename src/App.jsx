import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import MovieDetails from "./pages/MoviesDetails";
import NotFound from "./pages/NotFound";
import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";
import Movies from "./pages/Movies";

function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 transition-colors dark:bg-zinc-900 dark:text-zinc-100">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
