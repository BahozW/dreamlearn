import { Link } from "react-router-dom";
import type { Guide } from "../types";

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link
      to={`/nav/guide/${guide.id}`}
      className="card block cursor-pointer bg-white hover:bg-brand/5 hover:shadow-md hover:border-brand"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">{guide.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{guide.summary}</p>
        </div>
        <div className="text-xs text-gray-500">
          {guide.updatedAt
            ? new Date(guide.updatedAt).toLocaleDateString("da-DK")
            : null}
        </div>
      </div>
    </Link>
  );
}
