"use client";

import { useState, type FormEvent } from "react";
import { errorMessage, resetPassword, signIn, signUp } from "@/lib/account";

type Mode = "in" | "up" | "reset";

const words: Record<Mode, { title: string; submit: string }> = {
  in: { title: "Нэвтрэх", submit: "Нэвтрэх" },
  up: { title: "Бүртгүүлэх", submit: "Бүртгүүлэх" },
  reset: { title: "Нууц үг сэргээх", submit: "Холбоос авах" },
};

const field = "mt-2 block min-h-12 w-full rounded-xl border border-edge bg-white px-4";
const link = "inline-flex min-h-11 items-center underline underline-offset-4 hover:no-underline";

export function AccountForm({ embedded = false }: { embedded?: boolean }) {
  const Title = embedded ? "h2" : "h1";
  const [mode, setMode] = useState<Mode>("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const go = (next: Mode) => {
    setMode(next);
    setError("");
    setSent(false);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setSent(false);
    try {
      if (mode === "up") await signUp(email, password);
      else if (mode === "in") await signIn(email, password);
      else {
        await resetPassword(email);
        setSent(true);
      }
    } catch (reason) {
      setError(errorMessage(reason));
    }
    setBusy(false);
  };

  return (
    <div className="max-w-md">
      <Title className={embedded ? "text-2xl font-bold" : "text-display"}>{words[mode].title}</Title>
      <p className="mt-4 text-muted">
        {mode === "reset"
          ? "Имэйлээ бичвэл шинэ нууц үг тохируулах холбоос илгээнэ."
          : "Үзсэн хичээл тань бүртгэлд хадгалагдаж, аль ч төхөөрөмж дээр харагдана."}
      </p>
      <form onSubmit={submit} className="mt-8 grid gap-5">
        <label className="font-bold">
          Имэйл
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={field}
          />
        </label>
        {mode !== "reset" && (
          <label className="font-bold">
            Нууц үг
            <input
              key={mode}
              type="password"
              required
              minLength={mode === "up" ? 8 : undefined}
              autoComplete={mode === "up" ? "new-password" : "current-password"}
              aria-describedby={mode === "up" ? "password-hint" : undefined}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={field}
            />
            {mode === "up" && (
              <span id="password-hint" className="mt-2 block text-sm font-normal text-muted">
                8-аас доошгүй тэмдэгт
              </span>
            )}
          </label>
        )}
        <p role="alert" className="text-bad empty:hidden">
          {error}
        </p>
        <p role="status" className="empty:hidden">
          {sent && "Энэ имэйл бүртгэлтэй бол холбоос очно. Спам хавтсаа ч шалгаарай."}
        </p>
        <button
          type="submit"
          disabled={busy}
          className="button disabled:cursor-default disabled:opacity-60"
        >
          {busy ? "Түр хүлээнэ үү" : words[mode].submit}
        </button>
      </form>
      <div className="mt-5 flex flex-wrap gap-x-6">
        {mode === "in" ? (
          <>
            <button type="button" onClick={() => go("up")} className={link}>
              Шинээр бүртгүүлэх
            </button>
            <button type="button" onClick={() => go("reset")} className={link}>
              Нууц үгээ мартсан
            </button>
          </>
        ) : (
          <button type="button" onClick={() => go("in")} className={link}>
            Нэвтрэх хэсэг рүү буцах
          </button>
        )}
      </div>
    </div>
  );
}
