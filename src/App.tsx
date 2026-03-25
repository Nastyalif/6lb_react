import AlbumAnnouncement from "./components/AlbumAnnouncement/AlbumAnnouncement";

export default function App() {
  return (
    <main className="page">
      <AlbumAnnouncement
        albumTitle="Neon Nights"
        artistName="Aurora Pulse"
        tracks={[
          { title: "City Lights", duration: "3:12" },
          { title: "Midnight Traffic", duration: "2:58" },
          { title: "Neon Horizon", duration: "4:06" },
          { title: "Afterglow", duration: "3:44" },
        ]}
      />
    </main>
  );
}

