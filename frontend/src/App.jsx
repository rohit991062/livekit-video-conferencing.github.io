import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from 'sonner';

import PrivateRoute from "./components/protected/PrivateRoute";

import LandingPage from "./pages/public/LandingPage";
import Login from "./routes/Login";
import SignUp from "./routes/SignUp";

import Classroom from "./pages/protected/ClassRoom";
import LiveClassRoom from "./pages/protected/LiveClassRoom";
import WhiteboardOverlay from "./components/livekit/WhiteboardOverlay";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected Routes */}
        <Route
          path="/protected/classroom"
          element={
            <PrivateRoute>
              <Classroom />
            </PrivateRoute>
          }
        />
        <Route
          path="/protected/live/:roomName"
          element={
            <PrivateRoute>
              <Toaster richColors position="top-right" />
              <LiveClassRoom />
            </PrivateRoute>
          }
        />
        <Route
          path="/protected/livekit/whiteboardOverlay"
          element={
            <PrivateRoute>
              <WhiteboardOverlay />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}