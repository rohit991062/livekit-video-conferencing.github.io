import { useState, useEffect } from "react";
import { auth, googleProvider, isSignInWithEmailLink, signInWithEmailLink } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      let stored = window.localStorage.getItem("emailForSignIn");
      if (!stored) stored = window.prompt("Please provide your email for confirmation");
      signInWithEmailLink(auth, stored, window.location.href)
        .then(() => {
          window.localStorage.removeItem("emailForSignIn");
          navigate("/protected/classroom");
        })
        .catch(err => console.error(err));
    }
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/protected/classroom");
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleGoogle() {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/protected/classroom");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl mb-4">Login</h2>
      <form onSubmit={handleLogin} className="space-y-3">
        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full border p-2"
          required
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full border p-2"
          required
        />
        <button className="w-full bg-blue-600 text-white p-2 rounded">Login</button>
      </form>
      <div className="mt-4 space-y-2">
        <button onClick={handleGoogle} className="w-full bg-red-500 text-white py-2 rounded">
          Continue with Google
        </button>
      </div>
    </div>
  );
}