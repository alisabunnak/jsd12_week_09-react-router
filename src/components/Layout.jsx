import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="bg-pink-300">
      <div className="bg-amber-200 flex px-4 py-2">
        <div className="flex gap-4 mr-auto">
          <h1 className="text-blue-700">Souvenirs</h1>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
        </div>
      </div>
      <Outlet />
    </div>
  );
}
