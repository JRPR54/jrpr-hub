import type { Metadata } from "next";
import { LoginForm } from "@/components/auth-forms";
import { isDemoMode } from "@/lib/mode";

export const metadata: Metadata = { title: "Entrar" };

export default function EntrarPage() {
  return (
    <section className="section">
      <div className="container auth-wrap">
        <LoginForm demo={isDemoMode()} />
      </div>
    </section>
  );
}
