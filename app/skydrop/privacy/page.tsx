import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import styles from "../../privacy/page.module.scss";

// Política ESPECÍFICA del juego Skydrop Brigade (com.trenkit.skydrop), separada
// de la general de Trenkit (/privacy): Google Play compara la política con el
// formulario de seguridad de datos, y este juego no recoge ningún dato (no
// pide ni el permiso de Internet). Bilingüe porque la ficha de Play sale en
// español (por defecto) e inglés.

export const metadata: Metadata = {
  title: "Skydrop Brigade · Privacy Policy | Trenkit",
  description:
    "Privacy policy for Skydrop Brigade (com.trenkit.skydrop): a fully offline game that collects no data.",
};

export default function SkydropPrivacyPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <Section variant="gradient" className={styles.header}>
          <h1 style={{ color: "white" }}>Skydrop Brigade · Privacy Policy</h1>
          <p style={{ color: "rgba(255,255,255,0.9)" }}>
            Android · Android TV · com.trenkit.skydrop
            <br />
            Effective Date: December 11, 2026
          </p>
        </Section>

        <Section variant="light" className={styles.content}>
          <div className={styles.policyContent}>
            <h2>Español</h2>
            <p>
              Skydrop Brigade es un videojuego que funciona por completo sin
              conexión. Esta política explica qué información usa la app y cómo
              la trata.
            </p>

            <h3>Datos que recogemos</h3>
            <p>
              <strong>Ninguno.</strong> La app no recoge, no envía y no comparte
              datos personales ni de uso. No tiene cuentas de usuario, anuncios,
              analítica, compras dentro de la app ni SDK de terceros, y no
              solicita permiso de acceso a Internet.
            </p>

            <h3>Datos guardados en tu dispositivo</h3>
            <p>
              El juego guarda, solo en tu dispositivo, tu puntuación récord y el
              último mundo alcanzado, para ofrecerte «Continuar». Estos datos
              nunca salen del dispositivo. Puedes borrarlos desinstalando la app
              o borrando sus datos en{" "}
              <em>Ajustes → Aplicaciones → Skydrop Brigade → Almacenamiento</em>.
            </p>

            <h3>Copias de seguridad de Android</h3>
            <p>
              Si tienes activada la copia de seguridad de Google, Android puede
              incluir esos datos locales en tu copia de seguridad personal. Ese
              servicio lo gestiona Google bajo su propia política; Trenkit no
              tiene acceso a él.
            </p>

            <h3>Menores de edad</h3>
            <p>
              Como la app no recoge datos de nadie, tampoco recoge datos de
              menores.
            </p>

            <h3>Cambios en esta política</h3>
            <p>
              Si una versión futura cambiara el tratamiento de datos,
              actualizaremos esta página y su fecha antes de publicarla.
            </p>

            <h3>Contacto</h3>
            <p>
              <a href="mailto:wolcutor@gmail.com">wolcutor@gmail.com</a>
            </p>

            <h2>English</h2>
            <p>
              Skydrop Brigade is a video game that works completely offline.
              This policy explains what information the app uses and how it is
              handled.
            </p>

            <h3>Data we collect</h3>
            <p>
              <strong>None.</strong> The app does not collect, send or share any
              personal or usage data. It has no user accounts, ads, analytics,
              in-app purchases or third-party SDKs, and it does not request
              Internet access.
            </p>

            <h3>Data stored on your device</h3>
            <p>
              The game stores, on your device only, your high score and the last
              world reached, to offer &quot;Continue&quot;. This data never
              leaves the device. You can delete it by uninstalling the app or by
              clearing its data in{" "}
              <em>Settings → Apps → Skydrop Brigade → Storage</em>.
            </p>

            <h3>Android backups</h3>
            <p>
              If Google backup is enabled on your device, Android may include
              that local data in your personal backup. That service is run by
              Google under its own policy; Trenkit has no access to it.
            </p>

            <h3>Children</h3>
            <p>
              Since the app collects no data from anyone, it collects no data
              from children either.
            </p>

            <h3>Changes to this policy</h3>
            <p>
              If a future version changed how data is handled, we will update
              this page and its date before releasing it.
            </p>

            <h3>Contact</h3>
            <p>
              <a href="mailto:wolcutor@gmail.com">wolcutor@gmail.com</a>
            </p>

            <h2>Last Updated</h2>
            <p>December 11, 2026.</p>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
