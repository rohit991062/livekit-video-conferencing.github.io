import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white px-6">
      <h1 className="text-4xl font-bold mb-4">Welcome to LearnSphere</h1>
      <p className="text-lg mb-8 text-center max-w-md">
        Empower your learning journey with live classrooms, interactive lectures, and a community built for growth.
      </p>

      <div className="flex space-x-4">
        <Link
          to="/login"
          className="bg-white text-indigo-700 font-semibold px-6 py-2 rounded shadow hover:bg-indigo-100 transition"
        >
          Log In
        </Link>
        <Link
          to="/signup"
          className="bg-white text-purple-700 font-semibold px-6 py-2 rounded shadow hover:bg-purple-100 transition"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}