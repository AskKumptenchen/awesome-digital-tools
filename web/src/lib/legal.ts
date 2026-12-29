export type LegalBlock =
  | { t: 'p'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'quote'; text: string };

export interface LegalSection {
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  effective: string;
  sections: LegalSection[];
}

const EFFECTIVE = '29 December 2026';

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: 'privacy',
    title: 'Privacy policy',
    kicker: 'Legal · Privacy',
    summary: 'What this site does — and does not — do with your data. Short version: it is a static site with no accounts, no analytics and no client-side tracking.',
    effective: EFFECTIVE,
    sections: [
      {
        id: 'short-version',
        heading: 'The short version',
        blocks: [
          {
            t: 'p',
            text: 'Awesome Digital Tools is a static website. It sets **no cookies**, runs **no analytics**, no advertising, no fingerprinting and no third-party embeds. There are no accounts, no newsletter and no contact form that collects your details.',
          },
          {
            t: 'p',
            text: 'The only thing this site stores in your browser is your colour-theme preference — one `localStorage` entry, `adt-theme`, whose value is `light` or `dark`. You can clear it from your browser settings at any time; the site will simply follow your system preference again.',
          },
        ],
      },
      {
        id: 'server-logs',
        heading: 'Server logs and hosting',
        blocks: [
          {
            t: 'p',
            text: 'The site is published as static files on GitHub Pages. Like any web host, the hosting provider may keep standard request logs — IP address, user agent, requested path and timestamp — for security and operational purposes under its own privacy statement. The directory operator does not receive, collect, combine or analyse those logs.',
          },
          {
            t: 'p',
            text: 'If you run the site from a mirror or another host, that host’s own logging applies.',
          },
        ],
      },
      {
        id: 'third-parties',
        heading: 'Third parties',
        blocks: [
          {
            t: 'p',
            text: 'Pages load no third-party scripts or assets: fonts are self-hosted, styling and scripts come from this domain. Nothing is shared with analytics, advertising or social networks.',
          },
          {
            t: 'p',
            text: 'Every listing links out to the tool’s own website and repository. Once you follow an external link you are on someone else’s site and their privacy policy applies. Those links carry `rel="noopener noreferrer"`.',
          },
        ],
      },
      {
        id: 'downloads-and-mcp',
        heading: 'Data downloads and the MCP server',
        blocks: [
          {
            t: 'p',
            text: 'The catalogue files — `catalog.json`, `catalog.jsonl`, `catalog.csv`, `schema.json`, `llms.txt` — are ordinary static files. Downloading them is not tracked by the directory beyond whatever standard request logs the host keeps.',
          },
          {
            t: 'p',
            text: 'The bundled MCP server is read-only and runs locally: it reads the catalogue file, does not write files and makes no network requests.',
          },
        ],
      },
      {
        id: 'our-output',
        heading: 'Anything you send us',
        blocks: [
          {
            t: 'p',
            text: 'Submissions, corrections and reports happen in public through GitHub issues and pull requests, so what you write there — including your GitHub handle — is visible to everyone and governed by GitHub’s terms. Please do not include personal data you do not want published in a listing or an issue.',
          },
          {
            t: 'p',
            text: 'We do not send marketing messages and do not maintain a mailing list.',
          },
        ],
      },
      {
        id: 'your-choices',
        heading: 'Your choices',
        blocks: [
          {
            t: 'ul',
            items: [
              'Switch or reset the theme — use the header toggle, or clear the `adt-theme` key from site data.',
              'Disable JavaScript — every page still renders and navigates without it; only the live search filters need it.',
              'Use a browser or extension that blocks scripts and storage — the site works without either.',
            ],
          },
        ],
      },
      {
        id: 'changes-and-contact',
        heading: 'Changes and contact',
        blocks: [
          {
            t: 'p',
            text: 'Material changes to this policy will be dated at the top of this page. Questions about privacy can be raised as an issue in the [public repository](https://github.com/Zer-0ne/awesome-digital-tools/issues).',
          },
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of use',
    kicker: 'Legal · Terms',
    summary: 'The rules for using this site: what the directory is, what it is not, and how corrections and removals work.',
    effective: EFFECTIVE,
    sections: [
      {
        id: 'what-this-is',
        heading: 'What this site is',
        blocks: [
          {
            t: 'p',
            text: 'Awesome Digital Tools is an independent, unsponsored directory of digital tools. Each listing is a short factual description, a link to the official website and repository, structured attributes (pricing, licence, hosting, integrations) and a record of where each claim came from and when it was checked.',
          },
          {
            t: 'p',
            text: 'By using the site you accept these terms. If you do not agree with them, do not use the site.',
          },
        ],
      },
      {
        id: 'not-advice',
        heading: 'Information is provided as-is',
        blocks: [
          {
            t: 'p',
            text: 'The directory is a reference, not professional advice. Prices, licences, features and limits change — always confirm them on the vendor’s own site before you buy, deploy or rely on a tool. Where a value is unverified, listings say **unknown** rather than guessing.',
          },
          {
            t: 'quote',
            text: 'Every listing carries the date it was checked. Treat that date as the shelf life of the claim.',
          },
          {
            t: 'p',
            text: 'The site is provided “as is” and “as available”, without warranties of any kind, express or implied, including fitness for a particular purpose. To the fullest extent permitted by law, the operator is not liable for any loss arising from use of the site or of tools it links to.',
          },
        ],
      },
      {
        id: 'trademarks-and-links',
        heading: 'Trademarks and external links',
        blocks: [
          {
            t: 'p',
            text: 'Tool names, logos and trademarks belong to their owners. A listing is a factual reference, not an endorsement, partnership or affiliation, and the directory does not host product logos.',
          },
          {
            t: 'p',
            text: 'Links lead to third-party websites and repositories that the directory does not control. Their content, terms and availability are their own.',
          },
        ],
      },
      {
        id: 'submissions',
        heading: 'Submissions and corrections',
        blocks: [
          {
            t: 'ul',
            items: [
              'Submit only tools you are describing accurately; by submitting you confirm the details are true to the best of your knowledge and that the URL is the official one.',
              'If you work for the vendor, say so — the listing will carry a disclosure and you may not merge your own entry.',
              'Maintainers may edit, decline or remove any submission. Listing is never paid, never traded for a backlink, and never ranked by sponsorship.',
              'To correct or remove a listing, open an issue from the repository templates. Corrections are handled in public; the target is a first response within 72 hours.',
            ],
          },
        ],
      },
      {
        id: 'acceptable-use',
        heading: 'Acceptable use',
        blocks: [
          {
            t: 'p',
            text: 'Do not attempt to disrupt the site or its host, do not misrepresent the directory as your own, and do not imply endorsement by a listed vendor. The catalogue data itself is free to reuse — see [Licensing](/legal/licensing) for the exact terms.',
          },
        ],
      },
      {
        id: 'changes',
        heading: 'Changes to these terms',
        blocks: [
          {
            t: 'p',
            text: 'These terms may be updated as the directory evolves; the date at the top of this page is the date of the current version. Continued use after a change means you accept the revised terms.',
          },
        ],
      },
    ],
  },
  {
    slug: 'licensing',
    title: 'Licensing',
    kicker: 'Legal · Licensing',
    summary: 'What you may do with this directory: CC0 data, MIT code, OFL fonts, and what we do not claim about other people’s marks.',
    effective: EFFECTIVE,
    sections: [
      {
        id: 'data',
        heading: 'Catalogue data — CC0-1.0',
        blocks: [
          {
            t: 'p',
            text: 'The listings are released under **CC0 1.0 Universal** (public-domain dedication). That covers the per-tool JSON files in `data/tools/`, `exports/tools.json`, `.jsonl` and `.csv`, `catalog.json` and its copies, `schema.json`, `categories.json`, the taxonomy files, `llms.txt` and `llms-full.txt`.',
          },
          {
            t: 'p',
            text: 'You may copy, mirror, modify, redistribute and sell the data without asking permission and without attribution. A link back is welcome but never required.',
          },
        ],
      },
      {
        id: 'code',
        heading: 'Site code — MIT',
        blocks: [
          {
            t: 'p',
            text: 'The build scripts, validation pipeline, MCP server and front end are open source under the **MIT licence** in the [repository](https://github.com/Zer-0ne/awesome-digital-tools) (`LICENSE`). Keep the copyright and permission notice with any substantial copy.',
          },
        ],
      },
      {
        id: 'fonts',
        heading: 'Fonts — SIL OFL 1.1',
        blocks: [
          {
            t: 'p',
            text: 'Three self-hosted type families are bundled: **Bodoni Moda** (variable, 400–900), **Manrope** (variable, 200–800) and **IBM Plex Mono** (400, 500). All are licensed under the SIL Open Font License 1.1 and shipped unmodified as latin-subset WOFF2 files. The OFL permits bundling and self-hosting; font files may not be sold on their own.',
          },
          {
            t: 'ul',
            items: [
              'Bodoni Moda — https://github.com/indestructible-type/Bodoni-Moda',
              'Manrope — https://github.com/sharanda/manrope',
              'IBM Plex Mono — https://github.com/IBM/plex',
            ],
          },
        ],
      },
      {
        id: 'marks',
        heading: 'Names, marks and logos',
        blocks: [
          {
            t: 'p',
            text: 'Tool names and trademarks remain the property of their owners. The directory hosts no product logos, uses names only to identify the tool being described, and implies no affiliation, sponsorship or endorsement.',
          },
          {
            t: 'p',
            text: 'If you are a vendor and want your listing corrected or removed, open an issue in the repository — see the [listing policy](/docs/listing-policy) for how removal requests are handled.',
          },
        ],
      },
      {
        id: 'attribution',
        heading: 'How to cite',
        blocks: [
          {
            t: 'quote',
            text: 'Awesome Digital Tools — an independent directory of 208 digital tools, CC0-1.0, https://zer-0ne.github.io/awesome-digital-tools/',
          },
          {
            t: 'p',
            text: 'When you quote a price or licence from this directory, quote the `verification.last_checked` date alongside it, and say “unknown” where the field is null.',
          },
        ],
      },
    ],
  },
  {
    slug: 'accessibility',
    title: 'Accessibility statement',
    kicker: 'Legal · Accessibility',
    summary: 'What the site does to stay usable with a keyboard, a screen reader or reduced motion — and where it still falls short.',
    effective: EFFECTIVE,
    sections: [
      {
        id: 'commitment',
        heading: 'What we aim for',
        blocks: [
          {
            t: 'p',
            text: 'The directory is built to meet the WCAG 2.2 AA success criteria. Accessibility is treated as part of the design system — tokens, components and motion rules — rather than a pass added afterwards.',
          },
        ],
      },
      {
        id: 'in-place',
        heading: 'What is in place',
        blocks: [
          {
            t: 'ul',
            items: [
              'Semantic landmarks — header, navigation, main, footer — and one H1 per page, in reading order.',
              'A “Skip to content” link as the first focusable element.',
              'A visible focus ring on every interactive element, verified with real Tab presses.',
              'A light and a dark theme, with the choice remembered; both palettes are checked for text contrast.',
              'Motion respects `prefers-reduced-motion`: entrances, reveals, counts and theme wipes are removed, leaving content static and visible.',
              'Content renders and navigates without JavaScript; only the live catalogue filters require it.',
              'Form controls have visible labels, not placeholder-only labels, and 44 px touch targets in the main actions.',
              'Tables sit in a horizontally scrollable region rather than forcing page-wide overflow on narrow screens.',
            ],
          },
        ],
      },
      {
        id: 'limits',
        heading: 'Known limitations',
        blocks: [
          {
            t: 'ul',
            items: [
              'Third-party websites linked from listings are outside our control and may not meet the same standard.',
              'Wide comparison tables need horizontal scrolling on phones; the scroll region is keyboard-reachable.',
              'Descriptions are written in English only.',
              'Some contributor-submitted listings contain technical names that screen readers may pronounce unexpectedly.',
            ],
          },
        ],
      },
      {
        id: 'feedback',
        heading: 'Feedback',
        blocks: [
          {
            t: 'p',
            text: 'If something blocks you, open an issue in the [repository](https://github.com/Zer-0ne/awesome-digital-tools/issues) describing the page, the assistive technology and what happened. Accessibility fixes are treated as defects, not enhancements.',
          },
        ],
      },
    ],
  },
];

export function getLegalDoc(slug: string): LegalDoc | undefined {
  return LEGAL_DOCS.find((d) => d.slug === slug);
}
