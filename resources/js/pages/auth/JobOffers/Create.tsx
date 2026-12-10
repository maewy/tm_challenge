
import AuthLayout from "@/layouts/AuthLayout";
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

interface JobOfferForm {
    title: string;
    description: string;
    location: string;
    due_to: string;
}

export default function Create() {
    const { data, setData, post, processing, errors } =
        useForm<JobOfferForm>({
            title: "",
            description: "",
            location: "",
            due_to: "",
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post("/my-jobs");
    };

    return (
        <AuthLayout>
            <Head title="Stellenausschreibung erstellen" />

            <div className="container mx-auto max-w-3xl px-4 py-10">

                <div className="mb-6 space-y-2">
                    <Link
                        href="/my-jobs"
                        className="text-sm text-muted-foreground hover:text-primary"
                    >
                        ← Zurück zu den Stellenausschreibungen
                    </Link>

                    <h1 className="text-3xl font-bold tracking-tight">
                        Neue Stellenausschreibung
                    </h1>

                    <p className="text-muted-foreground">
                        Erstelle eine neue Stellenanzeige für dein Unternehmen.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Stelleninformationen</CardTitle>

                        <CardDescription>
                            Fülle die folgenden Felder aus, um deine
                            Stellenanzeige zu veröffentlichen.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={submit} className="space-y-6">

                            <div className="space-y-2">
                                <Label htmlFor="title">
                                    Stellenbezeichnung
                                </Label>

                                <Input
                                    id="title"
                                    placeholder="z. B. Softwareentwickler (m/w/d)"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData("title", e.target.value)
                                    }
                                    required
                                    autoFocus
                                />

                                {errors.title && (
                                    <p className="text-sm text-destructive">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">
                                    Stellenbeschreibung
                                </Label>

                                <Textarea
                                    id="description"
                                    placeholder="Beschreibe die Aufgaben, Anforderungen, Qualifikationen und Vorteile der Stelle..."
                                    value={data.description}
                                    onChange={(e) =>
                                        setData("description", e.target.value)
                                    }
                                    className="min-h-48 resize-y"
                                    required
                                />

                                {errors.description && (
                                    <p className="text-sm text-destructive">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                <div className="space-y-2">
                                    <Label htmlFor="location">
                                        Arbeitsort
                                    </Label>

                                    <Input
                                        id="location"
                                        placeholder="z. B. Berlin oder Remote"
                                        value={data.location}
                                        onChange={(e) =>
                                            setData("location", e.target.value)
                                        }
                                        required
                                    />

                                    {errors.location && (
                                        <p className="text-sm text-destructive">
                                            {errors.location}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="due_to">
                                        Bewerbungsfrist
                                    </Label>

                                    <Input
                                        id="due_to"
                                        type="date"
                                        value={data.due_to}
                                        onChange={(e) =>
                                            setData("due_to", e.target.value)
                                        }
                                        required
                                    />

                                    {errors.due_to && (
                                        <p className="text-sm text-destructive">
                                            {errors.due_to}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
                                <Button
                                    type="button"
                                    variant="outline"
                                >
                                    <Link href="/my-jobs">
                                        Abbrechen
                                    </Link>
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                >
                                    {processing
                                        ? "Wird erstellt..."
                                        : "Stellenanzeige erstellen"}
                                </Button>
                            </div>

                        </form>
                    </CardContent>
                </Card>
            </div>
        </AuthLayout>
    );
}
