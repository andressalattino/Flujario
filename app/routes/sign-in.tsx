import { AuthPage } from "~/components/auth-page";
import { authConfigured, loadAuthPage } from "~/lib/auth.server";
import type { Route } from "./+types/sign-in";
export const meta = () => [{ title: "Iniciar sesión · Flujario" }];
export async function loader(args: Route.LoaderArgs) {
  if (args.params["*"]) return { ...(await loadAuthPage(args)), showSessionChoices: false };
  return { enabled: authConfigured(args), showSessionChoices: true };
}
export default function SignInPage({ loaderData }: Route.ComponentProps) {
  return (
    <AuthPage enabled={loaderData.enabled} showSessionChoices={loaderData.showSessionChoices} />
  );
}
