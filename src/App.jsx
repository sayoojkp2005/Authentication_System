import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import { useAuth } from "./contexts/useAuth";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";

import ProtectedRoute from "./components/ProtectedRoute";

function Home() {

  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  return (
    <Navigate to={user ? "/dashboard" : "/login"} />
  );
}

function App() {

  return (

    <AuthProvider>

      <BrowserRouter>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}>

            <Route
              path="/dashboard"
              element={<DashboardPage />}
            />

          </Route>

        </Routes>

      </BrowserRouter>

    </AuthProvider>

  );
}

export default App;