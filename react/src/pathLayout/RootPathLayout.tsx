import { Outlet } from "react-router-dom";
import { UserProvider } from "../helpers/context";

function RootPathLayout() {
  return (
    <div className="w-dvw h-dvh">
      <UserProvider>
        <Outlet />
      </UserProvider>
    </div>
  );
}

export default RootPathLayout;
