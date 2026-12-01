import { Link } from "react-router";

const NotFound = () => {
  return (
    <main className="flex min-h-[60vh] animate-fade-up flex-col items-center justify-center px-4 text-center">
      <p className="gold-text font-display text-8xl font-bold">404</p>
      <h1 className="mt-4 text-2xl font-semibold">This scene is missing</h1>
      <p className="mt-2 mb-8 text-muted">The page you want does not exist.</p>
      <Link to="/" className="gold-button">
        Back to home
      </Link>
    </main>
  );
};

export default NotFound;
