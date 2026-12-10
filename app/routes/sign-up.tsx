import { AuthPage } from "~/components/auth-page";
import { loadAuthPage } from "~/lib/auth.server";
import type { Route } from "./+types/sign-up";
export const meta = () => [{ title: "Crear cuenta · Flujario" }];
export const loader = loadAuthPage;
export default function SignUpPage({ loaderData }: Route.ComponentProps) {
  return <AuthPage enabled={loaderData.enabled} signup />;
}
