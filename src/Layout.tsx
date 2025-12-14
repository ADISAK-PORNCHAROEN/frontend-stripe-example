import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="flex min-h-screen w-full">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 flex-shrink-0">
        <div className="text-2xl font-bold mb-8">My App</div>
        <nav className="flex flex-col gap-4">
          <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
          <Link to="/products" className="hover:text-blue-400 transition-colors">Products</Link>
          {/* <Link to="/settings" className="hover:text-blue-400 transition-colors">Settings</Link> */}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
}