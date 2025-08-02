"use client";

import { Player } from "@lottiefiles/react-lottie-player";
import Link from 'next/link';


export default function Lottie404() {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <Player
        autoplay
        loop
        src="/notfound.json"
        style={{ height: "300px", width: "300px", margin: "0 auto" }}
      />
      <h1 style={{ fontSize: "2rem", marginTop: "1rem" }}>
        404 - Page Not Found
      </h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link href="/" passHref>
        <button
          style={{
            marginTop: "1.5rem",
            padding: "0.6rem 1.2rem",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "1rem",
            cursor: "pointer",
            transition: "background-color 0.2s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#1e40af")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
        >
          Go Home
        </button>
      </Link>
    </div>
  );
}
