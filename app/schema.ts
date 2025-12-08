import { z } from "zod";

export const signUpSchema = z.object({
  name: z
    .string()
    .min(2, "Ce champ est obligatoire et doit contenir au moins 2 caractères")
    .max(255, "Votre nom est trop long"),

  email: z
    .email("Veuillez insérer une adresse email valide")
    .max(255, "Votre adresse est trop longue")
    .regex(/@gmail\.com$/, "Veuillez entrer une adresse Gmail (@gmail.com)"),

  password: z
    .string()
    .min(8, "Votre mot de passe doit contenir au moins 8 caractères")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#^()_\-=+.,:'<>!%*?&])[A-Za-z\d@$#^()_\-=+.,:'<>!%*?&]{8,}$/,
      "Votre mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial",
    ),

  policy: z.boolean().refine((val) => val === true, {
    message: "Vous devez accepter la politique de confidentialité",
  }),
});

export const signInSchema = z.object({
  email: z
    .email("Veuillez insérer une adresse email valide")
    .max(255, "Votre adresse est trop longue")
    .regex(/@gmail\.com$/, "Veuillez entrer une adresse Gmail (@gmail.com)"),

  password: z
    .string()
    .min(8, "Votre mot de passe doit contenir au moins 8 caractères")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#^()_\-=+.,:'<>!%*?&])[A-Za-z\d@$#^()_\-=+.,:'<>!%*?&]{8,}$/,
      "Votre mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial",
    ),
});
