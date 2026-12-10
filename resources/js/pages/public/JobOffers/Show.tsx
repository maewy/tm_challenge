import JobOffer from "@/types/jobOffer";
import PublicLayout from "@/layouts/PublicLayout";
import {ArrowRight, BriefcaseBusiness, Building2, CalendarDays, MapPin} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Link} from "@inertiajs/react";
import {formatDate} from "@/lib/formatDate";

interface Props {
    job: JobOffer;
}
export default function Show({job}:Props) {
    return (
        <PublicLayout>
            <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="mb-12 space-y-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                            <Building2 className="h-6 w-6 text-primary" />
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight">
                            {job.title}
                        </h1>
                    </div>

                    <p className="max-w-3xl whitespace-pre-line leading-7 text-muted-foreground">
                        {job.description}
                    </p>

                    <div className="flex flex-col gap-3 pt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 shrink-0" />
                            {job.location}
                        </div>

                        <div className="flex items-center gap-2">
                            <CalendarDays className="h-4 w-4 shrink-0" />
                            Bewerbungsfrist: {formatDate(job.due_to)}
                        </div>
                    </div>
                </div>

                {job.company && (
                    <section className="border-t pt-8">
                        <div className="mb-5 flex items-center gap-3">
                            <BriefcaseBusiness className="h-5 w-5 text-muted-foreground" />

                            <h2 className="text-xl font-semibold">
                                Unternehmen: {job.company.name}
                            </h2>
                        </div>

                        {job.company.profile && (
                            <p className="mb-6 max-w-3xl whitespace-pre-line leading-7 text-muted-foreground">
                                {job.company.profile}
                            </p>
                        )}

                        <Button variant="outline" className="w-full sm:w-fit">
                            <Link
                                href={`/companies/${job.company.id}`}
                                className="flex items-center justify-center gap-2"
                            >
                                Zum Unternehmen
                                <ArrowRight className="h-4 w-4 shrink-0" />
                            </Link>
                        </Button>
                    </section>
                )}
            </div>
        </PublicLayout>
    );

}
