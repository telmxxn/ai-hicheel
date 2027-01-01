"use client";

import { useCallback, useEffect, useState, type ComponentProps } from "react";
import { tugrug, type LessonContent } from "@/data/courses";
import { useAccount } from "@/lib/account";
import { forSale, isPaid, paidContent, startOrder, type Order } from "@/lib/payments";
import { AccountForm } from "./AccountForm";
import { LessonBody } from "./LessonBody";

type Props = Omit<ComponentProps<typeof LessonBody>, "content"> & { price: number; minutes: number };

type State =
  | { step: "loading" | "closed" | "failed" | "signed-out" | "buy" }
  | { step: "pay"; order: Order }
  | { step: "open"; content: LessonContent };

export function PaidLesson({ price, minutes, ...lesson }: Props) {
  const { id } = lesson;
  const account = useAccount();
  const user = account.status === "in" ? account.email : account.status;
  const [state, setState] = useState<State>({ step: "loading" });
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (): Promise<State> => {
    try {
      if (!(await forSale(id))) return { step: "closed" };
      if (user === "loading") return { step: "loading" };
      if (user === "out" || user === "off") return { step: "signed-out" };
      const content = await paidContent(id);
      return content ? { step: "open", content } : { step: "buy" };
    } catch (error) {
      console.error("Lesson not loaded", error);
      return { step: "failed" };
    }
  }, [id, user]);

  useEffect(() => {
    let current = true;
    load().then((next) => current && setState(next));
    return () => {
      current = false;
    };
  }, [load]);

  const buy = async () => {
    setBusy(true);
    try {
      const order = await startOrder(id);
      setState(order.paid ? await load() : { step: "pay", order });
    } catch (error) {
      console.error("Order not created", error);
      setState({ step: "failed" });
    }
    setBusy(false);
  };

  if (state.step === "open") return <LessonBody {...lesson} content={state.content} />;

  return (
    <>
      <p className="mt-5 text-lg">
        <strong>{tugrug(price)}</strong>, {minutes} минут. Тайлбар, жишээ, дадлага, шалгах асуулттай.
      </p>
      <div className="mt-8 rounded-2xl border border-line p-6 sm:p-8">
        {state.step === "loading" && <p role="status">Ачаалж байна</p>}
        {state.step === "closed" && (
          <>
            <h2 className="text-2xl font-bold">Төлбөр хараахан нээгдээгүй</h2>
            <p className="mt-2 text-muted">Хичээлийг бэлтгэж байна. Нээгдэхэд эндээс QPay-ээр төлж авна.</p>
          </>
        )}
        {state.step === "failed" && (
          <>
            <p role="alert">Төлбөрийн сервертэй холбогдож чадсангүй. Төлсөн бол дахин төлөх хэрэггүй.</p>
            <button
              type="button"
              className="pill mt-4"
              onClick={async () => {
                setState({ step: "loading" });
                setState(await load());
              }}
            >
              Дахин оролдох
            </button>
          </>
        )}
        {state.step === "signed-out" && (
          <>
            <p className="mb-6">Худалдаж авсан хичээл таны бүртгэлд хадгалагдана. Эхлээд нэвтэрнэ үү.</p>
            <AccountForm embedded />
          </>
        )}
        {state.step === "buy" && (
          <>
            <h2 className="text-2xl font-bold">Энэ хичээлийг авах</h2>
            <p className="mt-2 text-muted">Нэг удаа төлнө. Хичээл {user} бүртгэлд нээгдэнэ.</p>
            <button type="button" disabled={busy} onClick={buy} className="button mt-5 disabled:opacity-60">
              {busy ? "Түр хүлээнэ үү" : "QPay-ээр төлөх"}
            </button>
          </>
        )}
        {state.step === "pay" && <Pay order={state.order} onPaid={async () => setState(await load())} />}
      </div>
    </>
  );
}

function Pay({ order, onPaid }: { order: Order; onPaid: () => void }) {
  const [message, setMessage] = useState("");

  const check = useCallback(async () => {
    try {
      if (await isPaid(order.order)) return onPaid();
      setMessage("Төлбөр хараахан ороогүй байна.");
    } catch (error) {
      console.error("Payment not checked", error);
      setMessage("Төлбөрийг шалгаж чадсангүй. Дахин оролдоно уу.");
    }
  }, [order.order, onPaid]);

  // Back from the bank app is when the payment has usually arrived. QPay asks not to be polled often.
  useEffect(() => {
    const look = () => {
      if (document.visibilityState === "visible") check();
    };
    const timer = setInterval(look, 10_000);
    document.addEventListener("visibilitychange", look);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", look);
    };
  }, [check]);

  return (
    <>
      <h2 className="text-2xl font-bold">{tugrug(order.amount)} төлөх</h2>
      <div className="mt-5 grid items-start gap-6 sm:grid-cols-[13rem_1fr]">
        {/* eslint-disable-next-line @next/next/no-img-element -- made for this order, nothing to optimise */}
        <img src={`data:image/png;base64,${order.image}`} alt="QPay QR код" className="size-52 rounded-xl border border-line p-2" />
        <div>
          <p>Банкны аппаараа QR кодыг уншуулна. Утсаараа байгаа бол банкаа сонгоно.</p>
          <ul className="mt-4 flex flex-wrap gap-2 sm:hidden">
            {order.banks.map(({ name, link }) => (
              <li key={name}>
                <a href={link} className="pill">
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted">Төлмөгц хичээл өөрөө нээгдэнэ.</p>
          <button type="button" onClick={check} className="pill mt-4">
            Төлбөр шалгах
          </button>
          <p role="status" className="mt-3 text-sm text-muted">
            {message}
          </p>
        </div>
      </div>
    </>
  );
}
