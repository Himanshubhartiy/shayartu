import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProfile() {
      if (!currentUser) return;

      // Fetch user profile
      const docRef = doc(db, "users", currentUser.uid);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        setProfile(snapshot.data());
      } else {
        // If profile doesn't exist, set basic data locally
        setProfile({
          name: currentUser.displayName || "",
          email: currentUser.email,
        });
      }
    }

    fetchProfile();
  }, [currentUser]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const saveProfile = async () => {
    if (!currentUser) return;
    const docRef = doc(db, "users", currentUser.uid);

    // Create or update user profile
    await setDoc(
      docRef,
      {
        name: profile?.name || currentUser.displayName || "",
        email: currentUser.email,
      },
      { merge: true }
    );

    alert("Profile updated successfully!");
  };

  if (!currentUser) return <div className="container mt-5">Please login.</div>;

  return (
    <div className="container mt-5" style={{ maxWidth: 600 }}>
      <div className="card mb-4">
        <div className="card-body">
          <h4>Profile</h4>
          <p>
            <strong>Name:</strong> {profile?.name || currentUser.displayName}
          </p>
          <p>
            <strong>Email:</strong> {currentUser.email}
          </p>

          <div className="d-flex gap-2">
            <button className="btn btn-success" onClick={saveProfile}>
              Save
            </button>
            <button className="btn btn-outline-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
