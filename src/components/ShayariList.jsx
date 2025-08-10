import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  where,
} from "firebase/firestore";

export default function ShayariList() {
  const [shayaris, setShayaris] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let q;
    if (category === "All") {
      q = query(collection(db, "shayari"), orderBy("createdAt", "desc"));
    } else {
      q = query(
        collection(db, "shayari"),
        where("category", "==", category),
        orderBy("createdAt", "desc")
      );
    }
    const unsub = onSnapshot(
      q,
      (snap) => {
        setShayaris(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (err) => console.error(err)
    );

    return () => unsub();
  }, [category]);

  const categories = [
    "All",
    "Romantic",
    "Sad",
    "Motivation",
    "Funny",
    "Friendship",
  ];

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">Shayari Wall</h3>

      {/* CATEGORY CARDS */}
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
        {categories.map((cat) => (
          <div
            key={cat}
            className={`card shadow-sm text-center p-2 ${
              category === cat ? "bg-warning text-dark fw-bold" : "bg-light"
            }`}
            style={{
              cursor: "pointer",
              minWidth: "120px",
              borderRadius: "12px",
              transition: "0.3s ease",
            }}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* SHAYARI LIST */}
      <div className="row">
        {shayaris.length > 0 ? (
          shayaris.map((s) => (
            <div className="col-md-6 mb-3" key={s.id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column">
                  <p className="mb-3">“{s.text}”</p>
                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <small className="text-muted">#{s.category}</small>
                    <small className="text-muted">
                      @{s.instagram || "Anonymous"}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-muted">
            No shayari found in this category.
          </p>
        )}
      </div>
    </div>
  );
}
