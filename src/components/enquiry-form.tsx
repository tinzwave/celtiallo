"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { allHomes, homeLabel } from "@/lib/estates";
import { site, whatsappLink } from "@/lib/site";

export function EnquiryForm() {
  const wanted = useSearchParams().get("home") ?? "";
  const [status, setStatus] = useState("");

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const home = allHomes.find((h) => h.id === data.get("home"));
    const text = [
      `Hello Celtiallo, my name is ${data.get("name")}.`,
      home ? `I'm interested in ${home.estate.name}: ${homeLabel(home)}, ${home.sqm} sqm.` : "",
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
      <div className="sm:col-span-2">
        <label className="label" htmlFor="home">Which home?</label>
        <select id="home" name="home" className="field" defaultValue={wanted} key={wanted}>
          <option value="">I&rsquo;m not sure yet</option>
          {allHomes.map((h) => <option key={h.id} value={h.id}>{h.estate.name}: {homeLabel(h)}, {h.sqm} sqm</option>)}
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
