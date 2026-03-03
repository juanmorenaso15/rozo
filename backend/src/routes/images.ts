import { Router, Request, Response } from "express";
import { cloudinary } from "../config/cloudinary";
import { ImageItem } from "../types/images";

const router = Router();

router.get("/images", async (req: Request, res: Response) => {
  const folder = (req.query.folder as string) || undefined;
  const limit = req.query.limit ? Number(req.query.limit) : 20;
  const nextCursor = (req.query.next_cursor as string) || undefined;

  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      prefix: folder,
      max_results: limit,
      next_cursor: nextCursor,
    });

    const images: ImageItem[] = result.resources.map((resource: any) => {
      const titulo = resource.public_id?.split("/").pop() || "";

      const imageItem: ImageItem = {
        id: resource.asset_id || resource.public_id,
        url: resource.secure_url,
        titulo,
        autor: "",
        formato: resource.format,
        fecha_agregado: resource.created_at,
      };

      return imageItem;
    });

    return res.json({
      images,
      nextCursor: result.next_cursor || null,
    });
  } catch (error) {
    console.error("Error al obtener imágenes de Cloudinary:", error);
    return res.status(500).json({
      message: "Error al obtener imágenes desde Cloudinary",
    });
  }
});

export default router;