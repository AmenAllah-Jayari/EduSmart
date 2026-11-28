import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // نثبتوا هل فما جلسة مسجلة
  
  if (!token) {
    // إذا مافماش Token، نرجعوه للـ Login
    return <Navigate to="/login" replace />;
  }
  
  return children; // إذا فما، نعدوه للصفحة اللي حب عليها
};

export default ProtectedRoute;