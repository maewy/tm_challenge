
import { Link, usePage } from "@inertiajs/react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const navigation = [
    { label: "Unternehmen", href: "/my-company" },
    { label: "Stellenausschreibungen", href: "/my-jobs" },
    { label: "Profil", href: "/profile" },
];

export default function AuthNavbar() {
    const { url } = usePage();

    const currentUrl = url.split("?")[0];

    const isActive = (href: string) => {
        return (
            currentUrl === href ||
            currentUrl.startsWith(`${href}/`)
        );
    };

    return (
        <header className="w-full border-b bg-white">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <Link
                    href="/dashboard"
                    className="text-xl font-bold tracking-tight text-gray-900"
                >
                    JobPortal
                </Link>

                <div className="flex items-center gap-6">

                    {/* Navigation */}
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

                    {/* Logout */}
                    <div className="border-l pl-6">
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className={buttonVariants({ variant: "outline" })}
                        >
                            Abmelden
                        </Link>
                    </div>

                </div>
            </div>
        </header>
    );
}
