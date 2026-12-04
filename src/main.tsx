import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/router.tsx";
import QueryProvider from "./app/providers/QueryProvider.tsx";
import { AuthProvider } from "./features/auth/providers/AuthProvider.tsx";
createRoot(document.getElementById("root")!).render(
  <QueryProvider>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </QueryProvider>,
);
