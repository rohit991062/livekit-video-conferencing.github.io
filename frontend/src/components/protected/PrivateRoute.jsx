// components/PrivateRoute.js
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // assuming you have an AuthContext

export default function PrivateRoute({ children }) {
  const { currentUser } = useAuth(); // Firebase user object

  return currentUser ? children : <Navigate to="/login" replace />;
}
