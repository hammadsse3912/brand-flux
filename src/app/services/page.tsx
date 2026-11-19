import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-24">
      <h1 className="text-4xl font-semibold">Services</h1>
    </main>
  );
}
