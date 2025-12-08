"use client";

import { Controller, useForm } from "react-hook-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Info, Loader2, MailIcon } from "lucide-react";
import { resetPasswordFn } from "@/lib/utils";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Activity } from "react";
import { toast } from "sonner";
import Link from "next/link";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
} from "@/components/ui/item";

export default function ResetPassword() {
  const form = useForm<{ email: string }>({
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: { email: string }) {
    const { email } = data;

    if (!email) throw new Error("Le champ email est obligatoire");

    try {
      const result = await resetPasswordFn(email);
      if (result.error?.message) {
        toast("Tentative de réinitialisation échouée", {
          description: result.error.message,
          dismissible: true,
        });
      } else {
        toast.success("Opération reussie", {
          description: result.data?.message,
          dismissible: true,
        });
      }
    } catch (error) {
      console.error(error);
      throw new Error(
        "Une erreur est survenue lors de la tentative de réinitialisation",
      );
    }
  }

  return (
    <Card className="border border-accent-foreground max-md:w-full max-w-lg bg-background px-2">
      <CardTitle className="text-2xl md:text-4xl px-2 ">
        Vous avez oublié votre mot de passe ?
      </CardTitle>
      <CardDescription className="md:text-base px-2">
        Pas de problème, ça arrive. Renseignez votre adresse email et nous vous
        envoyons un lien de réinitialisation
      </CardDescription>
      <CardContent className="px-2 max-md:py-0 ">
        <form id="reset-password-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="reset-password-form">
                    Adresse e-mail
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="reset-password-form"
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
            <Button
              type="submit"
              size="lg"
              id="reset-password-form"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <p className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours
                </p>
              ) : (
                "Envoyer le lien"
              )}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col">
        <Item variant="outline" className="my-2">
          <ItemMedia variant="icon">
            <Info className="text-muted-foreground" />
          </ItemMedia>
          <ItemContent>
            <ItemDescription className="line-clamp-3">
              Note: Si vous vous connectez généralement avec un compte Google ou
              Github, vous n'avez pas besoin de réinitialiser votre mot de
              passe.
            </ItemDescription>
          </ItemContent>
        </Item>
        <Link href="/auth/sign-in">
          <Button variant="link" className="font-light">
            <ArrowLeft /> Revenir à la connexion
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
