/** Logo-first opening. Pure CSS, so it always clears even without JavaScript. */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <i /><i /><i /><i />
      <div className="intro-logo">
        <b /><b /><b /><b />
        {/* eslint-disable-next-line @next/next/no-img-element -- must paint immediately, no optimiser round trip */}
        <img src="/brand/word-white.png" alt="" width={1669} height={438} fetchPriority="high" />
      </div>
    </div>
  );
}
