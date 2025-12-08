"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema } from "@/app/schema";
import type * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Eye,
  EyeOff,
  Github,
  Loader2,
  LockKeyhole,
  MailIcon,
  User2,
} from "lucide-react";
import Image from "next/image";
import { signInWithProvider, signUpFn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Activity, useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-actions";

export default function SignUp() {
  const router = useRouter();
  const { data: session } = useSession();
  if (session) router.replace("/");

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      policy: false,
    },
  });

  const [visible, setVisible] = useState<boolean>(false);

  async function onSubmit(data: z.infer<typeof signUpSchema>) {
    const { name, email, password } = data;

    if (!name || !email || !password)
      throw new Error(
        "Les champs Nom complet, email et mot de passe sont obligatoires",
      );

    try {
      const result = await signUpFn(email, password, name);
      if (result.error?.message) {
        toast("Tentative de création de compte échouée", {
          description: result.error.message,
          dismissible: true,
        });
      } else {
        toast.success("Création de compte réussie", {
          description: `Bienvenue ${
            result.data?.user.name || result.data?.user.email
          }`,
          dismissible: true,
        });
        router.push("/auth/verify-email");
      }
    } catch (error) {
      console.error(error);
      toast("Une erreur est survenue lors de la création du compte", {
        description: error instanceof Error ? error.message : "Erreur inconnue",
        dismissible: true,
      });
    }
  }

  return (
    <Card className="border border-accent-foreground max-md:w-full bg-background">
      <CardTitle className="text-2xl md:text-4xl px-2 ">
        Créer votre compte
      </CardTitle>
      <CardDescription className="md:text-base -translate-y-4 max-md:-translate-y-5 px-2">
        Commencez votre expérience avec Flowin
      </CardDescription>
      <CardContent className="px-2 max-md:py-0 -translate-y-3">
        <section
          className="flex flex-col gap-2"
          aria-label="Google and Github authentication"
        >
          <Button
            className="relative w-full"
            onClick={() => signInWithProvider("google")}
          >
            <Image
              src="/google-icon-logo-svgrepo-com.svg"
              width={20}
              height={20}
              alt="google logo"
              className="absolute left-3"
            />
            Continuer avec Google
          </Button>
          <Button
            className="relative"
            onClick={() => signInWithProvider("github")}
          >
            <Github className="absolute left-3" /> Continuer avec Github
          </Button>
        </section>
        <section
          className="flex gap-2 my-4 max-md:my-3 items-center"
          aria-label="separateur"
        >
          <Separator className="shrink" />
          or
          <Separator className="shrink" />
        </section>
        <form id="sign-up-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="sign-up-form">Nom complet</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="sign-up-form"
                      type="text"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. Sarah Miller"
                    />
                    <InputGroupAddon align="inline-start">
                      <User2 />
                    </InputGroupAddon>
                  </InputGroup>
                  <Activity mode={fieldState.invalid ? "visible" : "hidden"}>
                    <FieldError errors={[fieldState.error]} />
                  </Activity>
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="sign-up-form">Adresse e-mail</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="sign-up-form"
                      type="email"
                      aria-invalid={fieldState.invalid}
                      placeholder="name@company.com"
                    />
                    <InputGroupAddon align="inline-start">
                      <MailIcon />
                    </InputGroupAddon>
                  </InputGroup>
                  <Activity mode={fieldState.invalid ? "visible" : "hidden"}>
                    <FieldError errors={[fieldState.error]} />
                  </Activity>
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="sign-up-form">Mot de passe</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="sign-up-form"
                      type={visible ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      placeholder="Devrais contenir au moins 8 caractères"
                    />
                    <InputGroupAddon align="inline-start">
                      <LockKeyhole />
                    </InputGroupAddon>
                    <InputGroupButton
                      variant="ghost"
                      className="mr-1"
                      onClick={() => setVisible(!visible)}
                    >
                      {visible ? <Eye /> : <EyeOff />}
                    </InputGroupButton>
                  </InputGroup>
                  <Activity mode={fieldState.invalid ? "visible" : "hidden"}>
                    <FieldError errors={[fieldState.error]} />
                  </Activity>
                </Field>
              )}
            />
            <Controller
              name="policy"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <InputGroup className="border-none shadow-none">
                    <InputGroupInput
                      type="checkbox"
                      id="sign-up-form-c"
                      className="h-4 w-4 shrink-0"
                      onChange={(e) => field.onChange(e.target.checked)}
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                    />
                    <InputGroupText>
                      <Label
                        htmlFor="sign-up-form-c"
                        className="max-md:text-xs"
                      >
                        J'accepte les termes et conditions de l'application
                      </Label>
                    </InputGroupText>
                  </InputGroup>
                  <Activity mode={fieldState.invalid ? "visible" : "hidden"}>
                    <FieldError errors={[fieldState.error]} />
                  </Activity>
                </Field>
              )}
            />
            <Button
              type="submit"
              id="sign-up-form"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <p className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Création en cours
                </p>
              ) : (
                "Créer mon compte"
              )}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="max-md:flex max-md:flex-col">
        <p>Vous avez déjà un compte ?</p>
        <Link href="/auth/sign-in">
          <Button variant="link" className="text-xs font-light">
            connectez-vous
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
