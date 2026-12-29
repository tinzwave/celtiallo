"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { menus, type Panel as PanelData } from "@/lib/menu";
import { site, whatsappLink } from "@/lib/site";

const hello = whatsappLink("Hello Celtiallo, I'd like to ask about your estates.");

const isMouse = (e: PointerEvent) => e.pointerType === "mouse";

export function Header() {
  const path = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [section, setSection] = useState("");
  const [menu, setMenu] = useState("");
  const [warm, setWarm] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // A short pause before switching lets the pointer travel diagonally into the panel.
  const plan = (next: string, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMenu(next), wait);
  };
  const close = () => {
    clearTimeout(timer.current);
    setMenu("");
    setDrawer(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(timer.current); };
  }, []);

  useEffect(() => {
    if (!drawer && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) document.getElementById(`toggle-${menu.slice(1)}`)?.focus();
      setMenu("");
      setDrawer(false);
    };
    if (drawer) document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [drawer, menu]);

  const current = (href: string) => (path.startsWith(href) ? "page" : undefined);

  return (
    <>
      <header
        onPointerEnter={(e) => { if (isMouse(e)) setWarm(true); }}
        onPointerLeave={(e) => { if (isMouse(e)) plan("", 220); }}
        onBlur={(e) => { if (menu && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(""); }}
        className={`fixed inset-x-0 top-0 z-50 text-plaster transition-[background-color,padding] duration-500 ease-lux ${menu ? "bg-ink" : scrolled && !drawer ? "bg-ink/90 backdrop-blur-md" : ""} ${scrolled && !drawer ? "py-3" : "py-5 lg:py-7"}`}
      >
        <div className="wrap flex items-center justify-between gap-6">
          <Link href="/" onClick={close} onPointerEnter={(e) => { if (isMouse(e)) plan("", 120); }} aria-label="Celtiallo home">
            <Image src="/brand/celtiallo-white.png" alt="Celtiallo. Classy homes, luxury living" width={1874} height={438} sizes="220px" preload className="h-auto w-40 sm:w-52" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-8">
            <ul className="flex items-center gap-5 xl:gap-7">
              {menus.map((m) => {
                const open = menu === m.href;
                return (
                  <li key={m.href} onPointerEnter={(e) => { if (isMouse(e)) plan(m.panel ? m.href : "", menu ? 110 : 60); }}>
                    <div className="flex items-center">
                      <Link href={m.href} onClick={close} aria-current={current(m.href)} className={`relative py-3 text-[0.9375rem] font-medium after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:bg-orange after:transition-transform after:duration-500 after:ease-lux aria-[current=page]:after:scale-x-100 ${open ? "after:origin-left after:scale-x-100" : "after:origin-right after:scale-x-0"}`}>
                        {m.label}
                      </Link>
                      {m.panel && <button id={`toggle-${m.href.slice(1)}`} type="button" aria-label={`${m.label} menu`} aria-expanded={open} aria-controls={`panel-${m.href.slice(1)}`} onClick={() => { clearTimeout(timer.current); setWarm(true); setMenu(open ? "" : m.href); }} className="grid h-11 w-6 cursor-pointer place-items-center">
                        <svg width="9" height="6" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={`transition-transform duration-500 ease-lux ${open ? "rotate-180" : ""}`}><path d="m1 1 5 5 5-5" /></svg>
                      </button>}
                    </div>
                    {m.panel && <Panel href={m.href} panel={m.panel} open={open} warm={warm} onGo={close} onStay={(e) => { if (isMouse(e)) clearTimeout(timer.current); }} />}
                  </li>
                );
              })}
            </ul>
            <a href={hello} target="_blank" rel="noopener" className="btn btn-primary hidden !min-h-12 !px-5 xl:inline-flex">Chat on WhatsApp</a>
          </nav>
          <button type="button" className="relative flex size-11 flex-col items-center justify-center gap-[7px] lg:hidden" aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer} aria-controls="menu" onClick={() => setDrawer(!drawer)}>
            <span className={`h-px w-7 bg-current transition-transform duration-500 ease-lux ${drawer ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-px w-7 bg-current transition-transform duration-500 ease-lux ${drawer ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      <div aria-hidden="true" onClick={close} className={`fixed inset-0 z-40 hidden bg-ink/60 transition-opacity duration-500 lg:block ${menu ? "opacity-100" : "pointer-events-none opacity-0"}`} />

      <div id="menu" inert={!drawer} className={`fixed inset-0 z-40 overflow-y-auto bg-ink text-plaster transition-[clip-path] duration-[900ms] ease-lux lg:hidden ${drawer ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]"}`}>
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between pt-28 pb-8">
          <ul>
            {menus.map((m, i) => {
              const open = section === m.href;
              return (
                <li key={m.href} className="border-b border-plaster/15">
                  <div style={{ transitionDelay: drawer ? `${150 + i * 60}ms` : "0ms" }} className={`flex items-center justify-between transition-[opacity,transform] duration-700 ease-lux ${drawer ? "" : "translate-y-6 opacity-0"}`}>
                    <Link href={m.href} aria-current={current(m.href)} onClick={close} className="grow py-2.5 font-serif text-[2.1rem] font-medium leading-tight aria-[current=page]:text-orange">{m.label}</Link>
                    {m.panel && <button type="button" aria-label={`${m.label} links`} aria-expanded={open} aria-controls={`sub-${m.href.slice(1)}`} onClick={() => setSection(open ? "" : m.href)} className="grid size-12 place-items-center">
                      <svg width="14" height="9" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" className={`transition-transform duration-500 ease-lux ${open ? "rotate-180" : ""}`}><path d="m1 1 5 5 5-5" /></svg>
                    </button>}
                  </div>
                  {m.panel && <div id={`sub-${m.href.slice(1)}`} inert={!open} className={`grid transition-[grid-template-rows] duration-500 ease-lux ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <ul className="overflow-hidden">
                      {m.panel.items.map((x) => <li key={x.href + x.label} className="last:pb-4"><MenuLink href={x.href} onGo={close} className="block py-2.5 leading-snug text-plaster/80">{x.label}</MenuLink></li>)}
                    </ul>
                  </div>}
                </li>
              );
            })}
          </ul>
          <div className="mt-8 grid gap-3">
            <a href={hello} target="_blank" rel="noopener" className="btn btn-primary">Chat on WhatsApp</a>
            <a href={site.phoneHref} className="btn btn-line">Call {site.phone}</a>
          </div>
        </nav>
      </div>
    </>
  );
}

function Panel({ href, panel, open, warm, onGo, onStay }: { href: string; panel: PanelData; open: boolean; warm: boolean; onGo: () => void; onStay: (e: PointerEvent) => void }) {
  const [shown, setShown] = useState(() => Math.max(0, panel.items.findIndex((x) => x.image)));
  return (
    <div id={`panel-${href.slice(1)}`} inert={!open} onPointerMove={onStay} className={`absolute inset-x-0 top-full max-h-[calc(100svh-6rem)] overflow-y-auto border-t border-plaster/15 bg-ink transition-[clip-path,visibility] ease-lux ${open ? "visible z-10 duration-700 [clip-path:inset(0)]" : "invisible duration-300 [clip-path:inset(0_0_100%_0)]"}`}>
      <div className="wrap grid grid-cols-[1fr_1.7fr_1.35fr] gap-10 py-12 xl:gap-16 xl:py-14">
        <div className="flex flex-col items-start justify-between gap-8">
          <p className="font-serif text-[1.9rem] leading-[1.1] font-medium xl:text-[2.3rem]">{panel.intro}</p>
          <Link href={href} onClick={onGo} className="link">{panel.all}</Link>
        </div>
        <ul className="-my-3">
          {panel.items.map((x, i) => (
            <li key={x.href + x.label} onPointerEnter={() => setShown(i)} onFocus={() => setShown(i)} style={{ transitionDelay: open ? `${90 + i * 45}ms` : "0ms" }} className={`border-b border-plaster/15 transition-[opacity,transform] duration-700 ease-lux last:border-0 ${open ? "" : "translate-y-4 opacity-0"}`}>
              <MenuLink href={x.href} onGo={onGo} className={`group/i flex items-baseline justify-between gap-6 ${panel.items.length > 6 ? "py-2" : "py-3.5"} transition-colors duration-300 hover:text-orange`}>
                <span className="font-serif text-[1.35rem] leading-[1.2] font-medium transition-transform duration-500 ease-lux group-hover/i:translate-x-2 xl:text-[1.5rem]">{x.label}</span>
                <span className="max-w-[16rem] shrink-0 text-right text-sm text-plaster/70">{x.note}</span>
              </MenuLink>
            </li>
          ))}
        </ul>
        <div className="relative grid min-h-72 place-items-center overflow-hidden rounded-soft bg-ink-2">
          <span className="grid grid-cols-2 gap-1.5" aria-hidden="true">{[0, 1, 2, 3].map((n) => <i key={n} className="size-6 bg-orange" />)}</span>
          {warm && panel.items.map((x, i) => x.image && (
            <Image key={x.href + x.label} src={x.image} alt="" fill sizes="(max-width: 1280px) 42vw, 34vw" loading="eager" className={`object-cover transition-[opacity,transform] duration-700 ease-lux ${i === shown ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MenuLink({ href, onGo, className, children }: { href: string; onGo: () => void; className: string; children: ReactNode }) {
  if (href.startsWith("/")) return <Link href={href} onClick={onGo} className={className}>{children}</Link>;
  const web = href.startsWith("http");
  return <a href={href} onClick={onGo} className={className} target={web ? "_blank" : undefined} rel={web ? "noopener" : undefined}>{children}</a>;
}
