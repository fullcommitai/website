import Link from "next/link";

interface HeaderProps {
  appName?: string;
}

export function Header({ appName = "Full Commit App" }: HeaderProps) {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold">
          {appName}
        </Link>
        <nav className="flex items-center gap-6">
          {/* Add nav items here */}
        </nav>
      </div>
    </header>
  );
}
