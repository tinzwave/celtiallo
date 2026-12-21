export type Block = { h: string } | { p: string } | { list: string[] } | { table: { head: string[]; rows: string[][] } };
export type Article = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  image: string;
  alt: string;
  position?: string;
  body: Block[];
  sources?: { label: string; href: string }[];
};

export const articlesDate = { label: "December 2026", iso: "2026-12-19" };

const agis = { label: "AGIS: processes and payment requirements", href: "https://www.agis.fcta.gov.ng/processes-and-payments-requirements/" };
const trust = { label: "Daily Trust: How to verify, acquire property in FCT (April 2024)", href: "https://dailytrust.com/how-to-verify-acquire-property-in-fct" };
const nagis = { label: "NAGIS: Right of Occupancy registration process", href: "https://nasarawastate.gov.ng/wp-content/uploads/2022/12/RofO-and-CofO-procedure.pdf" };

export const articles: Article[] = [
  {
    slug: "check-a-land-title-in-abuja",
    title: "How to check a land title in Abuja before you pay",
    summary: "A land registry search costs little next to a deposit. Here is who runs it, what to bring and what it tells you.",
    topic: "Title",
    image: "/images/signature/corner-dusk.jpg",
    alt: "A white residential building among palms at dusk",
    position: "60% 45%",
    body: [
      { p: "Every seller will tell you the papers are in order. A search at the land registry lets you check that for yourself, and it should happen before any money changes hands. That includes money paid to us." },
      { h: "Who keeps the record" },
      { p: "Land records for the Federal Capital Territory are held by the Abuja Geographic Information Systems agency, known as AGIS. A legal search there compares the seller’s claim with the official file." },
      { p: "Location matters around Karu, because the built-up area runs across the boundary between the FCT and Nasarawa State. Land on the Nasarawa side is handled by that state’s own agency, NAGIS, which has a service centre in Karu on the Abuja-Keffi Road. Ask which side a plot sits on before you decide where to search." },
      { h: "What to bring to AGIS" },
      { list: ["An application addressed to the Director of Land Administration", "The original title document, for sighting", "A valid form of identification", "Proof that the search fee has been paid"] },
      { p: "In December 2026, AGIS listed the fee as ₦10,000 for a private or individual file and ₦20,000 for a commercial or organisation file. It said results are usually ready within 24 hours, or three days at the latest. Check both before you go, because fees change." },
      { h: "What the result should answer" },
      { list: ["Is this plot registered?", "Does the name on the file match the person or company selling?", "Is the approved land use residential, commercial or mixed?", "Are there unpaid bills, such as ground rent?", "Is anything else recorded against the property, such as a mortgage?"] },
      { h: "Use your own lawyer" },
      { p: "Choose a property lawyer who works for you, not one recommended by the seller. Ask them to run the search, read the sale agreement and explain in writing anything that does not match." },
    ],
    sources: [agis, trust, nagis],
  },
  {
    slug: "r-of-o-and-c-of-o-explained",
    title: "R of O and C of O: what each one means for a buyer",
    summary: "Two documents with similar names that do different jobs. Know which one you are being shown.",
    topic: "Title",
    image: "/images/signature/facade.jpg",
    alt: "The planted white facade of Presidential View in daylight",
    position: "45% 50%",
    body: [
      { p: "Adverts for Abuja property often end with a set of letters: R of O, or C of O. They are not two names for the same thing, and the difference affects what you should ask next." },
      { h: "Right of Occupancy" },
      { p: "A Right of Occupancy comes first. It is in effect an offer of the land to the person it was allocated to, and it usually carries terms and charges to be settled. It can later be perfected into a Certificate of Occupancy." },
      { h: "Certificate of Occupancy" },
      { p: "A Certificate of Occupancy is the formal certificate issued once that process is complete. In the FCT, authority over land rests with the Minister. In a state, it rests with the Governor." },
      { p: "A C of O is strong evidence of title, but it does not put the land beyond dispute. A certificate can be forged, cancelled or tied up in a court case. Search the registry either way." },
      { h: "When the seller’s name is not on the paper" },
      { p: "Estate plots are often sold out of a larger piece of land held under one title. Ask to see that main title, then ask what you will receive for your own plot, who will prepare it and who pays for it." },
      { h: "Questions to put in writing" },
      { list: ["Whose name is on the title today?", "Does it cover the exact plot I am buying?", "Which document will I hold after I finish paying?", "Who pays the registration charges, and how much are they?"] },
      { p: "We state C of O for Kuje Phase 1 and Kabusa. For our other estates, ask us for the title documents and have your lawyer check them." },
    ],
    sources: [trust, agis],
  },
  {
    slug: "buying-a-home-in-abuja-from-abroad",
    title: "Buying a home in Abuja when you live abroad",
    summary: "Distance makes it easy to rely on photographs and promises. These six steps replace both with evidence.",
    topic: "Buying",
    image: "/images/signature/terrace-dusk.jpg",
    alt: "A poolside terrace with lit windows at dusk",
    position: "60% 50%",
    body: [
      { p: "Buying from London, Houston or Dubai is common. It can also go wrong quietly, because nobody is standing on the land. Work through these steps in order and do not let a deadline rush you past one." },
      { h: "1. Send someone to the plot" },
      { p: "Ask a relative, friend or independent surveyor to visit. They should confirm the exact location, the boundaries, the access road and what has been built so far. Join by video call so you can ask questions while they are there." },
      { h: "2. Hire your own lawyer" },
      { p: "Appoint a Nigerian property lawyer who has no connection to the seller. They should search the title, then read the agreement before you sign it." },
      { h: "3. Limit what your representative can sign" },
      { p: "If someone will sign for you, your lawyer can prepare a power of attorney. Keep it narrow: one property, named actions and an end date. Ask how it must be signed and certified in the country where you live." },
      { h: "4. Agree the full cost first" },
      { p: "Ask for one written list covering the price, what it includes, development levies, legal fees and registration charges. Ask directly whether you are paying for the land alone or for a finished home." },
      { h: "5. Pay in stages you can prove" },
      { p: "Pay into an account in the company’s name, never a personal one. Tie each payment to a written schedule and keep every receipt." },
      { h: "6. Finish the paperwork" },
      { p: "The last payment is not the end. Make sure the transfer documents are signed, and that the title is registered so a future search shows your interest." },
    ],
    sources: [trust, { label: "Legit.ng: How Nigerians in diaspora can safely buy property", href: "https://www.legit.ng/business-economy/money/1728027-how-nigerians-diaspora-safely-buy-property-nigeria-losing-money/" }],
  },
  {
    slug: "terrace-semi-detached-or-fully-detached",
    title: "Terrace, semi-detached or fully detached: which one suits you?",
    summary: "What you gain with each type, and what each one costs across our five estates.",
    topic: "Choosing",
    image: "/images/signature/gatehouse.jpg",
    alt: "The entrance to a row of Celtiallo terrace homes",
    position: "60% 60%",
    body: [
      { p: "The three names describe how many walls you share. That one detail affects your privacy, your outside space and your budget." },
      { table: { head: ["Type", "Shared walls", "Our listed sizes", "Our listed prices"], rows: [["Terrace duplex", "Usually two", "200 sqm", "₦2.5m to ₦12.5m"], ["Semi-detached duplex", "One", "350 sqm", "₦3.5m to ₦14.5m"], ["Fully detached duplex", "None", "400 to 450 sqm", "₦4.5m to ₦16.5m"]] } },
      { p: "Prices are from our October 2026 list. Confirm with us exactly what each price covers before you budget around it." },
      { h: "Choose a terrace if cost and upkeep come first" },
      { p: "A terrace needs the least land, so it is the lowest listed price in each of our duplex estates. There is less outside space to look after, which suits a first home or a place you visit a few times a year." },
      { h: "Choose semi-detached for a balance" },
      { p: "You share one wall and get light from three sides. On our lists it also moves you from three bedrooms to four." },
      { h: "Choose fully detached for privacy and room to change" },
      { p: "With no shared walls, you have space on every side for parking, a garden or a later extension, subject to estate rules and planning approval. You pay more at the start and have more to maintain." },
      { h: "What about a bungalow?" },
      { p: "Yelwa Karu is our single-storey estate. Living on one level suits older parents, young children and anyone who would rather not climb stairs. Sizes there run from 180 to 350 sqm." },
      { h: "Before you decide" },
      { p: "Stand in a finished example of each type if you can. Listen for the neighbours, look at where the cars go and count the steps from the gate to the kitchen." },
    ],
  },
  {
    slug: "what-to-look-for-on-a-site-visit",
    title: "What to look for when you visit a plot",
    summary: "A practical list for the day: what to bring, what to photograph and what to ask.",
    topic: "Buying",
    image: "/images/site-visit.jpg",
    alt: "Three people walking across open land below a rocky hill",
    body: [
      { p: "Brochures show a finished house in evening light. A site visit shows you the road, the slope and the neighbours. Give it an hour, and go in daylight." },
      { h: "On the way there" },
      { list: ["Time the journey from where you work, at the hour you would travel", "Note where the tarred road ends", "Ask how the road behaves in the rainy season"] },
      { h: "On the plot" },
      { list: ["Ask to be shown the survey beacons at each corner", "Compare the plot number and size with the site plan", "Look for low ground, water channels and signs of erosion", "Check how close power lines, streams and the road are"] },
      { h: "Around it" },
      { list: ["Is anyone living on, farming or building on the land?", "How many homes in the estate are occupied?", "Where do the nearest power and water supplies come from?", "Speak to a neighbour who has nothing to sell you"] },
      { h: "Before you leave" },
      { p: "Photograph all four corners and save the location on your phone. Send that location to your lawyer or surveyor, so the land you stood on can be matched with the land on the title." },
    ],
    sources: [trust],
  },
];
