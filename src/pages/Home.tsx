import { useEffect, useState } from "react";
import { searchAnime } from "../services/api";
import type { Anime } from "../anime";
import { Link } from "react-router-dom";

export default function Home() {
  const [anime, setAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query] = useState("naruto");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await searchAnime(query);
        setAnime(data);
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (anime.length === 0) return <p>No anime found</p>;

  return (
  <div
    style={{
      padding: "40px",
      backgroundColor: "#111827",
      minHeight: "100vh",
      color: "white",
    }}
  >
    <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
      Anime List
    </h1>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "25px",
      }}
    >
      {anime.map((item) => (
        <div
          key={item.mal_id}
          style={{
            backgroundColor: "#1f2937",
            borderRadius: "15px",
            padding: "15px",
            textAlign: "center",
            transition: "0.3s",
          }}
        >
          <h2 style={{ fontSize: "18px", marginBottom: "10px" }}>
            {item.title}
          </h2>

          <img
            src={item.images.jpg.large_image_url}
            width="100%"
            style={{
              borderRadius: "10px",
              marginBottom: "10px",
            }}
          />

          <Link to={`/anime/${item.mal_id}`}>
            <button
              style={{
                backgroundColor: "#5b6575ff",
                border: "none",
                padding: "8px 15px",
                borderRadius: "8px",
                color: "white",
                cursor: "pointer",
              }}
            >
              See Details
            </button>
          </Link>
        </div>
      ))}
    </div>
  </div>
);
}