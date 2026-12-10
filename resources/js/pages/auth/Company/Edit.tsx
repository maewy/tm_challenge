
import AuthLayout from "@/layouts/AuthLayout";
import Company from "@/types/company";
import { Head, Link, useForm } from "@inertiajs/react";
import { FormEventHandler } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface Props {
    company: Company;
}
interface CompanyForm {
    name: string;
    profile: string;
    street: string;
    street_number: string;
    postal_code: string;
    city: string;
}

export default function Edit({ company }: Props) {
    const { data, setData, put, processing, errors } =
        useForm<CompanyForm>({
            name: company.name,
            profile: company.profile ?? "",
            street: company.address.street,
            street_number: company.address.street_number,
            postal_code: company.address.postal_code,
            city: company.address.city,
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        put("/my-company");
    };

    return (
        <AuthLayout>
            <Head title="Unternehmen bearbeiten" />

            <div className="container mx-auto max-w-3xl px-4 py-10">

                {/* Header */}
                <div className="mb-6 space-y-2">
                    <Link
                        href="/my-company"
                        className="text-sm text-muted-foreground hover:text-primary"
                    >
                        ← Zurück zum Unternehmen
                    </Link>

                    <h1 className="text-3xl font-bold tracking-tight">
                        Unternehmen bearbeiten
                    </h1>

                    <p className="text-muted-foreground">
                        Aktualisiere die Informationen und die Adresse deines Unternehmens.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Unternehmensinformationen</CardTitle>
                        <CardDescription>
                            Bearbeite die allgemeinen Unternehmensdaten.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={submit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">
                                    Unternehmensname
                                </Label>

                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="Muster GmbH"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    required
                                />

                                {errors.name && (
                                    <p className="text-sm text-destructive">
                                        {errors.name}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="profile">
                                    Unternehmensbeschreibung
                                </Label>

                                <Textarea
                                    id="profile"
                                    placeholder="Beschreibe dein Unternehmen, eure Branche und Dienstleistungen..."
                                    value={data.profile}
                                    onChange={(e) =>
                                        setData("profile", e.target.value)
                                    }
                                    className="min-h-32 resize-y"
                                />

                                {errors.profile && (
                                    <p className="text-sm text-destructive">
                                        {errors.profile}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-4 border-t pt-6">
                                <div>
                                    <h3 className="font-semibold">
                                        Unternehmensadresse
                                    </h3>

                                    <p className="text-sm text-muted-foreground">
                                        Aktualisiere die Geschäftsadresse.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                    <div className="space-y-2 sm:col-span-2">
                                        <Label htmlFor="street">
                                            Straße
                                        </Label>

                                        <Input
                                            id="street"
                                            placeholder="Musterstraße"
                                            value={data.street}
                                            onChange={(e) =>
                                                setData("street", e.target.value)
                                            }
                                            required
                                        />

                                        {errors.street && (
                                            <p className="text-sm text-destructive">
                                                {errors.street}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="street_number">
                                            Hausnummer
                                        </Label>

                                        <Input
                                            id="street_number"
                                            placeholder="12a"
                                            value={data.street_number}
                                            onChange={(e) =>
                                                setData("street_number", e.target.value)
                                            }
                                            required
                                        />

                                        {errors.street_number && (
                                            <p className="text-sm text-destructive">
                                                {errors.street_number}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="postal_code">
                                            Postleitzahl
                                        </Label>

                                        <Input
                                            id="postal_code"
                                            placeholder="10115"
                                            value={data.postal_code}
                                            onChange={(e) =>
                                                setData("postal_code", e.target.value)
                                            }
                                            required
                                        />

                                        {errors.postal_code && (
                                            <p className="text-sm text-destructive">
                                                {errors.postal_code}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="city">
                                            Stadt
                                        </Label>

                                        <Input
                                            id="city"
                                            placeholder="Berlin"
                                            value={data.city}
                                            onChange={(e) =>
                                                setData("city", e.target.value)
                                            }
                                            required
                                        />

                                        {errors.city && (
                                            <p className="text-sm text-destructive">
                                                {errors.city}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
                                <Button
                                    type="button"
                                    variant="outline"
                                >
                                    <Link href="/my-company">
                                        Abbrechen
                                    </Link>
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                >
                                    {processing
                                        ? "Wird gespeichert..."
                                        : "Änderungen speichern"}
                                </Button>
                            </div>

                        </form>
                    </CardContent>
                </Card>
            </div>
        </AuthLayout>
    );
}
