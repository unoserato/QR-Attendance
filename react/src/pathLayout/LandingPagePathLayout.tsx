import { Outlet, useNavigate } from "react-router-dom";
import LandingNavbar from "../components/guest/LandingNavbar";
import { useUserContext } from "../helpers/context";
import { useEffect } from "react";

function LandingPagePathLayout() {
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/student", { replace: true });
    }
  }, [user, navigate]);
  return (
    <>
      <div className="flex flex-col h-full w-full  bg-white">
        <LandingNavbar />
        <div className="h-full">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default LandingPagePathLayout;
