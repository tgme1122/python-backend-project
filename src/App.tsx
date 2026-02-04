import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import RequireAuth from "./auth/RequireAuth";
import RequireAdmin from "./auth/RequireAdmin";
import AppLayout from "./components/layout/AppLayout";

function AdminStub() {
  return (
    <div>
      <h1>Admin Panel</h1>
      <p>Keyingi qismda CRUDlar qo‘shamiz</p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <AppLayout>
            <Home />
          </AppLayout>
        }
      />

      <Route
        path="/login"
        element={
          <AppLayout>
            <Login />
          </AppLayout>
        }
      />

      <Route element={<RequireAuth />}>
        <Route
          path="/profile"
          element={
            <AppLayout>
              <div>Profile</div>
            </AppLayout>
          }
        />
      </Route>

      <Route element={<RequireAdmin />}>
        <Route
          path="/admin"
          element={
            <AppLayout>
              <AdminStub />
            </AppLayout>
          }
        />
      </Route>

      <Route
        path="*"
        element={
          <AppLayout>
            <div>Not Found</div>
          </AppLayout>
        }
      />
    </Routes>
  );
}
