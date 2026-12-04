import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import FullPageLoader from "../../../components/common/FullPageLoader";

const ProtectedRoute = () => {
  const isLoading = useAuthStore((state) => state.isLoading);
  const user = useAuthStore((state) => state.user);
  const location = useLocation()
  if (isLoading) {
    return <FullPageLoader />;
  }
  if (!user) {
    return <Navigate to={"/login"} replace state={{ from: location }} />;
  }
  return <Outlet />;
};

export default ProtectedRoute;
