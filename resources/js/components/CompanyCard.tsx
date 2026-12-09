
import { Link } from "@inertiajs/react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Company from "@/types/company";

interface CompanyCardProps {
    company: Company;
}

export default function CompanyCard({ company }: CompanyCardProps) {
    return (
        <Card className="flex h-full flex-col transition-shadow hover:shadow-md">
            <CardHeader>
                <CardTitle className="text-xl">
                    {company.name}
                </CardTitle>
            </CardHeader>

            <CardContent className="flex-1">
                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {company.profile}
                </p>
            </CardContent>
            <CardFooter className="border-t pt-4">
                <Button variant="outline" className="w-full">
                    <Link
                        href={`/companies/${company.id}`}
                        className="flex flex-row items-center justify-center gap-2"
                    >
                        Zum Untenehmen
                        <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
