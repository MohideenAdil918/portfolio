export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readingMinutes: number;
  body: { heading?: string; paragraphs: string[] }[];
};

export const blogIntro = {
  eyebrow: "Journal",
  headingPlain: "NOTES ON",
  headingAccent: "BUILDING",
  intro:
    "Straight answers from real projects in the UAE: what websites cost, how to build in Arabic and English, how to brief a developer, and when a business has outgrown its spreadsheets.",
};

export const posts: Post[] = [
  {
    slug: "what-a-website-costs-in-the-uae",
    title: "What a website really costs in the UAE, and where the money goes",
    excerpt:
      "Two quotes for “a business website” can differ by ten times and both be honest. Here is what drives the price and how to compare proposals fairly.",
    category: "Costs & quotes",
    date: "2026-12-15",
    readingMinutes: 7,
    body: [
      {
        heading: "Why quotes look so different",
        paragraphs: [
          "When someone asks me for the price of a website, my honest first answer is a question: which website? A five-page company profile, a restaurant with online ordering and a trading catalogue with 3,000 products share the word “website” and almost nothing else.",
          "In the UAE you will see quotes from AED 1,500 to AED 80,000 for what sounds like the same thing. The low end is usually a template with your logo on it. The high end is usually a team, a project manager and a long list of meetings. Neither is dishonest, they are just different products.",
        ],
      },
      {
        heading: "The four things that actually move the price",
        paragraphs: [
          "Scope is the biggest lever: the number of unique page layouts, not the number of pages. Ten service pages that share one layout cost far less than four pages that each need their own design.",
          "Functionality comes next. Contact forms are cheap. Bookings, payments, logins, an admin panel or integrations with your existing system are where the hours go, because each one needs building, testing and edge-case handling.",
          "Content is the hidden one. If you need copywriting, photography or Arabic translation, budget for it separately. A beautiful site with placeholder text is not finished.",
        ],
      },
      {
        heading: "Template, custom or something in between",
        paragraphs: [
          "A template or page-builder site is a fine answer when you need to be online next week and the design does not need to say much. You trade speed and price for sameness and limits on performance.",
          "A custom build costs more up front but you own clean code, it loads fast, and it bends to how your business works. For most companies I work with, a custom design on a modern framework lands in the middle: a fixed scope, a real design, and no monthly licence for a page builder.",
        ],
      },
      {
        heading: "The costs after launch",
        paragraphs: [
          "Hosting, a domain and email are small but recurring. Expect a few hundred dirhams a year for a simple site, more if you have traffic or need a dedicated environment.",
          "Then there is change. Menus update, products are added, a regulation changes your wording. Decide up front whether you want an admin panel so your team can edit, or a retainer so someone else does. Not deciding is how a site goes stale in six months.",
        ],
      },
      {
        heading: "How to compare proposals",
        paragraphs: [
          "Ask each developer to list what is included in plain language: pages, languages, revisions, who writes the content, who owns the code, and what happens after launch. If two quotes differ by a lot, the gap is almost always in that list.",
          "Be wary of a price with no questions attached. A good proposal comes after a conversation about your customers and goals. If nobody asked who the site is for, the quote is a guess.",
        ],
      },
    ],
  },
  {
    slug: "arabic-and-english-websites-that-feel-native",
    title: "Arabic and English websites: making both languages feel native",
    excerpt:
      "A bilingual site is not an English site with a translate button. Here is how to plan, design and build both versions so each reads as the original.",
    category: "Bilingual websites",
    date: "2026-12-11",
    readingMinutes: 6,
    body: [
      {
        heading: "Start with the right-to-left layout, not a mirror",
        paragraphs: [
          "Flipping the page with CSS gets you 70% of the way, and the last 30% is what your Arabic readers notice. Arrows point the wrong way, progress bars fill from the wrong side, and a photo where the subject looks out of the page suddenly looks into the edge.",
          "I build with logical CSS properties from day one: margin-inline-start rather than margin-left. That way the layout flips cleanly, and I only override the small number of things that should not flip, like phone numbers and video controls.",
        ],
      },
      {
        heading: "Typography carries the feeling",
        paragraphs: [
          "Arabic needs more line height than Latin type, and it looks wrong in a font that was designed for English and then given Arabic glyphs as an afterthought. Choose an Arabic typeface with the same weight and personality as your Latin one, and test headings at real sizes.",
          "Avoid forcing letter spacing or italics onto Arabic. Both break the connected letterforms. Let the script behave the way it was designed to.",
        ],
      },
      {
        heading: "Write it, do not translate it",
        paragraphs: [
          "Word-for-word translation is the fastest way to make a company sound like it is not from here. A native writer will restructure sentences, change idioms and sometimes drop a paragraph entirely because it does not work in Arabic.",
          "Plan the budget for this. It costs more than a machine translation and it is the single biggest difference between a site that looks bilingual and one that earns trust in both languages.",
        ],
      },
      {
        heading: "Routing, SEO and the language switcher",
        paragraphs: [
          "Give each language its own URL, such as /ar/about, rather than swapping text with JavaScript. Search engines can then index both, and people can share a link that opens in the right language.",
          "Add hreflang tags so Google knows which version to show whom, and put the switcher somewhere obvious. It should keep users on the equivalent page, not dump them on the homepage.",
        ],
      },
      {
        heading: "Test with real Arabic content",
        paragraphs: [
          "Arabic strings are often longer or shorter than the English ones, and lorem ipsum hides the problems. Test with the real text, including long names, numbers and mixed English brand names inside Arabic sentences, which is where bidirectional text bites hardest.",
        ],
      },
    ],
  },
  {
    slug: "freelancer-or-agency-in-dubai",
    title: "Freelancer or agency? How to choose a web developer in Dubai",
    excerpt:
      "Both can deliver an excellent website. The right choice depends on your project size, how you like to work, and who will actually do the work.",
    category: "Hiring",
    date: "2026-12-08",
    readingMinutes: 5,
    body: [
      {
        heading: "The honest trade-offs",
        paragraphs: [
          "An agency gives you a team: a designer, a developer, a project manager and a copywriter, with someone covering when a person is sick. You pay for that structure in the price, and often in the number of people between you and the person writing the code.",
          "A freelancer is usually cheaper and closer to the work. You talk to the person who builds your site, decisions are quick, and nobody is billing you for a handover meeting. The risk is capacity: one person can only do so much at once.",
        ],
      },
      {
        heading: "When an agency is the better pick",
        paragraphs: [
          "Choose an agency when the project needs several specialists at once, such as a brand identity, a video, a large content effort and a multi-country rollout, or when your company needs formal contracts, SLAs and a named account manager.",
        ],
      },
      {
        heading: "When a freelancer is the better pick",
        paragraphs: [
          "For most small and mid-sized businesses, a good independent developer who handles design and build together is the sweet spot. There is less overhead, a single point of accountability, and the person you meet in the first call is the person who ships it.",
          "I would add one condition: they should be able to show finished, live projects that look like what you want. A portfolio of screenshots is not enough, ask to click through the real thing.",
        ],
      },
      {
        heading: "Questions that expose the difference",
        paragraphs: [
          "Ask who exactly will work on the project, how many projects they run at once, what happens if they are unavailable mid-build, and who owns the code and accounts at the end. The answers matter more than the pitch.",
          "Also ask how they handle changes after launch. A good partner has a simple answer, whether that is a small monthly plan or hourly support as needed.",
        ],
      },
    ],
  },
  {
    slug: "how-to-brief-a-website-developer",
    title: "How to brief a website developer: seven questions to answer first",
    excerpt:
      "A clear brief gets you sharper proposals, fairer prices and a site that does its job. Answer these seven questions before you contact anyone.",
    category: "Project planning",
    date: "2026-11-24",
    readingMinutes: 6,
    body: [
      {
        heading: "Who is it for, and what should they do?",
        paragraphs: [
          "Write down who the site is for in one sentence, then what you want them to do: call you, book, order, request a quote. If you cannot name one main action, the design will try to serve everything and persuade no one.",
        ],
      },
      {
        heading: "What do you have, and what is missing?",
        paragraphs: [
          "List your existing assets: logo, brand colours, photos, product data, written content. Be honest about what does not exist yet. Missing content is the most common reason projects slip by weeks.",
          "If you have a current site, say what you like and what you hate about it. Complaints are more useful than compliments.",
        ],
      },
      {
        heading: "Which languages and markets?",
        paragraphs: [
          "Decide now whether you need Arabic, English or both. Adding a language later is possible but costs more than planning it from the start, because layouts, fonts and routing all change.",
        ],
      },
      {
        heading: "What does it need to connect to?",
        paragraphs: [
          "Payments, WhatsApp, a booking tool, your accounting system, a delivery platform. Each integration changes the scope, so mention them early rather than as a surprise in week four.",
        ],
      },
      {
        heading: "What is the budget and the deadline?",
        paragraphs: [
          "Share a range. It is not a trap: it lets a developer propose the right solution instead of the most expensive one or an unrealistic one. The same goes for the date, and tell them if it is tied to an event or a launch.",
          "Finally, say who approves things. One decision-maker who answers within a day will save more time than any tool.",
        ],
      },
      {
        heading: "How will you know it worked?",
        paragraphs: [
          "Pick a measurable outcome: more enquiries, fewer phone questions, orders through the site. It keeps the project honest after launch and tells you what to improve next.",
        ],
      },
    ],
  },
  {
    slug: "replacing-spreadsheets-with-custom-software",
    title: "When should a business replace spreadsheets with custom software?",
    excerpt:
      "Spreadsheets quietly run a lot of UAE businesses. These are the signs one has become a bottleneck, and how to replace it without disrupting the team.",
    category: "Business software",
    date: "2026-11-18",
    readingMinutes: 6,
    body: [
      {
        heading: "Spreadsheets are not the enemy",
        paragraphs: [
          "A spreadsheet is the right tool for a long time. It is flexible, everyone knows it and it costs nothing. The problem is not that you use one, it is that the business grew around it and nobody noticed it stopped fitting.",
        ],
      },
      {
        heading: "Signs it is time",
        paragraphs: [
          "Only one person truly understands the file. There are several copies called “final” and “final v2”. Someone retypes the same data into a second system every day. Mistakes cost real money, and a missed formula once cost someone a customer.",
          "Another sign is access: you need staff in different places to work on the same data at once, with different permissions. A file on a shared drive cannot do that safely.",
        ],
      },
      {
        heading: "What custom software actually looks like",
        paragraphs: [
          "Usually it is smaller than people fear. A web app with a login, a few forms, a table view with filters, and reports exported to the formats you already use. It follows the way your team already works instead of forcing a new process.",
          "For a trading company that might be quotes, stock and delivery notes in one place. For a restaurant group it might be orders and inventory across branches.",
        ],
      },
      {
        heading: "Replace it in stages",
        paragraphs: [
          "I rarely recommend a big-bang switch. Start with the single most painful workflow, build that, and run it alongside the spreadsheet for a couple of weeks. Import the existing data so nobody starts from zero.",
          "Then move the next workflow. Your team learns in small steps, and if something is wrong you find out while the old file is still there as a safety net.",
        ],
      },
      {
        heading: "Build, buy or stay put",
        paragraphs: [
          "If an off-the-shelf tool fits eighty percent of your process, buy it. Build when the process is what makes your business different, or when you would pay for many licences and still work around the software. And if the spreadsheet works fine, leave it alone.",
        ],
      },
    ],
  },
  {
    slug: "why-i-build-with-nextjs",
    title: "Why I build most client websites with Next.js",
    excerpt:
      "Speed, search visibility and an admin your team can use. A short, non-technical look at why a modern framework suits business websites.",
    category: "Full-stack development",
    date: "2026-11-10",
    readingMinutes: 5,
    body: [
      {
        heading: "Fast by default",
        paragraphs: [
          "Visitors on a mobile connection leave slow sites. Next.js renders pages on the server and ships only the code each page needs, so a well-built site feels instant even on a mid-range phone.",
          "Speed also affects how you appear in search, which matters if customers find you by typing what they need into Google.",
        ],
      },
      {
        heading: "One codebase for the site and the system behind it",
        paragraphs: [
          "The public website, the admin panel and the API that powers forms or orders can live in the same project. That means fewer moving parts, fewer places for things to break and a lower cost to maintain.",
        ],
      },
      {
        heading: "Built for Arabic and English",
        paragraphs: [
          "Route-based languages, right-to-left layouts and per-language metadata are straightforward to set up. It is why I reach for it whenever a client needs a properly bilingual site.",
        ],
      },
      {
        heading: "Where it is not the right tool",
        paragraphs: [
          "A one-page brochure that never changes does not need a framework, and a store with deep catalogue management may be better on a dedicated platform. I would rather tell you that than sell you something heavier than you need.",
          "What matters is the outcome: a site that loads quickly, is easy for your team to update and does not need rebuilding in two years. The framework is just how I get there.",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const latestPosts = (n: number) =>
  [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
