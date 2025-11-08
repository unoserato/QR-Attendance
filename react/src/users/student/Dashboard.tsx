import FullPageLoader from "../../components/global/FullPageLoader";
import { useUserContext } from "../../helpers/context";

function Dashboard() {
  const { user, logout } = useUserContext();

  if (!user) {
    return <FullPageLoader />;
  }

  return (
    <>
      <div>THIS IS STUDENT LANDING</div>
      <div>HELLO {user.lastName}</div>
      <button
        className="rounded p-2 bg-red-500 cursor-pointer hover:bg-red-600 active:bg-red-400"
        onClick={() => logout()}
      >
        logout
      </button>
    </>
  );
}
export default Dashboard;
