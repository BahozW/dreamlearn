import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-brand text-white shadow">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center">
        {}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src={`${import.meta.env.BASE_URL}logo.svg`}
            alt="Drømmeland"
            className="h-7 w-auto"
          />
        </Link>

        {}
        <div className="flex-1" />

        {}
        <nav className="flex items-center gap-4"></nav>
      </div>
    </header>
  );
}
