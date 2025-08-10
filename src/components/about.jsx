import heroBg from "../assets/hero-bg.jpg";

export default function About() {
  return (
    <div>
      {/* HERO SECTION */}
      <div
        className="d-flex flex-column justify-content-center align-items-center text-center text-white"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "50vh",
          padding: "0 20px",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: "bold", color: "#FFD700" }}>
          Our Story & Vision
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            maxWidth: "800px",
            color: "#000",
            backgroundColor: "rgba(255,255,255,0.7)",
            padding: "10px 15px",
            borderRadius: "10px",
          }}
        >
          A platform where your words find a home, and your thoughts touch
          hearts.
        </p>
      </div>

      {/* ABOUT CONTENT */}
      <div className="container my-5" style={{ maxWidth: "900px" }}>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
          ShayarTu is a place for poets, writers, and Shayari lovers to share
          their emotions, stories, and creativity. Whether you’re writing
          Shayari, Kavita, Ghazal, or Kahani, your voice matters here.
        </p>

        <h4 className="mt-4" style={{ color: "#FFD700" }}>
          Our Mission
        </h4>
        <ul style={{ fontSize: "1rem", lineHeight: "1.6" }}>
          <li>Encourage creativity and self-expression.</li>
          <li>Build a positive and inspiring community.</li>
          <li>Make sharing Shayari simple and joyful.</li>
        </ul>

        <h4 className="mt-4" style={{ color: "#FFD700" }}>
          Why We Exist
        </h4>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
          In a noisy world, heartfelt words have the power to touch hearts,
          inspire smiles, and change moods. We’re here to keep that magic alive.
        </p>
      </div>
    </div>
  );
}
