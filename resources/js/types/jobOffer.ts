import Company from "@/types/company";
import User from "@/types/user"

export default interface JobOffer{
    id: number;
    title: string;
    description: string;
    due_to: string;
    location: string;
    company?: Company;
    user: User;
}
