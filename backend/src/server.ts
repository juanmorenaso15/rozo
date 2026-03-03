import express, { Application, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import imagesRouter from "./routes/images";

dotenv.config();

const app: Application = express();

const PORT = Number(process.env.PORT) || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "*";

app.use(
  cors({
    origin: CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "OK" });
});

app.use("/api", imagesRouter);

export { app };

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});