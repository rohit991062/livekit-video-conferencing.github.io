import { useState } from "react";
import { auth, googleProvider, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  sendSignInLinkToEmail
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function createUserProfileAndWallet(user, name, mail) {
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
      profile: {
        uid: user.uid,
        username: name,
        email: mail,
        createdAt: serverTimestamp()
      },
      wallet: {
        virtualBalance: 0,
        realBalance: 0,
        transactions: []
      }
    });
  }

  async function handleEmailSignup(e) {
    e.preventDefault();

    if (!username.trim()) {
      alert("Please enter a valid username.");
      return;
    }

    try {
      const uc = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(uc.user, { displayName: username.trim() });
      await createUserProfileAndWallet(uc.user, username.trim(), email);
      await uc.user.getIdToken(true);
      navigate("/protected/classroom");
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleGoogle() {
    try {
      const result = await signInWithPopup(auth, googleProvider);

      let name = result.user.displayName;
      if (!name) {
        const fallbackName = prompt("Enter a username to display:");
        if (fallbackName) {
          name = fallbackName;
          await updateProfile(result.user, { displayName: fallbackName });
          await result.user.getIdToken(true);
        }
      }

      await createUserProfileAndWallet(result.user, name, result.user.email);
      navigate("/protected/classroom");
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleMagicLink() {
    const actionCodeSettings = {
      url: `${window.location.origin}/login`,
      handleCodeInApp: true
    };
    try {
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      localStorage.setItem("emailForSignIn", email);
      alert("Magic link sent. Check inbox.");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl mb-4">Sign Up</h2>
      <form onSubmit={handleEmailSignup} className="space-y-3">
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border p-2"
          required
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2"
          required
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2"
          required
        />
        <button className="w-full bg-blue-600 text-white p-2 rounded">
          Sign up
        </button>
      </form>
      <div className="mt-4 space-y-2">
        <button
          onClick={handleGoogle}
          className="w-full bg-red-500 text-white py-2 rounded"
        >
          Continue with Google
        </button>
        <button
          onClick={handleMagicLink}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Sign up with Magic Link
        </button>
      </div>
    </div>
  );
}