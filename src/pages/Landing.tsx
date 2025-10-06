import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="container-padded pt-12 pb-16 text-center space-y-6">
      <h1 className="text-4xl font-bold text-brand">
        Velkommen til DreamLearn
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        DreamLearn er jeres interne læringsværktøj. Her finder I vejledninger
        til Microsoft Dynamics NAV. Enkelt, hurtigt og tilgængeligt for alle
        butikker.
      </p>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/nav"
          className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-6 py-4 hover:bg-brand-dark transition text-lg"
        >
          Alle vejledninger
        </Link>
      </div>
    </div>
  );
}
