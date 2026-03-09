import express from "express";
import tracksRouter from "./routes/tracks.js";
import playlistsRouter from "./routes/playlists.js";

const app = express();

app.get("/", (req, res) => {
  res.send("Jukebox API is Ready");
});

app.use(express.json());
app.use("/tracks", tracksRouter);
app.use("/playlists", playlistsRouter);

app.use((err, req, res, next) => {
  console.error(err);

  if (err.code === "23505") {
    return res.status(400).send({ error: "Duplicate entry" });
  }

  res.status(500).send({ error: "Server error" });
});

export default app;
