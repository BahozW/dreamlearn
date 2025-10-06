import { useParams } from "react-router-dom";
import { guides } from "../data/guides";

export default function GuideDetail() {
  const { id } = useParams();
  const guide = guides.find((g) => g.id === id);
  if (!guide) {
    return (
      <div className="container-padded py-6">Vejledninger ikke fundet.</div>
    );
  }

  return (
    <div className="container-padded py-6 space-y-8">
      {}
      <header className="text-center space-y-3">
        <h1 className="text-2xl font-bold">{guide.title}</h1>
        {guide.summary && <p className="text-gray-700">{guide.summary}</p>}
      </header>

      {}
      {guide.steps?.length > 0 && (
        <section className="card">
          <h2 className="font-semibold mb-2">Trin</h2>
          <ol className="list-decimal ml-5 space-y-1">
            {guide.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </section>
      )}

      {}
      <section>
        {guide.videoUrl ? (
          <video controls className="w-full rounded-xl" preload="metadata">
            <source src={guide.videoUrl} type="video/mp4" />
            Din browser understøtter ikke video tag.
          </video>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 aspect-video grid place-items-center text-gray-500">
            Video kommer snart
          </div>
        )}
      </section>

      {}
      {guide.images && guide.images.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-semibold">Billeder</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {guide.images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Guide billede"
                className="rounded-xl border"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
