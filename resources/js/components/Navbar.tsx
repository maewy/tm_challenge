
import { Link, usePage } from "@inertiajs/react";
import { cn } from "@/lib/utils";

const navigation = [
    { label: "Home", href: "/" },
    { label: "Unternehmen", href: "/companies" },
    { label: "Jobs", href: "/jobs" },
];

export default function PublicNavbar() {
    const { url } = usePage();

    const isActive = (href: string) => {
        if (href === "/") {
            return url.split("?")[0] === "/";
        }

        return url.split("?")[0] === href ||
            url.split("?")[0].startsWith(`${href}/`);
    };

    return (
        <header className="w-full border-b bg-white">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                <Link
                    href="/"
                    className="text-xl font-bold tracking-tight text-gray-900"
                >
                    JobPortal
                </Link>

                <nav className="flex items-center gap-2">
                    {navigation.map((item) => {
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                                    active
                                        ? "bg-gray-900 text-white"
                                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                )}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
