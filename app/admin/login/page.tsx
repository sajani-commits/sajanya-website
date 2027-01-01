import { redirect } from "next/navigation";
import { LoginForm } from "@/components/LoginForm";
import { isAdmin } from "@/lib/auth";
import styles from "../admin.module.css";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className={styles.login}>
      <h1 className="display">Sign in</h1>
      <LoginForm />
    </main>
  );
}
