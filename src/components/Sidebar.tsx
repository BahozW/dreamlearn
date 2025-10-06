import { NavLink, useLocation } from "react-router-dom";
import { categoriesTree, guides } from "../data/guides";
import { useState, useEffect } from "react";
import type { CategoryNode } from "../types";

function linkClasses(active: boolean, level: number) {
  const base =
    "block rounded-md px-3 py-2 break-words whitespace-normal transition";
  const activeCls =
    "text-brand bg-brand/10 border-l-4 border-brand font-semibold";
  const inactive = "text-gray-800 hover:bg-gray-100";

  const sizes = [
    "text-base font-semibold",
    "text-sm font-medium",
    "text-xs font-normal text-gray-600",
  ];

  return `${base} ${sizes[level] || "text-xs"} ${
    active ? activeCls : inactive
  }`;
}

function Node({
  id,
  name,
  children = [],
  isRoot = false,
  level = 0,
}: CategoryNode & { isRoot?: boolean; level?: number }) {
  const location = useLocation();
  const relatedGuides = guides.filter((g) => g.category === id);
  const hasChildren = children.length > 0 || relatedGuides.length > 0;

  const isActiveHere =
    location.pathname === `/nav/category/${id}` ||
    relatedGuides.some((g) => location.pathname === `/nav/guide/${g.id}`);

  const isDescendantActive = children.some(
    (c) =>
      location.pathname.startsWith(`/nav/category/${c.id}`) ||
      guides.some(
        (g) =>
          location.pathname === `/nav/guide/${g.id}` &&
          g.category.startsWith(c.id)
      )
  );

  const shouldBeOpen = isRoot || isActiveHere || isDescendantActive;

  const [open, setOpen] = useState(shouldBeOpen);

  useEffect(() => {
    if (shouldBeOpen) setOpen(true);
  }, [shouldBeOpen]);

  return (
    <div className="mb-1">
      <div className="flex items-center gap-2">
        {hasChildren && (
          <button
            onClick={() => setOpen(!open)}
            className="w-5 text-gray-500 hover:text-brand transition-transform"
          >
            <span
              className={`inline-block transform transition-transform ${
                open ? "rotate-90" : ""
              }`}
            >
              ▸
            </span>
          </button>
        )}
        <NavLink
          to={isRoot ? "/nav" : `/nav/category/${id}`}
          className={({ isActive }) => linkClasses(isActive, level)}
          end={isRoot}
        >
          {name}
        </NavLink>
      </div>

      {open && (
        <div className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-2">
          {children.map((c) => (
            <Node key={c.id} {...c} level={level + 1} />
          ))}
          {relatedGuides.map((g) => (
            <NavLink
              key={g.id}
              to={`/nav/guide/${g.id}`}
              className={({ isActive }) => linkClasses(isActive, level + 1)}
            >
              {g.title}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar() {
  const navRoot = categoriesTree.find((c) => c.id === "nav");
  if (!navRoot) return null;

  return (
    <aside className="w-64 hidden md:block border-r border-gray-200 bg-white">
      <div className="p-4">
        <nav className="space-y-1">
          <Node {...navRoot} isRoot level={0} />
        </nav>
      </div>
    </aside>
  );
}
