import AuthNavbar from "@/components/AuthNavBar";

export default function PublicLayout({children,}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-white">
            <AuthNavbar />

            <main>
                {children}
            </main>
        </div>
    );
}
