
import { Link } from "@inertiajs/react";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, CalendarDays } from "lucide-react";
import JobOffer from "@/types/jobOffer";
import {formatDate} from "@/lib/formatDate";

interface JobOfferCardProps {
    job: JobOffer;
}

export default function JobOfferCard({ job }: JobOfferCardProps) {
    return (
        <Card className="flex h-full flex-col transition-shadow hover:shadow-md">
            <CardHeader>
                <CardTitle className="text-xl">
                    {job.title}
                </CardTitle>

                {job.company && (
                    <p className="text-sm text-muted-foreground">
                        {job.company.name}
                    </p>
                )}
            </CardHeader>

            <CardContent className="flex-1 space-y-4">
                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {job.description}
                </p>

                <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                    </div>

                    <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4" />
                        Bewerbungsfrist: {formatDate(job.due_to)}
                    </div>
                </div>
            </CardContent>

            <CardFooter className="border-t pt-4">
                <Button variant="outline" className="w-full">
                    <Link
                        href={`/jobs/${job.id}`}
                        className="flex flex-row items-center justify-center gap-2"
                    >
                        Zur Stellenauschreibung
                        <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
