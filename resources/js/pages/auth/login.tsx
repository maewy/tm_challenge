
import PublicLayout from "@/layouts/PublicLayout";
import { useForm, Link, Head } from "@inertiajs/react";
import { FormEventHandler } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface LoginForm {
    email: string;
    password: string;
    remember: boolean;
}

interface LoginProps {
    status?: string;
}

export default function Login({ status }: LoginProps) {
    const { data, setData, post, processing, errors, reset } =
        useForm<LoginForm>({
            email: "",
            password: "",
            remember: false,
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post("/login", {
            onFinish: () => reset("password"),
        });
    };

    return (
        <PublicLayout>
            <Head title="Anmelden" />

            <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-12">
                <Card className="w-full max-w-md">
                    <CardHeader className="space-y-2 text-center">
                        <CardTitle className="text-2xl font-bold tracking-tight">
                            Willkommen zurück!
                        </CardTitle>

                        <CardDescription>
                            Melde dich an, um dein Unternehmen und deine
                            Stellenausschreibungen zu verwalten.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        {status && (
                            <div className="mb-4 text-sm font-medium text-green-600">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="email">
                                    E-Mail-Adresse
                                </Label>

                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@unternehmen.de"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    autoComplete="email"
                                    required
                                    autoFocus
                                />

                                {errors.email && (
                                    <p className="text-sm text-destructive">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">
                                    Passwort
                                </Label>

                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Dein Passwort"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    autoComplete="current-password"
                                    required
                                />

                                {errors.password && (
                                    <p className="text-sm text-destructive">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="remember"
                                    checked={data.remember}
                                    onCheckedChange={(checked) =>
                                        setData("remember", checked)
                                    }
                                />

                                <Label
                                    htmlFor="remember"
                                    className="text-sm font-normal"
                                >
                                    Angemeldet bleiben
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={processing}
                            >
                                {processing
                                    ? "Anmeldung läuft..."
                                    : "Anmelden"}
                            </Button>
                        </form>

                        <div className="mt-6 border-t pt-6 text-center text-sm text-muted-foreground">
                            Noch kein Konto?{" "}
                            <Link
                                href="/register"
                                className="font-medium text-primary hover:underline"
                            >
                                Jetzt registrieren
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </PublicLayout>
    );
}
