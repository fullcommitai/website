import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0A0A0A] text-white px-6">
      <div className="text-center">
        <h1 className="text-[10rem] font-bold leading-none bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent">
          404
        </h1>
        <p className="mt-4 text-xl text-[#A1A1AA]">
          Looks like this page didn&apos;t fully commit.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
        >
          Take me home
        </Link>
      </div>
    </main>
  );
}
