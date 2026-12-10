
import PublicLayout from "@/layouts/PublicLayout";
import CompanyCard from "@/components/CompanyCard";
import Company from "@/types/company";
import PaginationData from "@/types/pagination";
import Pagination from "@/components/Pagination";
interface Props {
    companies: PaginationData<Company>
}

export default function Index({ companies }: Props) {
    return (
        <PublicLayout>
            <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">
                        Unternehmen
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        Endecke registrierte Unternehmen.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {companies.data.map((company) => (
                        <CompanyCard
                            key={company.id}
                            company={company}
                        />
                    ))}
                </div>
                <Pagination pagination={companies} />
            </div>
        </PublicLayout>
    );
}

