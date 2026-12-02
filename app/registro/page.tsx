import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth-forms";

export const metadata: Metadata = { title: "Crear personaje" };

export default function RegistroPage() {
  return (
    <section className="section">
      <div className="container auth-wrap">
        <RegisterForm />
      </div>
    </section>
  );
}
