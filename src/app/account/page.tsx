import type { Metadata } from "next";
import { AccountView } from "@/components/AccountView";

export const metadata: Metadata = { title: "Миний бүртгэл", robots: { index: false } };

export default function AccountPage() {
  return (
    <div className="shell min-h-[80svh] pt-36 pb-28">
      <AccountView />
    </div>
  );
}
