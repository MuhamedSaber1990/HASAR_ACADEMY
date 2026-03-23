import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import LoginPage from "@/pages/auth/Login";
import RegisterPage from "@/pages/auth/Register";
import DashboardPage from "@/pages/dashboard/Dashboard";
import MyCoursesPage from "@/pages/dashboard/MyCourses";
import ProfilePage from "@/pages/dashboard/Profile";
import UserPortfoliosPage from "@/pages/dashboard/UserPortfolios";
import CreatePortfolioPage from "@/pages/dashboard/CreatePortfolio";
import EditPortfolioPage from "@/pages/dashboard/EditPortfolio";
import CoursesPage from "@/pages/courses/Courses";
import CourseDetailPage from "@/pages/courses/CourseDetail";
import LessonPlayerPage from "@/pages/courses/LessonPlayer";
import PortfoliosPage from "@/pages/portfolios/Portfolios";
import PortfolioDetailPage from "@/pages/portfolios/PortfolioDetail";

const queryClient = new QueryClient();

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:id" element={<CourseDetailPage />} />
      <Route path="/portfolios" element={<PortfoliosPage />} />
      <Route path="/portfolios/:id" element={<PortfolioDetailPage />} />

      {/* Protected Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/my-courses" element={
        <ProtectedRoute>
          <MyCoursesPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/profile" element={
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/portfolios" element={
        <ProtectedRoute>
          <UserPortfoliosPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/portfolios/new" element={
        <ProtectedRoute>
          <CreatePortfolioPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/portfolios/:id/edit" element={
        <ProtectedRoute>
          <EditPortfolioPage />
        </ProtectedRoute>
      } />
      <Route path="/courses/:id/learn" element={
        <ProtectedRoute>
          <LessonPlayerPage />
        </ProtectedRoute>
      } />

      {/* Catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
