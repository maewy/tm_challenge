
import PublicLayout from "@/layouts/PublicLayout";
import JobOfferCard from "@/components/JobCard";
import JobOffer from "@/types/jobOffer";
import PaginationData from "@/types/pagination";
import Pagination from "@/components/Pagination";

interface Props {
    jobs: PaginationData<JobOffer>
}

export default function Index({ jobs }: Props) {
    return (
        <PublicLayout>
            <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">
                        Jobs
                    </h1>

                    <p className="mt-2 text-muted-foreground">
                        Fine deinen nächsten Job.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {jobs.data.map((jobOffer) => (
                        <JobOfferCard
                            key={jobOffer.id}
                            job={jobOffer}
                        />
                    ))}
                </div>
                <Pagination pagination={jobs} />
            </div>
        </PublicLayout>
    );
}

