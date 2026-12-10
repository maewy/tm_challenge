
import AuthLayout from "@/layouts/AuthLayout";
import { Head, Link } from "@inertiajs/react";

import { Button } from "@/components/ui/button";

import Company from "@/types/company";
import JobOffer from "@/types/jobOffer";
import User from "@/types/user";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    BriefcaseBusiness,
    Building2,
    MapPin,
    Plus,
    ArrowRight,
    CalendarDays,
} from "lucide-react";

interface DashboardProps {
    auth: {
        user: User;
    };
    company: Company | null;
    jobs: JobOffer[];
}

export default function Dashboard({auth, company, jobs = [],}: DashboardProps) {
    const user = auth.user;

    return (
        <AuthLayout>
            <Head title="Dashboard" />

            <div className="container mx-auto max-w-7xl space-y-8 px-4 py-10">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight">
                            Willkommen zurück, {user.first_name}!
                        </h1>

                        <p className="text-muted-foreground">
                            Hier findest du eine Übersicht über dein Unternehmen
                            und deine Stellenausschreibungen.
                        </p>
                    </div>

                    <Button>
                        <Link
                            href="/my-jobs/create"
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap"
                        >
                            <Plus className="h-4 w-4 shrink-0" />
                            Neue Stellenanzeige
                        </Link>
                    </Button>
                </div>

                {/* Main content */}
                <div className="grid gap-6 lg:grid-cols-3">

                    {/* Recent jobs */}
                    <Card className="lg:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Neueste Stellenanzeigen</CardTitle>

                                <CardDescription>
                                    Die zuletzt erstellten Ausschreibungen.
                                </CardDescription>
                            </div>

                            <Button variant="outline" size="sm">
                                <Link
                                    href="/my-jobs"
                                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap"
                                >
                                    Alle anzeigen
                                    <ArrowRight className="h-4 w-4 shrink-0" />
                                </Link>
                            </Button>
                        </CardHeader>

                        <CardContent>
                            {jobs.length > 0 ? (
                                <div className="divide-y">
                                    {jobs.map((job) => {
                                        const expired =
                                            new Date(job.due_to) <
                                            new Date(new Date().toDateString());

                                        return (
                                            <div
                                                key={job.id}
                                                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                                            >
                                                <div className="min-w-0 space-y-2">
                                                    <Link
                                                        href={`/my-jobs/${job.id}`}
                                                        className="font-semibold hover:text-primary hover:underline"
                                                    >
                                                        {job.title}
                                                    </Link>

                                                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                                                        <span className="flex items-center gap-1">
                                                            <MapPin className="h-4 w-4 shrink-0" />
                                                            {job.location}
                                                        </span>

                                                        <span className="flex items-center gap-1">
                                                            <CalendarDays className="h-4 w-4 shrink-0" />
                                                            Bis {job.due_to}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="py-12 text-center">
                                    <BriefcaseBusiness className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />

                                    <h3 className="font-semibold">
                                        Noch keine Stellenanzeigen
                                    </h3>

                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Erstelle deine erste Stellenausschreibung.
                                    </p>

                                    <Button className="mt-4">
                                        <Link
                                            href="/my-jobs/create"
                                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap"
                                        >
                                            <Plus className="h-4 w-4 shrink-0" />
                                            Stellenanzeige erstellen
                                        </Link>
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Dein Unternehmen</CardTitle>

                            <CardDescription>
                                Unternehmensinformationen verwalten.
                            </CardDescription>
                        </CardHeader>
                    {/* Company information */}

                        <CardContent className="space-y-5">
                            {company ? (
                                <>
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                                            <Building2 className="h-6 w-6" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate font-semibold">
                                                {company.name}
                                            </p>

                                            <p className="text-sm text-muted-foreground">
                                                Unternehmen
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">
                                            Beschreibung
                                        </p>

                                        <p className="line-clamp-4 text-sm text-muted-foreground">
                                            {company.profile ||
                                                "Noch keine Unternehmensbeschreibung hinterlegt."}
                                        </p>
                                    </div>

                                    <div className="border-t pt-4">
                                        <Button
                                            variant="outline"
                                            className="w-full"
                                        >
                                            <Link
                                                href="/my-company"
                                                className="inline-flex items-center justify-center gap-2 whitespace-nowrap"
                                            >
                                                <Building2 className="h-4 w-4 shrink-0" />
                                                Unternehmen verwalten
                                            </Link>
                                        </Button>
                                    </div>
                                </>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Deinem Konto ist noch kein Unternehmen zugeordnet.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">
                        Schnellzugriff
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <Link href="/my-jobs/create">
                            <Card className="h-full transition-colors hover:bg-muted/50">
                                <CardContent className="flex items-center gap-4 p-6">
                                    <div className="rounded-lg bg-primary/10 p-3">
                                        <Plus className="h-6 w-6 text-primary" />
                                    </div>

                                    <div>
                                        <p className="font-semibold">
                                            Stellenanzeige erstellen
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Neue Mitarbeiter finden
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link href="/my-jobs">
                            <Card className="h-full transition-colors hover:bg-muted/50">
                                <CardContent className="flex items-center gap-4 p-6">
                                    <div className="rounded-lg bg-primary/10 p-3">
                                        <BriefcaseBusiness className="h-6 w-6 text-primary" />
                                    </div>

                                    <div>
                                        <p className="font-semibold">
                                            Stellenanzeigen verwalten
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Alle Ausschreibungen ansehen
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link href="/my-company/edit">
                            <Card className="h-full transition-colors hover:bg-muted/50">
                                <CardContent className="flex items-center gap-4 p-6">
                                    <div className="rounded-lg bg-primary/10 p-3">
                                        <Building2 className="h-6 w-6 text-primary" />
                                    </div>

                                    <div>
                                        <p className="font-semibold">
                                            Unternehmensprofil bearbeiten
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Unternehmensdaten aktualisieren
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>

                    </div>
                </div>

            </div>
        </AuthLayout>
    );
}
