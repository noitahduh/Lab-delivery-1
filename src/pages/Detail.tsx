import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAnimeById } from "../services/api";
import type { AnimeDetail } from "../anime";

export default function Detail() {
  const { id } = useParams();
  const [anime, setAnime] = useState<AnimeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!id) return;
        const data = await getAnimeById(id);
        setAnime(data);
      } catch (err) {
        setError("Anime not found");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!anime) return <p>No data</p>;

return (
  <div
    style={{
      backgroundColor: "#111827",
      minHeight: "100vh",
      color: "white",
      padding: "40px",
    }}
  >
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        backgroundColor: "#1f2937",
        padding: "30px",
        borderRadius: "15px",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>{anime.title}</h1>

      <img
        src={anime.images.jpg.large_image_url}
        width="300"
        style={{
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      />

      <h3>Titles</h3>
      <ul>
        {anime.titles.map((t, index) => (
          <li key={index}>
            {t.type}: {t.title}
          </li>
        ))}
      </ul>

      <p style={{ marginTop: "20px" }}>{anime.synopsis}</p>

      <p>Started: {anime.aired.from}</p>
      <p>Ended: {anime.aired.to}</p>

      <Link to="/" style={{ display: "inline-block", marginTop: "20px" }}>
        <button
          style={{
            backgroundColor: "#ef4444",
            border: "none",
            padding: "8px 15px",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer",
          }}
        >
          Back
        </button>
      </Link>
    </div>
  </div>
);
}
