import express from "express";
import { getTracks, getTrackById } from "#db/tracks";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const tracks = await getTracks();
    res.send(tracks);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {

    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).send({ error: "Invalid id" });

    const track = await getTrackById(id);

    if (!track) return res.status(404).send({ error: "Track not found" });

    res.send(track);

  } catch (err) {
    next(err);
  }
});

export default router;