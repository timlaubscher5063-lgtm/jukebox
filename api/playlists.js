import express from "express";
const router = express.Router();
export default router;

import {
  getPlaylists,
  createPlaylist,
  getPlaylistByID,
} from "#db/queries/playlists";

import { getTracksByPlaylistId } from "#db/queries/tracks";

import { createPlaylistTrack } from "#db/queries/playlists_tracks";

router.get("/", async (req, res) => {
  const playlists = await getPlaylists();
  res.send(playlists);
});

router.post("/", async (req, res) => {
  if (!req.body) return res.status(400).send("Request must have body");

  const { name, description } = req.body;
  if (!name || !description)
    return res.status(400).send("Request must have name and description");

  const playlist = await createPlaylist(name, description);
  res.status(201).send(playlist);
});

router.param("id", async (req, res, next, id) => {
  const playlist = await getPlaylistByID(id);
  if (!playlist) return res.status(404).send("Playlist with that id not found");

  req.playlist = playlist;
  next();
});

router.get("/:id", (req, res) => {
  res.send(req.playlist);
});

router.get("/:id/tracks", async (req, res) => {
  const tracks = await getTracksByPlaylistId(req.playlist.id);
  res.send(tracks);
});

router.post("/:id/tracks", async (req, res) => {
  if (!req.body) return res.status(400).send("Request must have body");

  const { trackId } = req.body;
  if (!trackId) return res.status(400).send("Request needs a trackId");

  const trackInPlaylist = await createPlaylistTrack(req.playlist.id, trackId);
  res.status(201).send(trackInPlaylist);
});
