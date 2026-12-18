import { Mail01Icon, LockPasswordIcon } from "hugeicons-react";
import { Input } from "@/shared/components/Input";

export function EmailField() {
  return (
    <Input label="البريد الإلكتروني" inputId="email" name="email" type="email"
      placeholder="name@example.com" autoComplete="email" required icon={<Mail01Icon size={18} />} />
  );
}

export function PasswordField({ newAccount = false }: { newAccount?: boolean }) {
  return (
    <Input label="كلمة المرور" inputId="password" name="password" type="password"
      autoComplete={newAccount ? "new-password" : "current-password"}
      placeholder="••••••••" required icon={<LockPasswordIcon size={18} />} />
  );
}
