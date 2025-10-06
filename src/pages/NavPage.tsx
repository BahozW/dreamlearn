import Sidebar from "../components/Sidebar";
import { Outlet, useLocation } from "react-router-dom";
import { getGuidesForCategory } from "../data/guides";
import GuideCard from "../components/GuideCard";
import { useSearch } from "../state/search";

export default function NavPage() {
  const { pathname } = useLocation();
  const { query, setQuery } = useSearch();
  const q = query.trim().toLowerCase();

  const isRoot = pathname === "/nav";

  const allGuides = getGuidesForCategory("nav");
  const filtered = q
    ? allGuides.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q)
      )
    : allGuides;

  const sorted = [...filtered].sort((a, b) =>
    a.title.localeCompare(b.title, "da", { sensitivity: "base" })
  );

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1">
        {isRoot ? (
          <div className="container-padded py-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-xl font-semibold">Alle NAV-vejledninger</h2>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Søg i alle NAV-vejledninger..."
                className="input w-full max-w-md text-black"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {sorted.map((g) => (
                <GuideCard key={g.id} guide={g} />
              ))}
              {sorted.length === 0 && (
                <div className="text-sm text-gray-500">
                  Ingen resultater for “{query}”.
                </div>
              )}
            </div>
          </div>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
}
