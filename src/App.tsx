import { Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import AuthPage from "./pages/authpage/AuthPage";
import VerifyEmail from "./pages/authpage/VerifyEmail";
import Inventory from "./pages/inventory/Inventory";
import Category from "./pages/category/Category";
import Roles from "./pages/roles/Roles";
import Permissions from "./pages/permissions/Permissions";
import Appointments from "./pages/appointments/Appointments";
import Layout from "./components/Layout";
import ProtectedRoute from "./middlewares/ProtectedRoute";
import Unauthorized from "./pages/Unauthorized";
import { ThemeProvider } from "./components/theme-provider";
import { TooltipProvider } from "./components/ui/tooltip";
import Users from "./pages/users/Users";
import Dashboard from "./pages/dashboard/Dashboard";
import Profile from "./pages/profile/Profile";
import EditRole from "./pages/roles/components/EditRole"; 
import EditCategory from "./pages/category/components/EditCategory";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="lumine-theme">
      <TooltipProvider>
        <Toaster position="top-center" />
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<AuthPage type="login" />} />
          <Route path="/signup" element={<AuthPage type="register" />} />
          <Route path="/verify/:token" element={<VerifyEmail />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/inventory" element={<Inventory/>}/>
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/categories" element={<Category />} />
              <Route path="/categories/:id" element={<EditCategory />} />
              <Route path="/users" element={<Users />} />
              <Route path="/profile" element={<Profile/>}/>

              {/* Admin Only Routes */}
              <Route element={<ProtectedRoute allowedRoles={["admin", "owner"]} />}>
                <Route path="/roles" element={<Roles />} />
                <Route path="/roles/:id" element={<EditRole />} />
                <Route path="/permissions" element={<Permissions />} />
              </Route>
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;

