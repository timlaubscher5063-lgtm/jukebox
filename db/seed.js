import db from "#db/client";
import { faker } from "@faker-js/faker";

import { createPlaylist } from "#db/queries/playlists";
import { createTrack } from "#db/queries/tracks";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 1; i <= 20; i++) {
    await createTrack("Track " + i, 1 + Math.floor(Math.random() * 2000));
  }

  for (let i = 1; i <= 10; i++) {
    const playlist = {
      name: "Playlist " + i,
      description: faker.lorem.sentence({ min: 3, max: 5 }),
    };
    await createPlaylist(playlist);
  }

  for (let i = 1; i <= 15; i++) {
    await createPlaylistTrack(1 + Math.floor(i / 2), i);
  }
}
