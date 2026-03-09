import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  await db.query(`TRUNCATE playlists_tracks, playlists, tracks RESTART IDENTITY CASCADE`);

  // create tracks
  for (let i = 1; i <= 20; i++) {
    await db.query(
      `INSERT INTO tracks(name, duration_ms)
       VALUES ($1,$2)`,
      [`Track ${i}`, 200000 + i]
    );
  }

  // create playlists
  for (let i = 1; i <= 10; i++) {
    await db.query(
      `INSERT INTO playlists(name, description)
       VALUES ($1,$2)`,
      [`Playlist ${i}`, `Description ${i}`]
    );
  }

  // create playlist-track relationships
  for (let i = 1; i <= 15; i++) {
    await db.query(
      `INSERT INTO playlists_tracks(playlist_id, track_id)
       VALUES ($1,$2)`,
      [((i - 1) % 10) + 1, ((i - 1) % 20) + 1]
    );
  }
}
