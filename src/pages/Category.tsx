import { useParams } from "react-router-dom";
import { findNode, getGuidesForCategory } from "../data/guides";
import GuideCard from "../components/GuideCard";
import { useSearch } from "../state/search";

export default function CategoryPage() {
  const { id = "" } = useParams();
  const node = findNode(id);
  const { query, setQuery } = useSearch();
  const q = query.trim().toLowerCase();

  if (!node) {
    return <div className="container-padded py-6">Kategori ikke fundet.</div>;
  }

  const list = getGuidesForCategory(id);
  const filtered = q
    ? list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q)
      )
    : list;

  const sorted = [...filtered].sort((a, b) =>
    a.title.localeCompare(b.title, "da", { sensitivity: "base" })
  );

  return (
    <div className="container-padded py-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">{node.name}</h2>
          {node.description && (
            <p className="text-sm text-gray-600 mt-1">{node.description}</p>
          )}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Søg i ${node.name}...`}
          className="input w-full max-w-md text-black"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {sorted.map((g) => (
          <GuideCard key={g.id} guide={g} />
        ))}
        {sorted.length === 0 && (
          <div className="text-sm text-gray-500">
            Ingen resultater i {node.name} for “{query}”.
          </div>
        )}
      </div>
    </div>
  );
}
