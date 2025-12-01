import Link from "next/link";

const Sidebar = () => {
  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex-flex-col">
      <div className="text-xl font-bold p-6">
        <Link href={"/"}>NextJs</Link>
      </div>
      <div className="flex flex-col gap-4 p-6 space-x-6">
        <Link href="/" className="hover:text-gray-300">
          Home
        </Link>
        <Link href="/settings" className="hover:text-gray-300">
          Settings
        </Link>

        <Link href="/profile" className="hover:text-gray-300">
          Profile
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
