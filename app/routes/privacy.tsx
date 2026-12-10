import { Brand } from "~/components/brand";
import { ThemePicker } from "~/components/theme";

const supportEmail = "andresalattino@gmail.com";
const controllerName = "Andres Salattino";
const controllerAddress = "Las Heras 418, Mendoza, Argentina";

export const meta = () => [{ title: "Política de privacidad · Flujario" }];

export default function PrivacyPage() {
  return (
    <div className="privacy-page container">
      <a href="#principal" className="skip-link">
        Ir al contenido
      </a>
      <header>
        <Brand compact />
        <ThemePicker />
      </header>
      <main id="principal">
        <article>
          <h1>Política de privacidad</h1>
          <p>Flujario te permite registrar y consultar tus finanzas personales.</p>
          <section>
            <h2>Responsable de los datos</h2>
            <p>{controllerName} es responsable del tratamiento de los datos de Flujario.</p>
            <p>Domicilio de contacto en {controllerAddress}.</p>
          </section>

          <section>
            <h2>Cuenta y acceso con Google</h2>
            <p>
              Clerk gestiona el registro, el inicio de sesión y la recuperación de la cuenta.
              Flujario usa el identificador de tu cuenta de Clerk para asociar tus registros a tu
              espacio privado.
            </p>
            <p>
              Si elegís entrar con Google, Clerk recibe tu identificador de Google, tu correo y
              datos básicos de perfil que Google proporciona, como nombre y foto. Esos datos se usan
              para identificarte y permitirte iniciar sesión. También podés registrarte con correo y
              contraseña.
            </p>
          </section>

          <section>
            <h2>Movimientos, pagos y archivos</h2>
            <p>
              Guardamos los datos que decidís registrar, como saldos, ingresos, gastos, categorías,
              vencimientos y ajustes. Se usan para mostrar tus movimientos, calcular tus saldos y
              preparar tus estadísticas. Podés usar la cuenta sin cargar esos datos.
            </p>
            <p>
              Los PDF, CSV y Excel que elegís importar se leen en tu navegador. El servidor recibe
              los movimientos y desgloses que confirmás junto con información sobre la importación,
              como la entidad, el formato y la moneda. Los archivos originales y sus contraseñas
              quedan en tu dispositivo.
            </p>
          </section>

          <section>
            <h2>Asistente de IA</h2>
            <p>
              Si enviás una pregunta libre al asistente, Cloudflare Workers AI procesa el texto de
              esa pregunta y, si están disponibles, hasta dos preguntas anteriores. Flujario usa el
              resultado para elegir qué consulta realizar y calcula las cifras en su servidor. Los
              registros de la cuenta se consultan por separado. Si escribís datos personales en una
              pregunta, ese texto forma parte del envío.
            </p>
            <p>
              Para controlar el uso y los reintentos, Flujario guarda datos como la fecha, el
              estado, el resultado estructurado de la interpretación y el consumo de la consulta.
            </p>
          </section>

          <section>
            <h2>Servicios que intervienen</h2>
            <p>
              Cloudflare aloja la aplicación y la base de datos. Clerk procesa la identidad y la
              sesión. Estos servicios pueden procesar datos fuera de Argentina y registrar
              información técnica, como la dirección IP y datos del navegador, para prestar y
              proteger el servicio.
            </p>
            <p>
              Al abrir un gráfico o una tabla de mercados de TradingView, tu navegador se comunica
              con ese servicio para cargar el contenido. Tu navegador también conserva preferencias
              del sitio, como el tema visual, y usa cookies para mantener la sesión.
            </p>
          </section>

          <section>
            <h2>Consultas y derechos sobre tus datos</h2>
            <p>
              Podés pedir acceso, rectificación, actualización o supresión de tus datos escribiendo
              a{" "}
              <a className="text-link" href={`mailto:${supportEmail}`}>
                {supportEmail}
              </a>
              . Para proteger tu información, podremos pedirte que acredites tu identidad.
            </p>
            <p>
              También podés consultar a la{" "}
              <a
                className="text-link"
                href="https://www.argentina.gob.ar/aaip/datospersonales/derechos"
              >
                Agencia de Acceso a la Información Pública
              </a>{" "}
              sobre tus derechos en Argentina.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
