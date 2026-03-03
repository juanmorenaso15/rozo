import { useEffect, useMemo, useState } from "react";
import { fetchImages } from "../services/api";
import type { ImageItem } from "../types";

const SIMULATED_TOTAL_BOOKS = 20;

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });
}

function BibliotecaPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState<string>("");

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => {
      window.clearTimeout(id);
    };
  }, [searchTerm]);

  useEffect(() => {
    void loadImages();
  }, []);

  async function loadImages(cursor: string | null = null) {
    try {
      setLoading(true);
      setError(null);

      const response = await fetchImages({
        nextCursor: cursor,
      });

      setImages((prev) =>
        cursor ? [...prev, ...response.images] : response.images
      );
      setNextCursor(response.nextCursor);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error desconocido al cargar libros";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  const filteredImages = useMemo(() => {
    if (!debouncedSearchTerm.trim()) {
      return images;
    }

    const term = debouncedSearchTerm.toLowerCase();

    return images.filter((image) => {
      const title = image.titulo.toLowerCase();
      const author = image.autor.toLowerCase();
      return title.includes(term) || author.includes(term);
    });
  }, [images, debouncedSearchTerm]);

  const showingCount = filteredImages.length;

  const handleLoadMore = () => {
    if (!nextCursor) return;
    void loadImages(nextCursor);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Tus libros
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Explora tu biblioteca visual sincronizada con Cloudinary.
            </p>
          </div>

          <div className="w-full md:w-80">
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Buscar por título o autor
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Escribe para filtrar..."
                className="w-full rounded-full bg-slate-900 border border-slate-700 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              />
            </div>
          </div>
        </header>

        <section className="flex items-center justify-between text-xs md:text-sm text-slate-400">
          <p>
            Mostrando{" "}
            <span className="font-semibold text-slate-100">
              {showingCount}
            </span>{" "}
            de{" "}
            <span className="font-semibold text-slate-100">
              {SIMULATED_TOTAL_BOOKS}
            </span>{" "}
            libros
          </p>
          {loading && (
            <span className="text-sky-400">
              Cargando libros desde Cloudinary...
            </span>
          )}
        </section>

        {error && (
          <div className="rounded-md border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {!loading && !error && filteredImages.length === 0 && (
          <div className="mt-8 text-center text-sm text-slate-400">
            No se encontraron libros para la búsqueda actual.
          </div>
        )}

        <section className="mt-4">
          {loading && images.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-slate-800 bg-slate-900/40 p-3 animate-pulse space-y-3"
                >
                  <div className="h-40 w-full rounded-lg bg-slate-800" />
                  <div className="h-4 w-3/4 rounded bg-slate-800" />
                  <div className="h-3 w-1/2 rounded bg-slate-800" />
                  <div className="h-3 w-2/3 rounded bg-slate-800" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image) => (
                <article
                  key={image.id}
                  className="group rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-sm hover:border-sky-500/60 hover:shadow-sky-500/20 transition-colors"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-slate-900">
                    <img
                      src={image.url}
                      alt={image.titulo}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 space-y-1.5">
                    <h2 className="text-sm font-semibold text-slate-100 line-clamp-2">
                      {image.titulo || "Título desconocido"}
                    </h2>
                    <p className="text-xs text-slate-400">
                      {image.autor || "Autor desconocido"}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {image.fecha_agregado
                        ? `Añadido el ${formatDate(image.fecha_agregado)}`
                        : ""}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Formato: <span className="uppercase">{image.formato}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {nextCursor && !loading && (
          <div className="flex justify-center pt-4">
            <button
              type="button"
              onClick={handleLoadMore}
              className="inline-flex items-center justify-center rounded-full bg-slate-100 px-6 py-2 text-sm font-semibold text-slate-950 hover:bg-slate-200 transition-colors"
            >
              Cargar más
            </button>
          </div>
        )}

        {loading && images.length > 0 && (
          <div className="flex justify-center pt-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="h-3 w-3 rounded-full border-2 border-sky-400 border-t-transparent animate-spin" />
              <span>Cargando más libros...</span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default BibliotecaPage;

