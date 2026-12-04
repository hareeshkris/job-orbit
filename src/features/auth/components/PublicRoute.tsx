import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import FullPageLoader from "../../../components/common/FullPageLoader";

const PublicRoute = () => {
  const isLoading = useAuthStore((state) => state.isLoading);
  const user = useAuthStore((state) => state.user);

  if (isLoading) {
    return <FullPageLoader/>;
  }
  if (user) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
};

export default PublicRoute;
