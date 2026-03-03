import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./Pages/HomePage";
import BlogIndexPage from ".//Pages/BlogIndexPage";
import BlogPostPage from "./Pages/BlogPostPage";
import LoginPage from "./Pages/LoginPage";
import AdminPage from "./Pages/AdminPage";

// Bonus:
import { AnimatePresence } from "framer-motion";
import PageWrapper from "./components/PageWrapper";

export default function App() {
  const location = useLocation();

  return (
    <div>
      <Navbar />

      <main style={{ padding: 12 }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <HomePage />
                </PageWrapper>
              }
            />

            <Route
              path="/blog"
              element={
                <PageWrapper>
                  <BlogIndexPage />
                </PageWrapper>
              }
            />
            <Route
              path="/blog/:slug"
              element={
                <PageWrapper>
                  <BlogPostPage />
                </PageWrapper>
              }
            />

            <Route
              path="/login"
              element={
                <PageWrapper>
                  <LoginPage />
                </PageWrapper>
              }
            />

            {/* Protected group */}
            <Route element={<ProtectedRoute />}>
              <Route
                path="/admin"
                element={
                  <PageWrapper>
                    <AdminPage />
                  </PageWrapper>
                }
              />
            </Route>

            <Route
              path="*"
              element={
                <PageWrapper>
                  <h1>404</h1>
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}