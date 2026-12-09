import Address from "@/types/address";
import JobOffer from "@/types/jobOffer";
export default interface Company{
    id: number;
    name: string;
    profile?: string;
    address: Address;
    jobOffers: JobOffer[];
}
