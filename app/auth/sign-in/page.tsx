"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema } from "@/app/schema";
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
} from "lucide-react";
import Image from "next/image";
import { signInFn, signInWithProvider } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Activity, useState } from "react";
import { toast } from "sonner";
import { redirect, useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "@/lib/auth-actions";

export default function SignIn() {
  const router = useRouter();
  const { data: session } = useSession();
  if (session) router.replace("/");

  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [visible, setVisible] = useState<boolean>(false);

  async function onSubmit(data: z.infer<typeof signInSchema>) {
    const { email, password } = data;

    if (!email || !password)
      throw new Error("Les champs email et mot de passe sont obligatoires");

    try {
      const result = await signInFn(email, password);
      if (result.error?.message) {
        toast("Tentative de connexion échouée", {
          description: result.error.message,
          dismissible: true,
        });
      } else {
        toast.success("Connexion réussie", {
          description: `Bienvenue ${
            result.data?.user.name || result.data?.user.email
          }`,
          dismissible: true,
        });
        redirect("/");
      }
    } catch (error) {
      console.error(error);
      throw new Error(
        "Une erreur est survenue lors de la tentative de connexion",
      );
    }
  }

  return (
    <Card className="border border-accent-foreground max-md:w-full bg-background">
      <CardTitle className="text-2xl md:text-4xl px-2 ">
        Heureux de vous revoir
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
            Se connecter avec Google
          </Button>
          <Button
            className="relative"
            onClick={() => signInWithProvider("github")}
          >
            <Github className="absolute left-3" /> Se connecter avec Github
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
        <form id="sign-in-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="sign-in-form">Adresse e-mail</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="sign-in-form"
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
                  <FieldLabel htmlFor="sign-in-form">Mot de passe</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="sign-in-form"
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
            <FieldDescription className="flex justify-end mt-0!">
              <Link href="/auth/reset-password">
                <Button variant="link" className="text-xs font-light">
                  Mot de passe oublié ?
                </Button>
              </Link>
            </FieldDescription>
            <Button
              type="submit"
              id="sign-in-form"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <p className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Connexion en
                  cours
                </p>
              ) : (
                "Se connecter"
              )}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="max-md:flex max-md:flex-col">
        <p>Vous n'avez pas de compte ?</p>
        <Link href="/auth/sign-up">
          <Button variant="link" className="text-xs font-light">
            Inscrivez-vous
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
