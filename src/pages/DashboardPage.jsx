import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/useAuth";

function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const createdAt = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "Not available";

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex items-center justify-between rounded-lg bg-white p-4 shadow">
          <Link to="/dashboard" className="text-lg font-bold text-gray-900">
            Dashboard
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-300"
          >
            Log out
          </button>
        </header>

        <section className="rounded-lg bg-white p-6 shadow sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome, {user?.fullName || user?.username || "User"}
          </h1>
          <h2 className="mt-6 border-b border-gray-200 pb-3 text-lg font-semibold text-gray-800">
            Your profile
          </h2>

          {user?.avatar && (
            <img
              src={user.avatar}
              alt="Profile"
              className="my-5 h-20 w-20 rounded-full object-cover"
            />
          )}

          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-sm text-gray-500">Username</dt>
              <dd className="font-medium text-gray-900">{user?.username || "Not set"}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Full name</dt>
              <dd className="font-medium text-gray-900">{user?.fullName || "Not set"}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Email</dt>
              <dd className="break-all font-medium text-gray-900">{user?.email || "Not set"}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Member since</dt>
              <dd className="font-medium text-gray-900">{createdAt}</dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}

export default DashboardPage;
