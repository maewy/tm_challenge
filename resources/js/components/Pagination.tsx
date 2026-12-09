
import {
    Pagination as ShadcnPagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
} from "@/components/ui/pagination";

import PaginationData from "@/types/pagination";

interface Props {
    pagination: PaginationData<unknown>;
}

export default function Pagination({ pagination }: Props) {
    const previous = pagination.links[0];
    const next = pagination.links[pagination.links.length - 1];
    const pages = pagination.links.slice(1, -1);

    return (
        <ShadcnPagination className="mt-10">
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                        href={previous.url ?? "#"}
                        className={!previous.url ? "pointer-events-none opacity-50" : ""}
                    />
                </PaginationItem>

                {pages.map((page, index) => (
                    <PaginationItem key={index}>
                        <PaginationLink
                            href={page.url ?? "#"}
                            isActive={page.active}
                            className={!page.url ? "pointer-events-none opacity-50" : ""}
                        >
                            {page.label}
                        </PaginationLink>
                    </PaginationItem>
                ))}

                <PaginationItem>
                    <PaginationNext
                        href={next.url ?? "#"}
                        className={!next.url ? "pointer-events-none opacity-50" : ""}
                    />
                </PaginationItem>
            </PaginationContent>
        </ShadcnPagination>
    );
}

