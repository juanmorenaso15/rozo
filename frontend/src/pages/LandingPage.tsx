import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  const handleEnterClick = () => {
    navigate("/biblioteca");
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4">
      <div className="max-w-3xl w-full flex flex-col items-center text-center space-y-10">
        <div className="space-y-3">
          <p className="tracking-[0.3em] text-xs uppercase text-slate-400">
            Bienvenido
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Biblioteca Digital
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-xl mx-auto">
            Tu biblioteca visual en la nube, impulsada por{" "}
            <span className="font-semibold text-sky-400">Cloudinary</span>.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg md:text-xl font-semibold text-slate-100">
            Explora y busca entre tus libros de Cloudinary
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-lg mx-auto">
            Organiza, explora y descubre tus recursos visuales como si fueran
            libros de una biblioteca digital moderna.
          </p>
        </div>

        <div>
          <button
            onClick={handleEnterClick}
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm md:text-base shadow-lg shadow-sky-500/30 transition-colors"
          >
            Ingresar a la biblioteca
          </button>
        </div>

        <p className="text-[11px] md:text-xs text-slate-500">
          Gestiona tus recursos de Cloudinary como si fueran una colección de
          libros digitales.
        </p>
      </div>
    </main>
  );
}

export default LandingPage;

