
import PublicLayout from "@/layouts/PublicLayout";
import JobOfferCard from "@/components/JobCard";
import CompanyCard from "@/components/CompanyCard";

import JobOffer from "@/types/jobOffer";
import Company from "@/types/company";

import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";

import {
    ArrowRight,
    BriefcaseBusiness,
    Building2,
    Search,
} from "lucide-react";

interface Props {
    jobs: JobOffer[];
    companies: Company[];
}

export default function Landing({ jobs, companies }: Props) {


    return (
        <PublicLayout>
            <div className="mx-auto max-w-7xl px-6">

                {/* Hero */}
                <section className="py-12 md:py-16">
                    <div className="relative overflow-hidden rounded-2xl bg-muted px-8 py-14 md:px-14 md:py-20">
                        <div className="relative z-10 max-w-3xl">

                            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                                Finde deinen Traumjob.
                                <span className="mt-2 block text-primary">
                                Gestalte deine Zukunft.
                            </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                                Entdecke spannende Stellenangebote und lerne
                                Unternehmen kennen, die zu dir und deinen
                                beruflichen Zielen passen.
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <Button size="lg">
                                    <Link href="/jobs" className="inline-flex items-center gap-2 whitespace-nowrap">
                                        Stellenangebote entdecken
                                        <ArrowRight className="h-4 w-4 shrink-0" />
                                    </Link>
                                </Button>

                                <Button size="lg" variant="outline">
                                    <Link href="/companies" className="inline-flex items-center gap-2 whitespace-nowrap">
                                        Unternehmen entdecken
                                        <Building2 className="h-4 w-4 shrink-0" />
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-32 right-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
                    </div>
                </section>

                {/* Latest Jobs */}
                <section className="border-t py-12 md:py-14">
                    <div className="mb-7 flex items-end justify-between gap-4">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                                <BriefcaseBusiness className="h-4 w-4" />
                                Karriere
                            </div>

                            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                Aktuelle Stellenangebote
                            </h2>

                            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                                Finde eine passende Stelle für deinen nächsten Karriereschritt.
                            </p>
                        </div>

                        <Button variant="ghost"  className="hidden shrink-0 sm:inline-flex">
                            <Link href="/jobs" className="inline-flex items-center gap-2 whitespace-nowrap">
                                Alle Stellenangebote
                                <ArrowRight className="h-4 w-4 shrink-0" />
                            </Link>
                        </Button>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {jobs.map((job) => (
                            <JobOfferCard
                                key={job.id}
                                job={job}
                            />
                        ))}
                    </div>

                    <div className="mt-6 sm:hidden">
                        <Button variant="outline" className="w-full" >
                            <Link href="/jobs" className="inline-flex items-center justify-center gap-2">
                                Alle Stellenangebote
                                <ArrowRight className="h-4 w-4 shrink-0" />
                            </Link>
                        </Button>
                    </div>
                </section>

                {/* Companies */}
                <section className="border-t py-12 md:py-14">
                    <div className="mb-7 flex items-end justify-between gap-4">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                                <Building2 className="h-4 w-4" />
                                Unternehmen
                            </div>

                            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                Lerne Unternehmen kennen
                            </h2>

                            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                                Entdecke die Unternehmen hinter den Stellenangeboten.
                            </p>
                        </div>

                        <Button variant="ghost"  className="hidden shrink-0 sm:inline-flex">
                            <Link href="/companies" className="inline-flex items-center gap-2 whitespace-nowrap">
                                Alle Unternehmen
                                <ArrowRight className="h-4 w-4 shrink-0" />
                            </Link>
                        </Button>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {companies.map((company) => (
                            <CompanyCard
                                key={company.id}
                                company={company}
                            />
                        ))}
                    </div>

                    <div className="mt-6 sm:hidden">
                        <Button variant="outline" className="w-full" >
                            <Link href="/companies" className="inline-flex items-center justify-center gap-2">
                                Alle Unternehmen
                                <ArrowRight className="h-4 w-4 shrink-0" />
                            </Link>
                        </Button>
                    </div>
                </section>

                {/* CTA */}
                <section className="border-t py-12 md:py-16">
                    <div className="rounded-2xl bg-primary px-8 py-12 text-center text-primary-foreground md:px-16 md:py-16">
                        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Bereit für deinen nächsten Schritt?
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-primary-foreground/80 sm:text-base">
                            Entdecke neue berufliche Möglichkeiten und finde
                            ein Unternehmen, bei dem du deine Stärken einbringen kannst.
                        </p>

                        <Button
                            size="lg"
                            variant="secondary"
                            className="mt-7"
                        >
                            <Link href="/jobs" className="inline-flex items-center gap-2 whitespace-nowrap">
                                Jetzt Stellenangebote entdecken
                                <ArrowRight className="h-4 w-4 shrink-0" />
                            </Link>
                        </Button>
                    </div>
                </section>

            </div>
        </PublicLayout>
    );


}

