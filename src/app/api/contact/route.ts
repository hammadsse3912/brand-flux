import { connection } from "next/server";
import { businessTypes, spendRanges } from "@/data/content";
import { siteConfig } from "@/config/site";

type Payload = {
  name?: string;
  email?: string;
  website?: string;
  businessType?: string;
  spend?: string;
  message?: string;
};

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  await connection();

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return Response.json({ error: "Send the form again." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const website = clean(body.website, 300);
  const businessType = clean(body.businessType, 80);
  const spend = clean(body.spend, 40);
  const message = clean(body.message, 4000);

  if (!name || !email || !message) {
    return Response.json({ error: "Name, email and a message are required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!businessTypes.includes(businessType as (typeof businessTypes)[number])) {
    return Response.json({ error: "Choose a business type." }, { status: 400 });
  }
  if (!spendRanges.includes(spend as (typeof spendRanges)[number])) {
    return Response.json({ error: "Choose a monthly ad spend." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "The form isn’t connected to email yet. Write to faisal@brandflux.io." },
      { status: 503 },
    );
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Website: ${website || "—"}`,
    `Business: ${businessType}`,
    `Monthly ad spend: ${spend}`,
    "",
    message,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM ?? "BrandFlux <website@brandflux.io>",
      to: [process.env.CONTACT_TO ?? siteConfig.email],
      reply_to: email,
      subject: `Free audit request from ${name}`,
      text,
    }),
  });

  if (!response.ok) {
    return Response.json(
      { error: "The message didn’t send. Email faisal@brandflux.io and I’ll reply from there." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
