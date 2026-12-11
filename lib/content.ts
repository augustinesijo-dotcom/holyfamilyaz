export type ContentSection = {
  heading: string;
  body: string;
  bullets: string[];
};

export type PageContent = {
  title: string;
  eyebrow: string;
  intro: string;
  sections: ContentSection[];
  cta: {
    heading: string;
    body: string;
    label: string;
    href: string;
  };
};

export const PAGE_SLUGS = [
  "home",
  "about",
  "services",
  "catechism",
  "ministries",
  "giving",
  "contact",
  "i-am-new",
  "how-do-i",
  "baptism",
  "holy-communion",
  "marriage",
  "funeral",
  "welcome",
  "registration",
  "council",
  "vicar",
  "events",
  "mass-times"
] as const;

export type PageSlug = (typeof PAGE_SLUGS)[number];

export const PAGE_LABELS: Record<PageSlug, string> = {
  home: "Home",
  about: "About",
  services: "Church Services",
  catechism: "Formation",
  ministries: "Parish Life",
  giving: "Giving",
  contact: "Stay Connected",
  "i-am-new": "I Am New",
  "how-do-i": "How Do I?",
  baptism: "Baptism",
  "holy-communion": "Holy Communion",
  marriage: "Marriage",
  funeral: "Funeral",
  welcome: "Pastor Welcome",
  registration: "Registration",
  council: "Parish Council",
  vicar: "From the Vicar",
  events: "Events",
  "mass-times": "Mass Times"
};

function makeContent(
  title: string,
  eyebrow: string,
  intro: string,
  sections: ContentSection[],
  cta?: Partial<PageContent["cta"]>
): PageContent {
  return {
    title,
    eyebrow,
    intro,
    sections,
    cta: {
      heading: cta?.heading ?? "Welcome to Holy Family",
      body: cta?.body ?? "Contact the parish to learn more or get connected.",
      label: cta?.label ?? "Contact the Parish",
      href: cta?.href ?? "/contact"
    }
  };
}

export const DEFAULT_CONTENT: Record<PageSlug, PageContent> = {
  home: makeContent(
    "Pursuing Jesus. Growing Together.",
    "Holy Family Syro-Malabar Catholic Church",
    "A welcoming parish community in Phoenix, Arizona.",
    [
      {
        heading: "Church Services",
        body: "Join us for the Holy Qurbana, Eucharistic prayer, confession, and parish celebrations.",
        bullets: ["Holy Qurbana", "Weekday Services", "Confession", "Sacraments"]
      },
      {
        heading: "Formation News & Other Events",
        body: "Explore parish news, catechism resources, and upcoming community events.",
        bullets: ["Formation", "All Events"]
      },
      {
        heading: "Our Parish",
        body: "Holy Family serves the Syro-Malabar Catholic community in Arizona through worship, formation, fellowship, and service.",
        bullets: []
      }
    ],
    {
      heading: "Join our parish family",
      body: "Contact us for Mass schedules, sacraments, parish registration, or ways to get involved.",
      label: "Contact the Parish",
      href: "/contact"
    }
  ),
  about: makeContent(
    "Brief Parish History",
    "About Our Parish",
    "Holy Family Syro-Malabar Catholic Church in Phoenix, Arizona, began as a small gathering of Syro-Malabar Catholic families seeking to preserve and practice their faith and liturgical traditions.",
    [
      {
        heading: "Established in 2006",
        body: "The mission was officially established in 2006 under the St. Thomas Syro-Malabar Diocese of Chicago. With the pastoral leadership of Rev. Fr. Mathew Plathottam and the support of parishioners, catechism programs, ministry activities, and plans for a permanent church were initiated.",
        bullets: []
      },
      {
        heading: "A permanent church",
        body: "Under the leadership of Rev. Fr. Mathew Munjanattu, the community acquired and dedicated its present church building in Phoenix on November 2, 2013.",
        bullets: []
      },
      {
        heading: "Growing in faith and service",
        body: "Today, Holy Family is one of Arizona’s largest Indian Catholic communities, serving more than one hundred families through liturgy, formation, youth ministries, charitable outreach, and cultural activities.",
        bullets: []
      }
    ]
  ),
  services: makeContent(
    "Church Services",
    "Worship With Us",
    "Join us for the Holy Qurbana, Eucharistic prayer, confession, and parish celebrations.",
    [
      { heading: "Holy Qurbana", body: "Sunday: 8:30 AM. Saturday Vigil: 4:30 PM.", bullets: [] },
      { heading: "Weekday Services", body: "Weekday Holy Qurbana and prayer services are announced by the parish office.", bullets: [] },
      { heading: "Confession", body: "Available before Mass or by appointment with the parish vicar.", bullets: [] },
      { heading: "Sacraments", body: "Contact the parish office for baptism, marriage, reconciliation, and anointing.", bullets: [] }
    ]
  ),
  catechism: makeContent(
    "Faith Formation",
    "Formation",
    "Growing in Catholic faith through Scripture, doctrine, prayer, and parish community.",
    [
      { heading: "Children and Youth", body: "Catechism helps children and youth learn the faith through Scripture, Church teaching, prayer, liturgy, and service.", bullets: [] },
      { heading: "Adult Formation", body: "Adults can deepen their faith through Scripture, theology, prayer, and parish groups.", bullets: [] }
    ]
  ),
  ministries: makeContent(
    "Parish Life",
    "Ministries",
    "Find a ministry that fits your gifts and helps our parish pray, serve, and grow together.",
    [
      { heading: "Liturgical Ministries", body: "Altar servers, altar society, audio volunteers, extraordinary ministers, ushers, and lectors.", bullets: [] },
      { heading: "Music Ministries", body: "Choirs and instrumental ensembles.", bullets: [] },
      { heading: "Prayer Ministries", body: "Adoration, Legion of Mary, prayer groups, and parish prayer line.", bullets: [] },
      { heading: "Service Ministries", body: "St. Vincent de Paul Society and parish outreach.", bullets: [] },
      { heading: "Safe Environment", body: "Protecting children, youth, vulnerable adults, and parish volunteers.", bullets: [] }
    ]
  ),
  giving: makeContent(
    "Giving",
    "Support the Parish",
    "Your generosity helps support worship, formation, ministries, and parish outreach.",
    [{ heading: "Give with gratitude", body: "Contact the parish office for current offering, donation, and stewardship information.", bullets: [] }]
  ),
  contact: makeContent(
    "Contact & Parish Registration",
    "We Would Love to Hear From You",
    "Contact the parish office for registration, sacraments, ministries, and general information.",
    [
      { heading: "Parish Address", body: "3221 N 24th Street, Phoenix, AZ 85016", bullets: [] },
      { heading: "Phone", body: "623-328-5784", bullets: [] },
      { heading: "Email", body: "info@syromalabaraz.org", bullets: [] },
      { heading: "Office Hours", body: "Monday–Friday, 9:00 AM–4:00 PM", bullets: [] }
    ]
  ),
  "i-am-new": makeContent(
    "I Am New",
    "Welcome",
    "We are glad you are visiting Holy Family Syro-Malabar Catholic Church.",
    [{ heading: "Your first visit", body: "Arrive a few minutes early, ask an usher for help, and join us in prayer and the Holy Qurbana.", bullets: [] }]
  ),
  "how-do-i": makeContent(
    "How Do I?",
    "Parish Guidance",
    "Choose a sacramental or parish preparation topic to see the next steps.",
    [
      { heading: "Child Baptism", body: "Learn about baptism preparation.", bullets: [] },
      { heading: "Holy Communion", body: "Prepare at our church or at a home church in India.", bullets: [] },
      { heading: "Marriage", body: "Prepare at our church or at a home church in India.", bullets: [] },
      { heading: "Funeral", body: "Learn about pastoral and parish preparation.", bullets: [] }
    ]
  ),
  baptism: makeContent(
    "How do I get my child baptized?",
    "How Do I?",
    "We welcome families preparing for the Sacrament of Baptism.",
    [{ heading: "Baptism preparation", body: "Contact the parish office before choosing a baptism date.", bullets: ["Confirm the child’s legal name and birth information.", "Discuss godparent requirements.", "Ask about certificates for a home church in India."] }]
  ),
  "holy-communion": makeContent(
    "How do I prepare for Holy Communion?",
    "How Do I?",
    "Preparation for First Holy Communion at our church or a home church in India.",
    [{ heading: "Choose your preparation location", body: "Contact the parish office for current catechism enrollment and sacramental records.", bullets: ["At Holy Family", "At a home church in India", "Confirm required parish records"] }]
  ),
  marriage: makeContent(
    "How do I get married in our church?",
    "How Do I?",
    "Marriage preparation at Holy Family or at a home church in India.",
    [{ heading: "Marriage preparation", body: "Contact the parish as early as possible before choosing a wedding date.", bullets: ["Meet with the parish priest", "Discuss required documents", "Confirm both parishes’ requirements"] }]
  ),
  funeral: makeContent(
    "How do I prepare for a funeral?",
    "How Do I?",
    "Our parish offers pastoral support and help planning a Catholic funeral.",
    [{ heading: "Contact the parish", body: "Call the parish office as soon as possible.", bullets: ["Provide the deceased person’s name", "Share funeral home and cemetery information", "Discuss readings, music, and pastoral needs"] }]
  ),
  welcome: makeContent(
    "Welcome Message from the Pastor",
    "Welcome to Holy Family",
    "Peace be to your family and all who enter our parish!",
    [{ heading: "A spiritual home", body: "We warmly welcome you to Holy Family and invite you to grow in faith, prayer, and fellowship with us.", bullets: [] }]
  ),
  registration: makeContent(
    "Catholic Parish Registration",
    "Application Form",
    "Complete this form to introduce your household to Holy Family.",
    [{ heading: "Registration information", body: "Use the registration form to share household, parish, and sacramental information.", bullets: [] }]
  ),
  council: makeContent(
    "Parish Council",
    "Parish Leadership",
    "Serving the parish through prayer, planning, communication, and pastoral support.",
    [{ heading: "Working together", body: "The parish council helps coordinate the spiritual, administrative, and community needs of our parish.", bullets: [] }]
  ),
  vicar: makeContent(
    "From the Vicar",
    "A Message of Welcome",
    "Welcome to our parish family.",
    [{ heading: "Growing together in Christ", body: "Our parish is a spiritual home where every person is invited to encounter Jesus Christ, receive the sacraments, deepen their faith, and serve with love.", bullets: [] }]
  ),
  events: makeContent(
    "Upcoming Events",
    "Parish Calendar",
    "See current parish gatherings, formation activities, and community events.",
    [{ heading: "Parish events", body: "Contact the parish office for current event dates and details.", bullets: [] }]
  ),
  "mass-times": makeContent(
    "Mass & Sacrament Schedule",
    "Worship With Us",
    "Confirm current Mass, confession, and sacramental schedules with the parish office.",
    [
      { heading: "Weekend Mass", body: "Saturday Vigil and Sunday schedules.", bullets: [] },
      { heading: "Weekday Mass", body: "Weekday and evening schedules.", bullets: [] },
      { heading: "Confession", body: "Current confession schedule and appointments.", bullets: [] }
    ]
  )
};

export function getDefaultContent(slug: PageSlug): PageContent {
  return structuredClone(DEFAULT_CONTENT[slug]);
}

export function mergePageContent(defaultContent: PageContent, stored?: Partial<PageContent>): PageContent {
  if (!stored) return defaultContent;
  return {
    title: stored.title ?? defaultContent.title,
    eyebrow: stored.eyebrow ?? defaultContent.eyebrow,
    intro: stored.intro ?? defaultContent.intro,
    sections: stored.sections?.map((section, index) => ({
      heading: section.heading ?? defaultContent.sections[index]?.heading ?? "",
      body: section.body ?? defaultContent.sections[index]?.body ?? "",
      bullets: section.bullets ?? defaultContent.sections[index]?.bullets ?? []
    })) ?? defaultContent.sections,
    cta: {
      heading: stored.cta?.heading ?? defaultContent.cta.heading,
      body: stored.cta?.body ?? defaultContent.cta.body,
      label: stored.cta?.label ?? defaultContent.cta.label,
      href: stored.cta?.href ?? defaultContent.cta.href
    }
  };
}
