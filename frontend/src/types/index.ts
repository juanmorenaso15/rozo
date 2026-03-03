export type ImageItem = {
  id: string;
  url: string;
  titulo: string;
  autor: string;
  formato: string;
  fecha_agregado: string;
};

export type ApiResponse = {
  images: ImageItem[];
  nextCursor: string | null;
};

