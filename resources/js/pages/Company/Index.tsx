import PublicLayout from "@/layouts/PublicLayout";

export default function Index({}) {
    return (
        <h1>Hello</h1>

    )
}
Index.layout = (page: React.ReactNode) => (
    <PublicLayout>{page}</PublicLayout>
);
