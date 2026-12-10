
import AuthLayout from "@/layouts/AuthLayout";
import { Head, Link } from "@inertiajs/react";
import Company from "@/types/company";

import { buttonVariants } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface ShowProps {
    company: Company;
    canUpdate: boolean;
}

export default function Show({ company, canUpdate }: ShowProps) {
    return (
        <AuthLayout>
            <Head title={company.name} />

            <div className="container mx-auto max-w-5xl space-y-6 px-4 py-10">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight">
                            {company.name}
                        </h1>

                        <p className="text-muted-foreground">
                            Unternehmensübersicht und Verwaltung
                        </p>
                    </div>

                    {canUpdate && (
                        <Link
                            href="/my-company/edit"
                            className={buttonVariants()}
                        >
                            Unternehmen bearbeiten
                        </Link>
                    )}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Unternehmensinformationen</CardTitle>
                        <CardDescription>
                            Allgemeine Informationen über dein Unternehmen.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">
                                Unternehmensname
                            </p>
                            <p className="font-medium">
                                {company.name}
                            </p>
                        </div>

                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">
                                Beschreibung
                            </p>
                            <p className="whitespace-pre-line text-sm">
                                {company.profile || "Keine Beschreibung vorhanden."}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Unternehmensadresse</CardTitle>
                        <CardDescription>
                            Die hinterlegte Geschäftsadresse.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <address className="space-y-1 not-italic">
                            <p>
                                {company.address.street}{" "}
                                {company.address.street_number}
                            </p>

                            <p>
                                {company.address.postal_code}{" "}
                                {company.address.city}
                            </p>
                        </address>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Stellenausschreibungen</CardTitle>
                        <CardDescription>
                            Alle Stellenanzeigen deines Unternehmens.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        {company.jobs.length > 0 ? (
                            <div className="divide-y">
                                {company.jobs.map((job) => (
                                    <div
                                        key={job.id}
                                        className="flex items-center justify-between py-4"
                                    >
                                        <p className="font-medium">
                                            {job.title}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-lg border border-dashed p-8 text-center">
                                <p className="font-medium">
                                    Noch keine Stellenausschreibungen
                                </p>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    Dein Unternehmen hat bisher keine Stellenanzeigen veröffentlicht.
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>

            </div>
        </AuthLayout>
    );
}

