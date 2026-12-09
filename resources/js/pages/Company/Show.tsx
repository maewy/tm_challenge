
import PublicLayout from "@/layouts/PublicLayout";
import type Company from "@/types/company";
import JobOfferCard from "@/components/JobCard";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";

import {
    MapPin,
    Building2,
    BriefcaseBusiness,
} from "lucide-react";

interface Props {
    company: Company;
}

export default function Show({ company }: Props) {
    return (
        <PublicLayout>
            <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="mb-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <Building2 className="h-6 w-6 text-primary" />
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight">
                            {company.name}
                        </h1>
                    </div>

                    {company.profile && (
                        <p className="max-w-3xl whitespace-pre-line leading-7 text-muted-foreground">
                            {company.profile}
                        </p>
                    )}
                </div>

                <Separator className="my-10" />

                <section className="mb-10">
                    <h2 className="mb-5 text-xl font-semibold">
                        Adresse
                    </h2>

                    <Card className="max-w-md">
                            <CardContent className="flex items-start gap-4">
                                <div className="rounded-lg bg-muted p-3">
                                    <MapPin className="h-5 w-5" />
                                </div>

                                <div>
                                    <p className="font-medium">
                                        {company.address.street}{" "}
                                        {company.address.street_number}
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        {company.address.postal_code}{" "}
                                        {company.address.city}
                                    </p>
                                </div>
                            </CardContent>
                    </Card>
                </section>

                <Separator className="my-10" />

                <section>
                    <div className="mb-6 flex items-center gap-3">
                        <BriefcaseBusiness className="h-5 w-5 text-muted-foreground" />

                        <h2 className="text-xl font-semibold">
                            Offene Stellen
                        </h2>

                        <span className="rounded-full bg-muted px-3 py-1 text-sm font-medium">
                            {company.jobs.length}
                        </span>
                    </div>

                    {company.jobs.length > 0 ? (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {company.jobs.map((jobOffer) => (
                                <JobOfferCard
                                    key={jobOffer.id}
                                    jobOffer={jobOffer}
                                />
                            ))}
                        </div>
                    ) : (
                        <Card>
                            <CardContent className="flex flex-col items-center py-12 text-center">
                                <BriefcaseBusiness className="mb-4 h-10 w-10 text-muted-foreground" />

                                <h3 className="font-semibold">
                                    Keine offenen Stellen
                                </h3>

                                <p className="mt-2 text-sm text-muted-foreground">
                                    Dieses Unternehmen hat momentan keine
                                    Stellenangebote veröffentlicht.
                                </p>
                            </CardContent>
                        </Card>
                    )}
                </section>

            </div>
        </PublicLayout>
    );
}

