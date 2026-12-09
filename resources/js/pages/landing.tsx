import PublicLayout from "@/layouts/PublicLayout";

export default function Landing({}) {
    return (
        <h1>Hello</h1>

    )
}
Landing.layout = (page: React.ReactNode) => (
    <PublicLayout>{page}</PublicLayout>
);
