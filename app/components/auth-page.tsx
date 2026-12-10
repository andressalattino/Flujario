import { SignIn, SignUp, useAuth, useClerk } from "@clerk/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { Brand } from "./brand";
import { ThemePicker } from "./theme";
import { Button } from "./ui/button";
import { ArrowLeft, LockKeyhole } from "lucide-react";

function ClerkAuthForm({
  signup,
  showSessionChoices,
}: {
  signup: boolean;
  showSessionChoices: boolean;
}) {
  const { isSignedIn, sessionId } = useAuth();
  const clerk = useClerk();
  const [switching, setSwitching] = useState(false);
  const [switchError, setSwitchError] = useState(false);

  useEffect(() => {
    if (isSignedIn && !showSessionChoices) window.location.replace(clerk.buildUrlWithAuth("/app"));
  }, [clerk, isSignedIn, showSessionChoices]);

  if (switching) return <p role="status">Abriendo el selector de cuentas de Google…</p>;
  if (isSignedIn) {
    if (!showSessionChoices) return <p role="status">Abriendo tu panel de Flujario…</p>;
    return (
      <div className="auth-pending">
        <h2>Tu sesión está activa</h2>
        <div className="grid gap-3">
          <Button asChild>
            <Link reloadDocument to="/app">
              Ir a mi Resumen
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!clerk.loaded}
            onClick={() => {
              setSwitchError(false);
              setSwitching(true);
              void clerk.signOut({ sessionId, redirectUrl: "/ingresar-con-google" }).catch(() => {
                setSwitching(false);
                setSwitchError(true);
              });
            }}
          >
            Usar otra cuenta de Google
          </Button>
        </div>
        {switchError && (
          <p className="mt-3" role="alert">
            No pudimos cambiar de cuenta. Volvé a intentarlo.
          </p>
        )}
      </div>
    );
  }

  const fallback = (
    <div className="auth-pending">
      <h2>{signup ? "Creá tu cuenta en Flujario" : "Iniciá sesión en Flujario"}</h2>
      <p role="status">Podés continuar con Google mientras se carga el formulario de Clerk.</p>
      <Button asChild>
        <Link reloadDocument to="/ingresar-con-google">
          Continuar con Google
        </Link>
      </Button>
    </div>
  );
  // El adaptador de Clerk reenvía fallback al componente de React, aunque su tipo todavía lo omite.
  const clerkOptions = { fallback, oauthFlow: "redirect" as const };

  return signup ? (
    <SignUp {...clerkOptions} routing="path" path="/crear-cuenta" signInUrl="/iniciar-sesion" />
  ) : (
    <SignIn
      {...clerkOptions}
      routing="path"
      path="/iniciar-sesion"
      signUpUrl="/crear-cuenta"
      withSignUp
    />
  );
}

export function AuthPage({
  enabled,
  signup = false,
  showSessionChoices = false,
  children,
}: {
  enabled: boolean;
  signup?: boolean;
  showSessionChoices?: boolean;
  children?: ReactNode;
}) {
  return (
    <main className="auth-layout">
      <aside className="auth-aside">
        <Brand />
        <div>
          <p className="eyebrow">TU DINERO, CON PERSPECTIVA</p>
          <h1>
            Un poco de orden.
            <br />
            Mucha más claridad.
          </h1>
          <p>Lo que entra, lo que sale y lo que viene. Todo tiene su lugar en Flujario.</p>
        </div>
        <Link to="/" className="inline-flex items-center gap-2 text-sm">
          <ArrowLeft size={16} /> Volver al inicio
        </Link>
      </aside>
      <section className="auth-main">
        <div className="auth-theme">
          <ThemePicker />
        </div>
        <div className="grid min-w-0 justify-items-center gap-4">
          {enabled ? (
            (children ?? <ClerkAuthForm signup={signup} showSessionChoices={showSessionChoices} />)
          ) : (
            <div className="auth-pending">
              <LockKeyhole size={28} strokeWidth={1.2} />
              <h2>Tu espacio está en preparación.</h2>
              <p>
                El inicio de sesión todavía no está habilitado. Pronto vas a poder crear tu cuenta y
                organizar tus finanzas.
              </p>
              <Link to="/" className="text-link">
                Conocer Flujario ↗
              </Link>
            </div>
          )}
          <Link to="/privacidad" className="text-link text-sm">
            Política de privacidad
          </Link>
        </div>
      </section>
    </main>
  );
}
