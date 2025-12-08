import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { requestPasswordReset, signIn, signOut, signUp } from "./auth-actions";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const signInWithProvider = async (provider: "github" | "google") => {
  await signIn.social({ provider });
};

export const signUpFn = async (
  email: string,
  password: string,
  name: string,
) => {
  const result = await signUp.email({
    email,
    password,
    name,
  });
  return result;
};

export const signInFn = async (email: string, password: string) => {
  const result = await signIn.email({ email, password, callbackURL: "/" });
  return result;
};

export const signOutFn = async () => {
  return signOut();
};

export const resetPasswordFn = async (email: string) => {
  const result = await requestPasswordReset({
    email,
    redirectTo: process.env.NEXT_PUBLIC_BASE_URL as string,
  });
  return result;
};
