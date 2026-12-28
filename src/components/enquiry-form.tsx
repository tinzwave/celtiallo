"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { estates, interests } from "@/lib/estates";
import { site, whatsappLink } from "@/lib/site";

export function EnquiryForm() {
  const params = useSearchParams();
  const area = params.get("area") ?? "";
  const interest = params.get("interest") ?? "";
  const [status, setStatus] = useState("");

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const place = estates.find((x) => x.slug === data.get("area"))?.name;
    const what = String(data.get("interest") || "").toLowerCase();
    const text = [
      `Hello Celtiallo, my name is ${data.get("name")}.`,
      place || what ? `I'm interested in ${[what, place && `in ${place}`].filter(Boolean).join(" ")}.` : "",
      data.get("visit") ? "I'd like to arrange a site visit." : "",
      String(data.get("message") || ""),
      `My phone number: ${data.get("phone")}`,
    ].filter(Boolean).join("\n\n");

    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    if (via === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Enquiry from the website")}&body=${encodeURIComponent(text)}`;
      setStatus("Your email app should now be open with the message ready. Press send there to reach us.");
    } else {
      window.open(whatsappLink(text), "_blank", "noopener");
      setStatus("WhatsApp should now be open with your message ready. Press send there to reach us.");
    }
  };

  return (
    <form onSubmit={send} className="grid gap-5 rounded-soft bg-stone p-6 sm:grid-cols-2 sm:p-10">
      <div>
        <label className="label" htmlFor="name">Your name</label>
        <input id="name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label className="label" htmlFor="phone">Phone number</label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" className="field" />
      </div>
      <div>
        <label className="label" htmlFor="area">Which location?</label>
        <select id="area" name="area" className="field" defaultValue={area} key={area}>
          <option value="">I&rsquo;m not sure yet</option>
          {estates.map((x) => <option key={x.slug} value={x.slug}>{x.name}{x.offer ? ` (${x.offer.toLowerCase()})` : ""}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="interest">Looking for</label>
        <select id="interest" name="interest" className="field" defaultValue={interest} key={interest}>
          <option value="">Not sure yet</option>
          {interests.map((x) => <option key={x} value={x}>{x}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="message">Message (optional)</label>
        <textarea id="message" name="message" rows={4} className="field" />
      </div>
      <label className="flex min-h-11 items-center gap-3 sm:col-span-2">
        <input type="checkbox" name="visit" className="size-5 accent-ember" /> I&rsquo;d like to visit the site
      </label>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button className="btn btn-primary" value="whatsapp">Continue on WhatsApp</button>
        <button className="btn btn-line" value="email">Continue by email</button>
      </div>
      <p role="status" className="sm:col-span-2 empty:hidden">{status}</p>
    </form>
  );
}
