
import PublicLayout from "@/layouts/PublicLayout";
import { useForm, Link, Head } from "@inertiajs/react";
import { FormEventHandler } from "react";
import Company from "@/types/company";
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
import {
    Field,
    FieldDescription,
    FieldLabel,
} from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea";

interface Props {
    companies: Company[];
}

interface RegisterForm {
    username: string;
    first_name?: string;
    last_name?: string;
    profile?: string;
    email: string;
    password: string;
    password_confirmation: string;

    create_company: boolean;
    company_id: string;

    company_name: string;
    company_profile?: string;

    street: string;
    street_number: string;
    postal_code: string;
    city: string;
}

export default function Register({companies}: Props) {
    const { data, setData, post, processing, errors } = useForm({
        username: "",
        first_name: "",
        last_name: "",
        profile: "",
        email: "",
        password: "",
        password_confirmation: "",

        create_company: true,
        company_id: "",

        company_name: "",
        company_profile: "",

        street: "",
        street_number: "",
        postal_code: "",
        city: "",
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post("/register");
    };

    return (
        <PublicLayout>
            <Head title="Registrieren" />

            <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10 sm:px-6 sm:py-12">
                <Card className="w-full max-w-lg shadow-sm">
                    <CardHeader className="space-y-1.5 text-center">
                        <CardTitle className="text-2xl font-bold tracking-tight">
                            Konto erstellen
                        </CardTitle>

                        <CardDescription className="text-sm">
                            Registriere dich, um loszulegen und dein Profil zu
                            verwalten.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={submit} className="space-y-5">
                            <div className="space-y-1.5">
                                <Label htmlFor="username">Benutzername</Label>

                                <Input
                                    id="username"
                                    type="text"
                                    placeholder="max.mustermann"
                                    value={data.username}
                                    onChange={(e) =>
                                        setData("username", e.target.value)
                                    }
                                    autoComplete="username"
                                    aria-invalid={Boolean(errors.username)}
                                    required
                                    autoFocus
                                />

                                {errors.username && (
                                    <p className="text-xs font-medium text-destructive">
                                        {errors.username}
                                    </p>
                                )}
                            </div>

                            {/* First & Last Name */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="first_name">Vorname</Label>

                                    <Input
                                        id="first_name"
                                        type="text"
                                        placeholder="Max"
                                        value={data.first_name}
                                        onChange={(e) =>
                                            setData("first_name", e.target.value)
                                        }
                                        autoComplete="given-name"
                                        aria-invalid={Boolean(errors.first_name)}
                                    />

                                    {errors.first_name && (
                                        <p className="text-xs font-medium text-destructive">
                                            {errors.first_name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="last_name">Nachname</Label>

                                    <Input
                                        id="last_name"
                                        type="text"
                                        placeholder="Mustermann"
                                        value={data.last_name}
                                        onChange={(e) =>
                                            setData("last_name", e.target.value)
                                        }
                                        autoComplete="family-name"
                                        aria-invalid={Boolean(errors.last_name)}
                                    />

                                    {errors.last_name && (
                                        <p className="text-xs font-medium text-destructive">
                                            {errors.last_name}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* User Profile */}
                            <div className="space-y-1.5">
                                <Field>
                                    <FieldLabel htmlFor="profile">Profil</FieldLabel>
                                    <Textarea
                                        id="profile"
                                        placeholder="Kurze Vorstellung zu dir, deiner Rolle oder deinen Schwerpunkten..."
                                        value={data.profile ?? ""}
                                        onChange={(e) =>
                                            setData("profile", e.target.value)
                                        }
                                        aria-invalid={Boolean(errors.profile)}
                                    />
                                </Field>

                                {errors.profile && (
                                    <p className="text-xs font-medium text-destructive">
                                        {errors.profile}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="email">E-Mail-Adresse</Label>

                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@unternehmen.de"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    autoComplete="email"
                                    aria-invalid={Boolean(errors.email)}
                                    required
                                />

                                {errors.email && (
                                    <p className="text-xs font-medium text-destructive">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="password">Passwort</Label>

                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Mind. 8 Zeichen"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                        autoComplete="new-password"
                                        aria-invalid={Boolean(errors.password)}
                                        required
                                    />

                                    {errors.password && (
                                        <p className="text-xs font-medium text-destructive">
                                            {errors.password}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="password_confirmation">
                                        Passwort bestätigen
                                    </Label>

                                    <Input
                                        id="password_confirmation"
                                        type="password"
                                        placeholder="Passwort wiederholen"
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData(
                                                "password_confirmation",
                                                e.target.value
                                            )
                                        }
                                        autoComplete="new-password"
                                        aria-invalid={Boolean(
                                            errors.password_confirmation
                                        )}
                                        required
                                    />

                                    {errors.password_confirmation && (
                                        <p className="text-xs font-medium text-destructive">
                                            {errors.password_confirmation}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5 pt-1">
                                <Checkbox
                                    id="is_company"
                                    checked={data.create_company}
                                    onCheckedChange={(checked) =>
                                        setData("create_company", Boolean(checked))
                                    }
                                    className="mt-0.5"
                                />

                                <Label
                                    htmlFor="is_company"
                                    className="cursor-pointer text-sm leading-snug font-normal"
                                >
                                    Als neues Unternehmen registrieren
                                    (Stellenanzeigen verwalten)
                                </Label>
                            </div>

                            {data.create_company && (
                                <div className="space-y-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
                                    <h3 className="text-sm font-semibold tracking-tight">
                                        Unternehmensinformationen
                                    </h3>

                                    {/* Company name */}
                                    <div className="space-y-1.5">
                                        <Label htmlFor="company_name">
                                            Unternehmensname
                                        </Label>

                                        <Input
                                            id="company_name"
                                            type="text"
                                            placeholder="Muster GmbH"
                                            value={data.company_name}
                                            onChange={(e) =>
                                                setData(
                                                    "company_name",
                                                    e.target.value
                                                )
                                            }
                                            autoComplete="organization"
                                            aria-invalid={Boolean(
                                                errors.company_name
                                            )}
                                            required={data.create_company}
                                        />

                                        {errors.company_name && (
                                            <p className="text-xs font-medium text-destructive">
                                                {errors.company_name}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor="company_profile">
                                            Unternehmensbeschreibung{" "}
                                            <span className="font-normal text-muted-foreground">
                                            (optional)
                                        </span>
                                        </Label>

                                        <Textarea
                                            id="company_profile"
                                            placeholder="Beschreibe euer Unternehmen, eure Branche und was euch als Arbeitgeber ausmacht..."
                                            value={data.company_profile ?? ""}
                                            onChange={(e) =>
                                                setData(
                                                    "company_profile",
                                                    e.target.value
                                                )
                                            }
                                            aria-invalid={Boolean(
                                                errors.company_profile
                                            )}
                                        />

                                        {errors.company_profile && (
                                            <p className="text-xs font-medium text-destructive">
                                                {errors.company_profile}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-3 pt-1">
                                        <h4 className="text-sm font-medium text-muted-foreground">
                                            Unternehmensadresse
                                        </h4>

                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                                            <div className="space-y-1.5 sm:col-span-3">
                                                <Label htmlFor="street">
                                                    Straße
                                                </Label>

                                                <Input
                                                    id="street"
                                                    type="text"
                                                    placeholder="Musterstraße"
                                                    value={data.street}
                                                    onChange={(e) =>
                                                        setData(
                                                            "street",
                                                            e.target.value
                                                        )
                                                    }
                                                    autoComplete="address-line1"
                                                    aria-invalid={Boolean(
                                                        errors.street
                                                    )}
                                                    required={data.create_company}
                                                />

                                                {errors.street && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.street}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-1.5">
                                                <Label htmlFor="street_number">
                                                    Hausnr.
                                                </Label>

                                                <Input
                                                    id="street_number"
                                                    type="text"
                                                    placeholder="12a"
                                                    value={data.street_number}
                                                    onChange={(e) =>
                                                        setData(
                                                            "street_number",
                                                            e.target.value
                                                        )
                                                    }
                                                    aria-invalid={Boolean(
                                                        errors.street_number
                                                    )}
                                                    required={data.create_company}
                                                />

                                                {errors.street_number && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.street_number}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                            <div className="space-y-1.5">
                                                <Label htmlFor="postal_code">
                                                    PLZ
                                                </Label>

                                                <Input
                                                    id="postal_code"
                                                    type="text"
                                                    placeholder="10115"
                                                    value={data.postal_code}
                                                    onChange={(e) =>
                                                        setData(
                                                            "postal_code",
                                                            e.target.value
                                                        )
                                                    }
                                                    autoComplete="postal-code"
                                                    aria-invalid={Boolean(
                                                        errors.postal_code
                                                    )}
                                                    required={data.create_company}
                                                />

                                                {errors.postal_code && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.postal_code}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-1.5 sm:col-span-2">
                                                <Label htmlFor="city">Stadt</Label>

                                                <Input
                                                    id="city"
                                                    type="text"
                                                    placeholder="Berlin"
                                                    value={data.city}
                                                    onChange={(e) =>
                                                        setData(
                                                            "city",
                                                            e.target.value
                                                        )
                                                    }
                                                    autoComplete="address-level2"
                                                    aria-invalid={Boolean(
                                                        errors.city
                                                    )}
                                                    required={data.create_company}
                                                />

                                                {errors.city && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.city}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={processing}
                            >
                                {processing
                                    ? "Registrierung läuft..."
                                    : "Registrieren"}
                            </Button>
                        </form>

                        <div className="mt-6 border-t pt-5 text-center text-sm text-muted-foreground">
                            Bereits ein Konto?{" "}
                            <Link
                                href="/login"
                                className="font-medium text-primary hover:underline"
                            >
                                Jetzt anmelden
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </PublicLayout>
    );
}
