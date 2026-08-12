import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090d16] text-white flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-6xl font-black text-emerald-500 mb-2">404</h1>
      <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
      <p className="text-gray-400 max-w-md mb-6 text-sm">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="px-5 py-2.5 rounded-xl bg-gray-800 text-white font-semibold text-sm hover:bg-gray-700 transition-colors"
        >
          Go to Landing Page
        </Link>
        <Link
          href="/dashboard"
          className="px-5 py-2.5 rounded-xl bg-emerald-500 text-white font-semibold text-sm hover:bg-emerald-600 transition-colors"
        >
          Open App Dashboard
        </Link>
      </div>
    </div>
  );
}
