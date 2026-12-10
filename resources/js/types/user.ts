import Company from "@/types/company";
import JobOffer from "@/types/jobOffer";

export default interface User {
    id: number;
    username: string;
    first_name?: string;
    last_name?: string;
    profile?: string;
    company: Company;
    jobOffers: JobOffer[];
}
