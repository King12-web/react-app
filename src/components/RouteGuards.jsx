import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { selectCurrentUser } from "../redux/usersSlice";

// Pages that need a signed-in user
export const RequireAuth = () => {
  const user = useSelector(selectCurrentUser);

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

// Login and register: once signed in, go to the products page
export const GuestOnly = () => {
  const user = useSelector(selectCurrentUser);

  if (user) {
    return <Navigate to="/makerequest" replace />;
  }
  return <Outlet />;
};
