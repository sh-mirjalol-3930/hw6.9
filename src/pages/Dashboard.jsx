import { useSelector } from "react-redux";

export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="container">
      <h2 className="text-[30px] mt-[10px]">hi {user?.username}</h2>
      <p className="font-mono">welcome to Dashboard</p>
    </div>
  );
}
