import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
};

export default function TestimonialsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-24">
      <h1 className="text-4xl font-semibold">Testimonials</h1>
    </main>
  );
}
