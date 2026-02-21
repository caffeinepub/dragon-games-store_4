import { useState } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useGetCallerUserProfile } from "./hooks/useQueries";
import ProfileSetupModal from "./components/ProfileSetupModal";
import HomePage from "./pages/HomePage";
import AdminPanel from "./pages/AdminPanel";

type View = "home" | "admin";

export default function App() {
  const { identity } = useInternetIdentity();
  const {
    data: userProfile,
    isLoading: profileLoading,
    isFetched,
  } = useGetCallerUserProfile();

  const [currentView, setCurrentView] = useState<View>("home");

  const isAuthenticated = !!identity;
  const showProfileSetup =
    isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      {/* Profile setup modal */}
      <ProfileSetupModal open={showProfileSetup} />

      {/* Main app content */}
      {currentView === "home" ? (
        <HomePage onNavigateToAdmin={() => setCurrentView("admin")} />
      ) : (
        <AdminPanel onNavigateToHome={() => setCurrentView("home")} />
      )}

      {/* Toast notifications */}
      <Toaster />
    </ThemeProvider>
  );
}
