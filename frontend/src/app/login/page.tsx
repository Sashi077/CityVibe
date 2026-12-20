import type { Metadata } from "next";
import { AuthPanel } from "@/components/AuthPanel";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in or create a CITYVIBE account.",
};

export default function LoginPage() {
  return <AuthPanel />;
}
