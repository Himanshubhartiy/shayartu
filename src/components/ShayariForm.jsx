import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";
import bg from "../assets/hero-bg.jpg";
import about from "../assets/about.jpg";

export default function ShayariForm() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Romantic");
  const [instagram, setInstagram] = useState("");
  const { currentUser } = useAuth();
  const [popup, setPopup] = useState({ show: false, message: "", type: "" });

  const showPopup = (message, type) => {
    setPopup({ show: true, message, type });
    setTimeout(() => {
      setPopup({ show: false, message: "", type: "" });
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      showPopup("Please login or sign up to post your Shayari.", "error");
      return;
    }
    if (text.trim() === "") {
      showPopup("Please write something before posting.", "error");
      return;
    }

    try {
      await addDoc(collection(db, "shayari"), {
        uid: currentUser.uid,
        name: currentUser.displayName || "Anonymous",
        instagram,
        text,
        category,
        likes: 0,
        createdAt: serverTimestamp(),
      });

      setText("");
      setInstagram("");
      showPopup("Shayari posted successfully!", "success");
    } catch (error) {
      console.error(error);
      showPopup("Failed to post. Please try again.", "error");
    }
  };

  return (
    <div>
      {/* HERO SECTION */}
      <div
        className="hero d-flex flex-column justify-content-center align-items-center text-center text-white px-3"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
        }}
      >
        <h1
          className="fw-bold"
          style={{
            fontSize: "clamp(2rem, 6vw, 5rem)",
            color: "#ffe600ff",
            lineHeight: "1.2",
          }}
        >
          Jahaan Alfaaz Paate Hain Apna Mukaam
        </h1>
        <p
          className="mt-3"
          style={{
            fontSize: "clamp(1rem, 3vw, 1.4rem)",
            maxWidth: "800px",
            color: "#000000ff",
          }}
        >
          Apni Shayari, Kavita, Ghazal, Kahani aur dil ki baatein duniya tak
          pahunchao.
        </p>
        <a
          href="#post__section"
          className="btn btn-lg mt-3"
          style={{
            backgroundColor: "#FFD700",
            color: "#000",
            fontWeight: "bold",
            borderRadius: "30px",
            padding: "10px 30px",
          }}
        >
          Explore
        </a>
      </div>

      {/* ABOUT SECTION */}
      <div className="row align-items-center my-5 px-3 gy-4">
        <div className="col-12 col-md-6">
          <img
            src={about}
            alt="About Shayartu"
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-12 col-md-6">
          <p style={{ fontSize: "1.2rem" }}>
            <strong>Shayartu</strong> sirf ek website nahi, ek manch hai jahan
            har insan apne dil ki gehraiyon ko alfazon mein badal sakta hai.
            Yahan aap apni Shayari, Kavita, Ghazal, Kahani ya dil ki koi bhi
            baat likh sakte ho aur share kar sakte ho. Sabse behtareen rachnaon
            ko hum apne <strong>"Shayartu Instagram Page"</strong> par feature
            karte hain.
          </p>
        </div>
      </div>

      {/* FORM SECTION */}
      <div
        id="post__section"
        className="card p-4 shadow-lg border-0 mx-auto"
        style={{ maxWidth: "700px" }}
      >
        <h4
          className="mb-4 text-center"
          style={{ color: "#FFD700", fontWeight: "bold" }}
        >
          Let Your Words Touch Hearts ❤️
        </h4>
        <form onSubmit={handleSubmit}>
          {/* Category */}
          <div className="mb-3">
            <label className="form-label fw-bold">Select Category</label>
            <div className="d-flex gap-2 flex-wrap">
              {["Romantic", "Sad", "Motivation", "Funny", "Friendship"].map(
                (cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`btn ${
                      category === cat
                        ? "btn-warning text-dark fw-bold"
                        : "btn-outline-warning"
                    }`}
                    style={{ borderRadius: "20px", padding: "5px 15px" }}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Instagram */}
          <div className="mb-3">
            <label className="form-label fw-bold">
              Instagram ID (optional)
            </label>
            <input
              className="form-control"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              placeholder="@yourhandle"
            />
          </div>

          {/* Shayari */}
          <div className="mb-3">
            <label className="form-label fw-bold">Write Your Shayari</label>
            <textarea
              className="form-control"
              rows="4"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Dil ki baat yahan likhiye..."
              style={{ resize: "none" }}
            ></textarea>
          </div>

          {/* Button */}
          <div className="text-center">
            <button
              className="btn btn-warning fw-bold w-100 w-md-auto"
              type="submit"
              style={{ padding: "10px 30px", borderRadius: "30px" }}
            >
              Post Shayari
            </button>
          </div>
        </form>
      </div>

      {/* Popup */}
      {popup.show && (
        <div
          className={`position-fixed bottom-0 end-0 m-3 p-3 text-white rounded shadow-lg fade-in-out ${
            popup.type === "success" ? "bg-success" : "bg-danger"
          }`}
          style={{
            zIndex: 1050,
            minWidth: "250px",
            transition: "opacity 0.5s ease-in-out",
          }}
        >
          {popup.message}
        </div>
      )}
    </div>
  );
}
