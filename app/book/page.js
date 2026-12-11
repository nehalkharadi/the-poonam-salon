import { redirect } from "next/navigation";

export const metadata = {
  title: "Redirecting to Book Appointment",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LegacyBookRedirectPage({ searchParams }) {
  const params = await searchParams;
  const service = typeof params?.service === "string" ? params.service : "";
  const target = service
    ? `/book-appointment?service=${encodeURIComponent(service)}`
    : "/book-appointment";
  redirect(target);
}
