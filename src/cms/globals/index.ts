import type { Field, GlobalConfig } from "payload";
import { canEdit, hasModule, type Module } from "../access";
import { ICONS, iconPicker, faqsField, featuresField, linesField, seoGroup } from "../fields";
import { globalRefresh } from "../hooks";
import { globalPaths } from "../paths";

const link = (name: string, label: string): Field => ({
  name,
  label,
  type: "group",
  fields: [{ type: "row", fields: [{ name: "label", type: "text", required: true }, { name: "href", type: "text", required: true }] }],
});

function page(slug: string, label: string, fields: Field[], mod: Module = "website"): GlobalConfig {
  return {
    slug,
    label,
    admin: { group: "Website pages", hidden: ({ user }) => !hasModule(user as never, mod), preview: () => globalPaths[slug] ?? "/" },
    versions: { drafts: { autosave: { interval: 1500 } }, max: 25 },
    // Visitors (the public API) see the published page only, never unpublished drafts. The website reads with overrideAccess.
    access: { read: ({ req }) => (req.user ? true : { _status: { equals: "published" } }), update: canEdit(mod) },
    hooks: { afterChange: [globalRefresh(globalPaths[slug])] },
    fields,
  };
}

export const HomePage = page("home-page", "Home page", [
  {
    type: "tabs",
    tabs: [
      {
        label: "Hero",
        fields: [
          link("heroPill", "Announcement pill"),
          { name: "heroTitle", type: "text", required: true, label: "Main heading (H1)", admin: { description: "Keep the main keyword, “garment ERP software”, in this heading. Put a dash with spaces ( – ) after the product name to show the name on its own big line and the rest as a smaller sentence under it, e.g. TARGET 360° ERP – A Complete AI-Powered ERP Solution for Apparel Manufacturers." } },
          { name: "heroAccent", type: "text", label: "Gradient words in the heading", admin: { description: "Copy the exact words from the heading that should show in blue, e.g. “from enquiry to shipment”." } },
          { name: "heroLead", type: "textarea", required: true },
          linesField("heroPoints", "Timeline under the hero (one per line)", "Shown as the animated timeline below the hero, in order. 2 to 6 short items."),
          link("heroPrimary", "Main button"),
          link("heroSecondary", "Second button"),
          { name: "heroNote", type: "text", label: "Text before the phone number", admin: { description: "Optional, e.g. “Prefer to talk? Call”. Shown under the hero buttons followed by the phone number from Site settings. Leave empty to hide." } },
          { name: "clientsTitle", type: "text" },
          {
            name: "stats",
            type: "array",
            label: "Numbers under the client logos",
            maxRows: 4,
            admin: { description: "e.g. 20+ / Years of IT solutions. 3 or 4 items. Leave empty to use Site settings → Company → Headline numbers." },
            fields: [{ type: "row", fields: [{ name: "value", type: "text", required: true, label: "Number", admin: { description: "e.g. 50+" } }, { name: "label", type: "text", required: true, label: "Text under it" }] }],
          },
          {
            type: "collapsible",
            label: "Hero video",
            admin: { initCollapsed: true },
            fields: [
              { name: "heroVideo", type: "upload", relationTo: "media", label: "Video (MP4)", admin: { description: "Optional. An MP4 up to 5 MB, 16:9. Leave empty to keep the current video." } },
              { name: "heroPoster", type: "upload", relationTo: "media", label: "Cover image", admin: { description: "Shown before the video plays. 16:9, same first frame as the video." } },
            ],
          },
        ],
      },
      {
        label: "The problem",
        description: "This section was removed from the home page. These fields are kept (hidden) so no saved content is lost.",
        fields: [
          { name: "problemTitle", type: "text", label: "Heading", admin: { hidden: true } },
          { name: "problemLead", type: "textarea", label: "Intro", admin: { hidden: true } },
          {
            name: "problemStages",
            type: "array",
            label: "Hand-offs (in order)",
            maxRows: 6,
            admin: { hidden: true },
            fields: [
              { type: "row", fields: [{ name: "stage", type: "text", required: true }] }, { name: "icon", type: "select", options: ICONS, admin: { ...iconPicker } },
              { name: "pain", type: "textarea", required: true, label: "What goes wrong", admin: { description: "One sentence, under 20 words." } },
            ],
          },
          { name: "problemBridge", type: "text", label: "Closing line", admin: { hidden: true, description: "Leads into the Target Suite, e.g. TARGET 360 joins every hand-off into one record." } },
        ],
      },
      {
        label: "Products",
        fields: [
          { name: "routeEyebrow", type: "text", label: "Small label above the stages heading" },
          { name: "routeTitle", type: "text", required: true },
          { name: "routeLead", type: "textarea" },
          {
            name: "route",
            type: "array",
            label: "Product flow (in order)",
            fields: [
              { type: "row", fields: [{ name: "stage", type: "text", required: true, label: "Product name on the button", admin: { description: "e.g. TARGET 360" } }] }, { name: "icon", type: "text", admin: { ...iconPicker, description: "Shown on the card when the product has no logo (Products → Product logo). Click an icon to use it." } },
              { type: "row", fields: [{ name: "headline", type: "text", label: "Short promise", admin: { description: "e.g. Win the order. Keep the margin." } }, { name: "tag", type: "text", label: "Stage label", admin: { description: "e.g. Sampling, Quality, Production" } }] },
              { name: "text", type: "textarea", label: "One line" },
              { name: "product", type: "relationship", relationTo: "products", required: true },
            ],
          },
          {
            name: "across",
            type: "array",
            label: "More product cards",
            admin: { description: "Shown after the product flow, in the same card style. The card shows the logo of the product its link points to (Products → Product logo)." },
            fields: [
              { type: "row", fields: [{ name: "title", type: "text", required: true, label: "Product name on the button" }, { name: "href", type: "text", required: true, label: "Link", admin: { description: "e.g. /products/target-360-hrms" } }] }, { name: "icon", type: "text", admin: { ...iconPicker, description: "Shown on the card when the product has no logo (Products → Product logo). Click an icon to use it." } },
              { type: "row", fields: [{ name: "headline", type: "text", label: "Short promise" }, { name: "tag", type: "text", label: "Stage label", admin: { description: "e.g. Workforce" } }] },
              { name: "text", type: "textarea", label: "One line" },
            ],
          },
          // Not shown in the current home page design. Kept (hidden) so no saved content is lost.
          { name: "showcaseTitle", type: "text", admin: { hidden: true } },
          { name: "showcaseLead", type: "textarea", admin: { hidden: true } },
          { name: "showcaseImage", type: "upload", relationTo: "media", admin: { hidden: true } },
          { name: "solutionsTitle", type: "text", admin: { hidden: true } },
          { name: "solutionsLead", type: "textarea", admin: { hidden: true } },
          { name: "aiTitle", type: "text", label: "AI section heading" },
          { name: "aiLead", type: "textarea", label: "AI section intro" },
          featuresField("aiPoints", "AI points"),
        ],
      },
      {
        label: "Proof",
        fields: [
          // Not shown in the current design (the CEO quote below is used instead). Hidden so no saved content is lost.
          { name: "proofQuote", type: "textarea", admin: { hidden: true } },
          { name: "proofClient", type: "text", admin: { hidden: true } },
          { name: "proofCase", type: "relationship", relationTo: "case-studies", admin: { hidden: true } },
          { name: "storiesTitle", type: "text", label: "Customer stories heading" },
          {
            type: "collapsible",
            label: "Testimonials (Hear from our customers)",
            admin: { description: "The quotes themselves are in Customers → Testimonials, each with an optional YouTube video link." },
            fields: [
              { name: "testimonialsTitle", type: "text", label: "Heading", admin: { description: "Leave empty for “Hear from our customers”." } },
              { name: "testimonialsLinkShow", type: "checkbox", defaultValue: false, label: "Show the YouTube link beside the heading", admin: { description: "Turn on once your customer videos are on YouTube. Off: the link is hidden." } },
              {
                type: "row",
                fields: [
                  { name: "testimonialsLinkLabel", type: "text", label: "Video link text", admin: { condition: (d) => Boolean(d?.testimonialsLinkShow), description: "e.g. Watch customer videos on YouTube" } },
                  { name: "testimonialsLinkUrl", type: "text", label: "Video link", admin: { condition: (d) => Boolean(d?.testimonialsLinkShow), description: "Your YouTube channel or playlist of customer videos. Leave empty to use the YouTube link in Site settings." } },
                ],
              },
            ],
          },
          { name: "whyTitle", type: "text" },
          { name: "whyLead", type: "textarea", label: "Why ASK intro", admin: { description: "Two sentences beside the reasons. The rollout steps under it come from About page → How we implement." } },
          featuresField("why", "Why ASK Technology"),
          { type: "row", fields: [{ name: "ceoName", type: "text" }, { name: "ceoRole", type: "text" }] },
          { name: "ceoQuote", type: "textarea", admin: { description: "Leave empty to hide the quote." } },
        ],
      },
      {
        label: "FAQ and closing",
        fields: [
          { name: "faqTitle", type: "text" },
          faqsField(),
          { name: "insightsTitle", type: "text" },
          { name: "ctaTitle", type: "text" },
          { name: "ctaText", type: "textarea" },
        ],
      },
      { label: "SEO", fields: [seoGroup()] },
    ],
  },
]);

export const AboutPage = page("about-page", "About page", [
  { name: "title", type: "text", required: true, label: "Main heading (H1)" },
  { name: "accent", type: "text", label: "Gradient words in the heading", admin: { description: "Copy the exact words from the heading that should show in blue. Leave empty for none." } },
  { name: "lead", type: "textarea", required: true },
  { type: "row", fields: [{ name: "vision", type: "textarea" }, { name: "mission", type: "textarea" }] },
  { name: "ceoPhoto", type: "upload", relationTo: "media" },
  linesField("ceoBio", "CEO biography", "Each line becomes a paragraph."),
  featuresField("practices", "What we do"),
  featuresField("pillars", "Why choose us"),
  linesField("process", "How we implement (in order)"),
  featuresField("engagement", "Engagement model"),
  seoGroup(),
]);

export const AIPage = page("ai-page", "AI Solution page", [
  { name: "title", type: "text", required: true, label: "Main heading (H1)" },
  { name: "accent", type: "text", label: "Gradient words in the heading", admin: { description: "Copy the exact words from the heading that should show in blue. Leave empty for none." } },
  { name: "lead", type: "textarea", required: true },
  { name: "features", type: "array", fields: [{ type: "row", fields: [{ name: "title", type: "text", required: true }] }, { name: "icon", type: "text", admin: { ...iconPicker } }, { name: "text", type: "textarea" }, linesField("points", "Points")] },
  featuresField("benefits", "Benefits"),
  featuresField("audiences", "Who it is for"),
  faqsField(),
  seoGroup(),
]);

export const CareersPage = page("careers-page", "Careers page", [
  { name: "title", type: "text", required: true, label: "Main heading (H1)" },
  { name: "accent", type: "text", label: "Gradient words in the heading", admin: { description: "Copy the exact words from the heading that should show in blue. Leave empty for none." } },
  { name: "lead", type: "textarea" },
  linesField("why", "Why join us"),
  seoGroup(),
], "careers");

export const PartnerPage = page("partner-page", "Partner page", [
  { name: "title", type: "text", required: true, label: "Main heading (H1)" },
  { name: "accent", type: "text", label: "Gradient words in the heading", admin: { description: "Copy the exact words from the heading that should show in blue. Leave empty for none." } },
  { name: "lead", type: "textarea" },
  { name: "why", type: "array", fields: [{ name: "title", type: "text", required: true }, { name: "text", type: "textarea" }] },
  seoGroup(),
]);

export const ContactPage = page("contact-page", "Contact page", [
  { name: "title", type: "text", required: true, label: "Main heading (H1)" },
  { name: "accent", type: "text", label: "Gradient words in the heading", admin: { description: "Copy the exact words from the heading that should show in blue. Leave empty for none." } },
  { name: "lead", type: "textarea" },
  seoGroup(),
]);

export const DemoPage = page("demo-page", "Book a demo page", [
  { name: "title", type: "text", required: true, label: "Main heading (H1)" },
  { name: "accent", type: "text", label: "Gradient words in the heading", admin: { description: "Copy the exact words from the heading that should show in blue. Leave empty for none." } },
  { name: "lead", type: "textarea" },
  linesField("points", "What to expect"),
  { name: "productFormImage", type: "upload", relationTo: "media", label: "Picture beside the demo form on product pages", admin: { description: "Optional. Leave empty to keep the current illustration." } },
  seoGroup(),
]);

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site settings",
  admin: { group: "Settings", hidden: ({ user }) => !hasModule(user as never, "settings") },
  access: { read: () => true, update: canEdit("settings") },
  hooks: { afterChange: [globalRefresh()] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Company",
          fields: [
            { type: "row", fields: [{ name: "name", type: "text", required: true }, { name: "legalName", type: "text" }] },
            { name: "tagline", type: "text" },
            { name: "description", type: "textarea", admin: { description: "Default description for search engines and AI assistants." } },
            { name: "footerAbout", type: "textarea", label: "Footer about", admin: { description: "Shown under the logo in the footer. The first line is bold and each line shows on its own line. Written as one line, it breaks after the first comma, e.g. “ASK Technology builds TARGET 360°,” then “the AI-powered ERP for …” on the next line." } },
            { name: "company", type: "group", label: "Registration details (used in legal pages)", fields: [{ name: "registeredName", type: "text" }, { type: "row", fields: [{ name: "cin", type: "text", label: "CIN / LLPIN" }, { name: "gstin", type: "text", label: "GSTIN" }] }] },
            { name: "stats", type: "array", label: "Headline numbers", maxRows: 4, admin: { description: "Used on the About page, and on the home page when Home page → Hero → Numbers under the client logos is empty." }, fields: [{ type: "row", fields: [{ name: "value", type: "text", required: true }, { name: "label", type: "text", required: true }] }] },
          ],
        },
        {
          label: "Contact",
          fields: [
            { type: "row", fields: [{ name: "email", type: "email", required: true }, { name: "hrEmail", type: "email" }] },
            { type: "row", fields: [{ name: "phone", type: "text", required: true }, { name: "landline", type: "text" }, { name: "whatsapp", type: "text", admin: { description: "Number with country code, digits only" } }] },
            {
              name: "address",
              type: "group",
              fields: [
                { name: "street", type: "text" },
                { type: "row", fields: [{ name: "city", type: "text" }, { name: "region", type: "text" }, { name: "postalCode", type: "text" }, { name: "country", type: "text", defaultValue: "IN" }] },
              ],
            },
            { name: "mapUrl", type: "text" },
            { name: "hours", type: "text", label: "Opening hours", admin: { description: "For Google (structured data), in this format: Mo-Sa 09:30-18:30" } },
            { name: "social", type: "array", fields: [{ type: "row", fields: [{ name: "label", type: "select", options: ["LinkedIn", "YouTube", "Instagram", "Facebook", "X"], required: true }, { name: "url", type: "text", required: true }] }] },
            { name: "footerCountries", type: "array", label: "Footer countries line", fields: [{ type: "row", fields: [{ name: "label", type: "text", required: true }, { name: "href", type: "text", required: true }] }] },
            { name: "grievance", type: "group", label: "Grievance Officer", fields: [{ type: "row", fields: [{ name: "name", type: "text" }, { name: "email", type: "email" }] }, { name: "address", type: "textarea" }] },
          ],
        },
        {
          label: "Trust and brochure",
          fields: [
            {
              name: "trust",
              type: "array",
              label: "Certifications and trust marks",
              maxRows: 6,
              admin: { description: "Only add what ASK actually holds, e.g. ISO 9001, ISO/IEC 27001, Startup India, NASSCOM member. Shown in the footer. Hidden while empty." },
              fields: [
                { type: "row", fields: [{ name: "label", type: "text", required: true }, { name: "text", type: "text", admin: { description: "Optional short line, e.g. Information security" } }] },
                { name: "image", type: "upload", relationTo: "media", label: "Badge or logo (optional)" },
              ],
            },
            {
              name: "brochure",
              type: "group",
              label: "Brochure download",
              admin: { description: "Visitors leave their name and email to download it, and each download arrives in Leads. Hidden until a file is chosen." },
              fields: [
                { name: "title", type: "text", defaultValue: "Download the TARGET Suite brochure" },
                { name: "text", type: "textarea" },
                { name: "file", type: "upload", relationTo: "documents", label: "PDF" },
                { name: "fileUrl", type: "text", admin: { description: "Used only if no PDF is chosen above, e.g. /brochures/target-suite.pdf" } },
              ],
            },
            {
              name: "productBrochure",
              type: "group",
              label: "Product page brochure",
              admin: { description: "The PDF behind the Download brochure buttons on every product page. A product that has its own brochure (Products → Brochure) uses that instead. Leave both empty to keep the ASK Technology corporate profile." },
              fields: [
                { name: "file", type: "upload", relationTo: "documents", label: "PDF", admin: { description: "Upload a PDF up to 5 MB." } },
                { name: "fileUrl", type: "text", label: "Or link", admin: { description: "Used only if no PDF is chosen above, e.g. a Google Drive link shared with anyone who has it." } },
              ],
            },
          ],
        },
        {
          label: "Booking and tracking",
          fields: [
            { name: "calLink", type: "text", label: "Cal.com booking link", admin: { description: "The part after cal.com/, for example asktek/demo. Leave empty to show a demo request form instead." } },
            { name: "gtmId", type: "text", label: "Google Tag Manager ID", admin: { description: "GTM-XXXXXXX. GA4, Google Ads and conversion tags are set up inside GTM. Loads only after cookie consent." } },
            { name: "linkedinPartnerId", type: "text", label: "LinkedIn Insight Tag partner ID" },
            { name: "googleVerification", type: "text", label: "Google Search Console verification code" },
            { name: "bingVerification", type: "text", label: "Bing Webmaster verification code" },
          ],
        },
      ],
    },
  ],
};

export const Navigation: GlobalConfig = {
  slug: "navigation",
  label: "Menus",
  admin: { group: "Settings", hidden: ({ user }) => !hasModule(user as never, "settings"), description: "Product, solution and industry menus update automatically from their collections. Add extra footer columns here." },
  access: { read: () => true, update: canEdit("settings") },
  hooks: { afterChange: [globalRefresh()] },
  fields: [
    link("headerCta", "Header button"),
    { name: "menuImage", type: "upload", relationTo: "media", label: "Picture in the Products menu", admin: { description: "Optional. Shown in the Products drop-down next to “AI-Powered Fashion ERP”. Wide image, about 2:1." } },
    {
      name: "footerColumns",
      type: "array",
      label: "Footer columns",
      admin: { description: "Leave empty to use the automatic footer." },
      fields: [{ name: "title", type: "text", required: true }, { name: "links", type: "array", fields: [{ type: "row", fields: [{ name: "label", type: "text", required: true }, { name: "href", type: "text", required: true }] }] }],
    },
  ],
};
