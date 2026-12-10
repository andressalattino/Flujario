import { ClerkLoaded, HandleSSOCallback, useAuth, useClerk, useSignIn } from "@clerk/react-router";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthPage } from "~/components/auth-page";
import { loadAuthPage } from "~/lib/auth.server";
import type { Route } from "./+types/google-auth";

const startPath = "/ingresar-con-google";
const callbackPath = `${startPath}/volver`;

export const meta = () => [{ title: "Ingresar con Google · Flujario" }];

export async function loader(args: Route.LoaderArgs) {
  const { paso } = args.params;
  if (paso && paso !== "volver") throw new Response(null, { status: 404 });
  const { enabled } = await loadAuthPage(args);
  return { enabled, returning: paso === "volver" };
}

function GoogleFlow({
  returning,
  setFailed,
}: {
  returning: boolean;
  setFailed: (failed: boolean) => void;
}) {
  const clerk = useClerk();
  const { isLoaded, isSignedIn } = useAuth();
  const { signIn } = useSignIn();
  const navigate = useNavigate();
  const started = useRef(false);

  useEffect(() => {
    if (!isLoaded) return;
    if (isSignedIn) {
      window.location.replace(clerk.buildUrlWithAuth("/app"));
      return;
    }
    if (returning || started.current) return;
    started.current = true;
    void signIn
      .sso({
        strategy: "oauth_google",
        oidcPrompt: "select_account",
        redirectUrl: "/app",
        redirectCallbackUrl: callbackPath,
      })
      .then(
        ({ error }) => {
          if (error) setFailed(true);
        },
        () => setFailed(true),
      );
  }, [clerk, isLoaded, isSignedIn, returning, signIn, setFailed]);

  if (!isLoaded || isSignedIn || !returning) return null;
  return (
    <HandleSSOCallback
      navigateToApp={({ session, decorateUrl }) => {
        const destination = session?.currentTask ? "/iniciar-sesion" : "/app";
        window.location.replace(decorateUrl(destination));
      }}
      navigateToSignIn={() => void navigate("/iniciar-sesion", { replace: true })}
      navigateToSignUp={() => void navigate("/crear-cuenta", { replace: true })}
    />
  );
}

export default function GoogleAuthPage({ loaderData }: Route.ComponentProps) {
  const { enabled, returning } = loaderData;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const timeout = window.setTimeout(() => setFailed(true), 15_000);
    return () => window.clearTimeout(timeout);
  }, [enabled]);

  return (
    <AuthPage enabled={enabled}>
      <div className="auth-pending">
        <h2>{returning ? "Confirmando tu acceso" : "Ingresar con Google"}</h2>
        <p role="status">
          {failed
            ? "No pudimos completar el acceso con Google. Podés volver a intentarlo."
            : returning
              ? "Estamos preparando tu entrada a Flujario."
              : "Estamos abriendo el selector de cuentas de Google."}
        </p>
        <noscript>Activá JavaScript en tu navegador para continuar con Google.</noscript>
        {failed && (
          <Link reloadDocument to={startPath} className="text-link">
            Volver a intentar
          </Link>
        )}
        <Link to="/iniciar-sesion" className="text-link">
          Ver otras opciones de acceso
        </Link>
        <ClerkLoaded>
          <GoogleFlow returning={returning} setFailed={setFailed} />
        </ClerkLoaded>
      </div>
    </AuthPage>
  );
}
