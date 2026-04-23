import db from "#db/client";

export async function createPlaylistTrack(playlistID, trackId) {
  const sql = `
    INSERT INTO playlists_tracks
    (playlist_id, track_id)
    VALUES($1, $2) RETURNING *`;

  const {
    rows: [playlist_track],
  } = await db.query(sql, [playlistID, trackId]);

  return playlist_track;
}
