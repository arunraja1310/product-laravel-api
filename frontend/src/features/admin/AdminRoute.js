// Admin Protected Route Wrapper
export const AdminRoute = ({ children }) => {
const { user } = useSelector((state) => state.auth);
return user?.role === 'admin' ? children : <Navigate to="/login" />;
};