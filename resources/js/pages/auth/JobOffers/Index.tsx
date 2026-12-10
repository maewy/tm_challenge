
import AuthLayout from "@/layouts/AuthLayout";
import { Head, Link } from "@inertiajs/react";
import JobOffer from "@/types/jobOffer";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
} from "@/components/ui/card";

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedJobs {
    data: JobOffer[];
    current_page: number;
    last_page: number;
    total: number;
    links: PaginationLink[];
}

interface IndexProps {
    jobs: PaginatedJobs;
}

export default function Index({ jobs }: IndexProps) {
    return (
        <AuthLayout>
            <Head title="Stellenausschreibungen" />

            <div className="container mx-auto max-w-5xl space-y-6 px-4 py-10">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight">
                            Stellenausschreibungen
                        </h1>

                        <p className="text-muted-foreground">
                            Verwalte die Stellenangebote deines Unternehmens.
                        </p>
                    </div>

                    <Button>
                        <Link href="/my-jobs/create">
                            Neue Stellenausschreibung
                        </Link>
                    </Button>
                </div>

                <div className="text-sm text-muted-foreground">
                    Insgesamt {jobs.total} Stellenausschreibungen
                </div>

                {jobs.data.length > 0 ? (
                    <div className="space-y-4">
                        {jobs.data.map((job) => (
                            <Card key={job.id}>
                                <CardContent className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                                    <div className="min-w-0 space-y-2">
                                        <h2 className="text-lg font-semibold">
                                            {job.title}
                                        </h2>

                                        <p className="line-clamp-2 text-sm text-muted-foreground">
                                            {job.description}
                                        </p>

                                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                            <span>
                                                Standort: {job.location}
                                            </span>

                                            <span>
                                                Bewerbungsfrist: {job.due_to}
                                            </span>
                                        </div>
                                    </div>

                                    <Button variant="outline">
                                        <Link href={`/my-jobs/${job.id}`}>
                                            Details ansehen
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center space-y-3 py-12 text-center">
                            <h2 className="text-lg font-semibold">
                                Noch keine Stellenausschreibungen
                            </h2>

                            <p className="max-w-md text-sm text-muted-foreground">
                                Erstelle deine erste Stellenausschreibung,
                                um neue Mitarbeiter zu finden.
                            </p>

                            <Button>
                                <Link href="/my-jobs/create">
                                    Stellenanzeige erstellen
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {jobs.last_page > 1 && (
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
                        {jobs.links.map((link, index) => {
                            const label = link.label
                                .replace("&laquo;", "«")
                                .replace("&raquo;", "»");

                            return link.url ? (
                                <Link
                                    key={index}
                                    href={link.url}
                                    preserveScroll
                                    className={`rounded-md border px-3 py-2 text-sm transition-colors ${
                                        link.active
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "hover:bg-muted"
                                    }`}
                                >
                                    {label}
                                </Link>
                            ) : (
                                <span
                                    key={index}
                                    className="rounded-md border px-3 py-2 text-sm text-muted-foreground opacity-50"
                                >
                                    {label}
                                </span>
                            );
                        })}
                    </div>
                )}
            </div>
        </AuthLayout>
    );
}
