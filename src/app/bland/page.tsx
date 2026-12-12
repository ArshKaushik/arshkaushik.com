import type { Metadata } from "next";
import { identity, heroTagline } from "@/lib/content";
import Hero from "./_components/Hero";
import CardSection from "./_components/CardSection";
import WhatIdBeDesigning from "./_components/WhatIdBeDesigning";
import WhyBland from "./_components/WhyBland";
import Closing from "./_components/Closing";
import BlandFooter from "./_components/BlandFooter";
import { hero } from "./_content/hero";
import { whatIdOwn } from "./_content/what-id-own";
import { whatIdBeDesigning } from "./_content/what-id-be-designing";
import { howIdWorkWithYou } from "./_content/how-id-work-with-you";
import { whatYoureLookingFor } from "./_content/what-youre-looking-for";
import { bonuses } from "./_content/bonuses";
import { whyBland } from "./_content/why-bland";
import { closing, footer } from "./_content/closing";

// /bland: an unlisted pitch page for Bland (Figma frame "bland", 1319:102608).
// Everything it uses lives in this folder; its visuals live in public/bland/.
// Folders starting with "_" are private in the App Router, so _components/,
// _content/ and _lib/ never become URLs of their own.
//
// This file is the only place content meets components: it imports each
// section's data from _content/ and passes it in, so every component just
// renders what it's given.
//
// Unlisted, not secret: nothing on the portfolio links here, it isn't in
// sitemap.ts or llms.txt, and this noindex keeps it out of search results.
// robots.txt is left alone on purpose, since a "Disallow: /bland" line there
// would publish the URL to anyone who reads it. The Sidebar hides itself on
// this route (see components/layout/Sidebar.tsx).
//
// Share card: its own image (public/bland/share-cover.png, 1200×630) and
// og:url, so a pasted /bland link previews and opens the pitch rather than
// the homepage. The title and description stay the portfolio's (same values
// as the root layout). openGraph and twitter are spelled out in full because
// a page's openGraph / twitter replace the layout's whole objects rather
// than merging into them. The alt text is the image's own words.
const title = `${identity.name} | ${identity.role}`;
const shareImage = {
    url: "/bland/share-cover.png",
    width: 1200,
    height: 630,
    alt: "Arsh Kaushik | Product Designer. I see Bland is hiring a Product Designer. Let me make your hiring decision a little easier.",
};

export const metadata: Metadata = {
    robots: { index: false, follow: false },
    openGraph: {
        type: "website",
        siteName: identity.name,
        url: "/bland",
        title,
        description: heroTagline,
        images: [shareImage],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description: heroTagline,
        images: [shareImage],
    },
};

export default function BlandPage() {
    return (
        // Full width, not 600px: card rows need to reach the screen's right
        // edge. The 600px column is applied inside each section (Column.tsx).
        // 40px on top and 24px between sections, as Figma's "main" frame;
        // the footer brings its own 40px at the bottom.
        // leading-[1.25] replaces the site-wide 1.5. It's what Figma's "Auto"
        // line height works out to for Geist here (32px text → 40px tall,
        // 24 → 30, 16 → 20); the browser's own "normal" is a little taller.
        // Text with a fixed line height in Figma sets its own.
        <main
            id="content"
            className="flex w-full min-w-0 flex-col gap-6 pt-10 leading-[1.25]"
        >
            <Hero hero={hero} />
            <CardSection section={whatIdOwn} />
            <WhatIdBeDesigning section={whatIdBeDesigning} />
            <CardSection section={howIdWorkWithYou} />
            <CardSection section={whatYoureLookingFor} />
            <CardSection section={bonuses} />
            <WhyBland section={whyBland} />
            <Closing closing={closing} />
            <BlandFooter footer={footer} />
        </main>
    );
}
