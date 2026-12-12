import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Signup from "../features/auth/pages/Signup";
import Login from "../features/auth/pages/Login";
import Home from "../features/home/pages/Home";
import Jobs from "../features/jobs/pages/Jobs";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";
import PublicRoute from "../features/auth/components/PublicRoute";
import JobDetailsPage from "../features/jobs/pages/JobDetailsPage";
import ProfilePage from "../features/profile/pages/ProfilePage";
import EditProfilePage from "../features/profile/pages/EditProfilePage";
import SavedJobs from "../features/saved-jobs/pages/SavedJobs";
import ApplicationsPage from "../features/applications/pages/ApplicationsPage";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "jobs",
          element: <Jobs />,
        },
        {
          path: "jobs/:jobId",
          element: <JobDetailsPage />,
        },
        {
          element: <PublicRoute />,
          children: [
            {
              path: "signup",
              element: <Signup />,
            },
            {
              path: "login",
              element: <Login />,
            },
          ],
        },
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: "profile",
              element: <ProfilePage />,
            },
            {
              path: "profile/edit",
              element: <EditProfilePage />,
            },
            {
              path: "saved-jobs",
              element: <SavedJobs />,
            },
            {
              path: "applications",
              element: <ApplicationsPage />,
            },
          ],
        },
      ],
    },
  ],
  {
    basename: "/job-orbit",
  },
);
