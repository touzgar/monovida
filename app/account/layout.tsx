import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AccountSidebar from "./sidebar";
import Navbar from "@/components/navbar";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/login?callbackUrl=/account");

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#F2F1EE] dark:bg-[#0D0D0C] pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            <AccountSidebar user={session.user} />
            <main className="flex-1 min-w-0">{children}</main>
          </div>
        </div>
      </div>
    </>
  );
}
