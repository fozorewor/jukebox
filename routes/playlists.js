import express from "express";
import {
  getPlaylists,
  getPlaylistById,
  createPlaylist,
  getPlaylistTracks,
  addTrackToPlaylist
} from "#db/playlists";

import { getTrackById } from "#db/tracks";

const router = express.Router();

router.get("/", async (req,res,next)=>{
  try{
    const playlists = await getPlaylists();
    res.send(playlists);
  }catch(err){ next(err); }
});

router.post("/", async (req,res,next)=>{
  try{

    if(!req.body) return res.status(400).send();

    const {name,description}=req.body;

    if(!name||!description) return res.status(400).send();

    const playlist = await createPlaylist(name,description);

    res.status(201).send(playlist);

  }catch(err){ next(err); }
});

router.get("/:id", async(req,res,next)=>{
  try{

    const id=Number(req.params.id);
    if(isNaN(id)) return res.status(400).send();

    const playlist = await getPlaylistById(id);

    if(!playlist) return res.status(404).send();

    res.send(playlist);

  }catch(err){ next(err); }
});

router.get("/:id/tracks", async(req,res,next)=>{
  try{

    const id=Number(req.params.id);
    if(isNaN(id)) return res.status(400).send();

    const playlist = await getPlaylistById(id);

    if(!playlist) return res.status(404).send();

    const tracks = await getPlaylistTracks(id);

    res.send(tracks);

  }catch(err){ next(err); }
});

router.post("/:id/tracks", async(req,res,next)=>{
  try{

    const playlistId=Number(req.params.id);
    if(isNaN(playlistId)) return res.status(400).send();

    if(!req.body) return res.status(400).send();

    const {trackId}=req.body;

    if(!trackId||isNaN(trackId)) return res.status(400).send();

    const playlist = await getPlaylistById(playlistId);
    if(!playlist) return res.status(404).send();

    const track = await getTrackById(trackId);
    if(!track) return res.status(400).send();

    const playlistTrack = await addTrackToPlaylist(playlistId,trackId);

    res.status(201).send(playlistTrack);

  }catch(err){ next(err); }
});

export default router;