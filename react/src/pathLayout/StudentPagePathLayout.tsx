import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../components/users/student/Navbar";
import Header from "../components/users/student/Header";
import { useUserContext } from "../helpers/context";
import { useEffect } from "react";
import FullPageLoader from "../components/global/FullPageLoader";

function StudentPageLayout() {
  const { user, loading } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);
  
  return (
    <>
      {/* mobile view only */}
      <div className="flex flex-col h-full bg-white">
        <Header />
        <main className="h-full overflow-y-auto">
          {loading ? <FullPageLoader /> : <Outlet />}
        </main>
        <Navbar />
      </div>
    </>
  );
}

export default StudentPageLayout;
