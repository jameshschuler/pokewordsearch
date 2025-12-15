import { Link, Outlet } from "react-router-dom";

export default function Root() {
  return (
    <>
      <main>
        <div className="navbar bg-base-100">
          <Link to={"/"} className="btn btn-ghost text-xl">
            Poké Word Search
          </Link>
        </div>
        <Outlet />
      </main>
    </>
  );
}
