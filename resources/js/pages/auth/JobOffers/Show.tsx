
import AuthLayout from "@/layouts/AuthLayout";
import { Head, Link } from "@inertiajs/react";

import { Button } from "@/components/ui/button";
import JobOffer from "@/types/jobOffer";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface ShowProps {
    job: JobOffer;
}

export default function Show({ job }: ShowProps) {
    return (
        <AuthLayout>
            <Head title={job.title} />

            <div className="container mx-auto max-w-4xl space-y-6 px-4 py-10">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-2">
                        <Link
                            href="/my-jobs"
                            className="text-sm text-muted-foreground hover:text-primary"
                        >
                            ← Zurück zu den Stellenausschreibungen
                        </Link>

                        <h1 className="text-3xl font-bold tracking-tight">
                            {job.title}
                        </h1>

                        <p className="text-muted-foreground">
                            {job.company.name}
                        </p>
                    </div>

                    <Button>
                        <Link href={`/my-jobs/${job.id}/edit`}>
                            Stellenanzeige bearbeiten
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Stelleninformationen</CardTitle>

                        <CardDescription>
                            Alle wichtigen Informationen zur ausgeschriebenen Stelle.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-6">

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-muted-foreground">
                                    Arbeitsort
                                </p>

                                <p className="font-medium">
                                    {job.location}
                                </p>
                            </div>

                            <div className="space-y-1">
                                <p className="text-sm font-medium text-muted-foreground">
                                    Bewerbungsfrist
                                </p>

                                <p className="font-medium">
                                    {job.due_to}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2 border-t pt-6">
                            <h3 className="font-semibold">
                                Stellenbeschreibung
                            </h3>

                            <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
                                {job.description}
                            </p>
                        </div>

                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Unternehmen</CardTitle>

                        <CardDescription>
                            Informationen zum ausschreibenden Unternehmen.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <p className="font-medium">
                            {job.company.name}
                        </p>
                    </CardContent>
                </Card>

                <div className="flex justify-end">
                    <Button variant="outline">
                        <Link href="/my-jobs">
                            Zur Übersicht
                        </Link>
                    </Button>
                </div>

            </div>
        </AuthLayout>
    );
}
