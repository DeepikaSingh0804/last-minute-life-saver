import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function CalendarRedirectPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    redirect("/signup");
  } else {
    redirect("/dashboard?tab=calendar");
  }
}
