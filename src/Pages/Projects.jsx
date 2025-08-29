// src/pages/Projects.jsx
import { signIn } from "firebase/auth";
import { auth } from "../firebase";

export default function Projects() {
  const handleSignIn = async () => {
    await signIn(auth);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">My Projects</h1>
      <p>All your work goes here...</p>
      <button
        onClick={handleSignIn}
        className="mt-4 bg-red-500 text-white px-4 py-2"
      >
        Sign In
      </button>
    </div>
  );
}
