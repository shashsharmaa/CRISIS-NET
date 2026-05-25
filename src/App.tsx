import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelection  from "./pages/RoleSelection";
import AdminLogin     from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard  from "./pages/UserDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"            element={<RoleSelection />}  />
        <Route path="/admin-login" element={<AdminLogin onLoginSuccess={() => {}} />}     />
        <Route path="/dashboard"   element={<AdminDashboard />} />
        <Route path="/user"        element={<UserDashboard />}  />
      </Routes>
    </BrowserRouter>
  );
}