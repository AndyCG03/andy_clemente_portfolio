import Link from "next/link";
import "./globals.css";
export default function NotFound() {
  return (
    <html lang="es">
      <body>
        <main className="wrap blockC">
          <h1>404</h1>
          <Link href="/es">Volver a Andy Clemente</Link> ·{" "}
          <Link href="/">English</Link>
        </main>
      </body>
    </html>
  );
}
