import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/about");
  };

  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="text-3xl font-bold mb-4">Home Page</h1>
      <button
        className="px-4 py-2 bg-teal-200 text-white rounded-md hover:bg-teal-400"
        onClick={handleNavigate}
      >
        Go to About
      </button>
      <Link className="block mt-2" to="/about">
        Go to About
      </Link>
    </div>
  );
}
