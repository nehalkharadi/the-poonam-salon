import { redirect } from "next/navigation";

export default async function LegacyBookRedirectPage({ searchParams }) {
  const params = await searchParams;
  const service = typeof params?.service === "string" ? params.service : "";
  const target = service
    ? `/book-appointment?service=${encodeURIComponent(service)}`
    : "/book-appointment";
  redirect(target);
}
