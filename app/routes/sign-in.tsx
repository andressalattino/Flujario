import { AuthPage } from "~/components/auth-page";
import { loadAuthPage } from "~/lib/auth.server";
import type { Route } from "./+types/sign-in";
export const meta = () => [{ title: "Iniciar sesión · Flujario" }];
export const loader = loadAuthPage;
export default function SignInPage({ loaderData }: Route.ComponentProps) {
  return <AuthPage enabled={loaderData.enabled} />;
}
