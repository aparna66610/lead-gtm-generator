"use strict";

const APP_NAME = "Find Rats";
const APP_VERSION = "0.5.0";
const STORAGE_KEY = "find-rats-workbooks-v1";
const BACKEND_URL_KEY = "find-rats-backend-url-v1";
const OWNER_ID_KEY = "find-rats-owner-id-v1";
const AI_SETTINGS_KEY = "find-rats-ai-settings-v1";
const CONFIDENCE_UNVERIFIED = "Unverified";
const CAN_SPAM_FOOTER =
  "Compliance note: Before sending commercial email, verify the contact, use accurate sender details, include your business mailing address when required, and provide a clear opt-out path.";

const CATEGORY_TAXONOMIES = {
  photo: [
    category("Wedding planners", "partner", "Planners sit closest to the buying decision and can refer repeated premium work.", "Email + Social Warm", "Wave 1", "High", "Medium"),
    category("Event planners", "partner", "Corporate and social planners can turn one project into an ongoing vendor relationship.", "Email + Social Warm", "Wave 1", "High", "Medium"),
    category("Venues", "partner", "Venues maintain preferred vendor lists and see clients before media vendors are chosen.", "Preferred Vendor Pitch", "Wave 1", "High", "Medium"),
    category("Churches and ceremony coordinators", "community", "Ceremony coordinators have trust with families and often know vendors early.", "Community/Event First", "Wave 2", "Medium", "Medium"),
    category("Cultural and religious venues", "community", "Cultural venues can unlock community referrals when approached respectfully.", "In Person First", "Wave 2", "High", "Medium"),
    category("Florists and decor teams", "partner", "Visual vendors are natural co-marketing partners and styled-shoot collaborators.", "Co-Marketing Offer", "Wave 2", "Medium", "High"),
    category("Beauty teams", "partner", "Hair and makeup teams are in the room early and build strong client trust.", "DM First", "Wave 2", "Medium", "High"),
    category("Caterers", "partner", "Caterers work across weddings, galas, and corporate events with repeat vendor needs.", "Email + Social Warm", "Wave 3", "Medium", "Medium"),
    category("DJs and entertainment", "partner", "Entertainment teams are frequent referral partners for event media and recaps.", "DM First", "Wave 3", "Medium", "Medium"),
    category("Bridal boutiques", "partner", "Boutiques meet clients at an early buying moment and can introduce trusted vendors.", "In Person First", "Wave 3", "Medium", "Medium"),
    category("Corporate event teams", "direct", "Companies need recurring event photography, recaps, and social content.", "Retainer Pitch", "Wave 3", "High", "Low"),
    category("Publications and directories", "press", "Press creates credibility, backlinks, and evergreen discovery for premium work.", "Press Submission", "Wave 1", "High", "Low"),
    category("Past clients", "past_client", "Happy clients can introduce warm referrals with a clear reward and timing.", "Referral Ask", "Wave 1", "High", "Medium"),
  ],
  planner: [
    category("Venues", "partner", "Venues are the highest leverage source of repeat planning referrals.", "Preferred Vendor Pitch", "Wave 1", "High", "Medium"),
    category("Corporate HR and admin teams", "direct", "Internal teams need reliable help for meetings, retreats, and celebrations.", "Retainer Pitch", "Wave 1", "High", "Medium"),
    category("Nonprofits and gala committees", "direct", "Fundraising events recur annually and reward reliable planning partners.", "Email + Social Warm", "Wave 2", "Medium", "Medium"),
    category("Schools and alumni groups", "direct", "Schools host recurring events with predictable planning calendars.", "Community/Event First", "Wave 2", "Medium", "Medium"),
    category("Churches and community centers", "community", "Community spaces host weddings, meetings, and milestone events.", "In Person First", "Wave 2", "Medium", "Medium"),
    category("Photographers and videographers", "partner", "Media vendors can refer planning needs when clients need coordination.", "Co-Marketing Offer", "Wave 2", "Medium", "Medium"),
    category("Caterers", "partner", "Caterers hear about event needs early and work across many event types.", "Email + Social Warm", "Wave 3", "Medium", "Medium"),
    category("Florists and decor teams", "partner", "Design vendors are frequent collaborators and referral partners.", "DM First", "Wave 3", "Medium", "High"),
    category("Chambers of commerce", "community", "Local business networks create warm introductions and workshop opportunities.", "Community/Event First", "Wave 3", "Medium", "Low"),
  ],
  consulting: [
    category("Complementary agencies", "partner", "Adjacent agencies can refer clients when a need falls outside their core offer.", "Referral Swap", "Wave 1", "High", "Medium"),
    category("Accountants and bookkeepers", "partner", "Financial operators know when owners are growing, struggling, or changing systems.", "Email + Social Warm", "Wave 1", "High", "Medium"),
    category("Fractional CFOs and COOs", "partner", "Fractional operators influence budgets and recommend trusted specialists.", "Referral Swap", "Wave 1", "High", "Low"),
    category("Law firms serving SMBs", "partner", "Small-business attorneys see formation, contracts, hiring, and growth inflection points.", "Email + Social Warm", "Wave 2", "Medium", "Low"),
    category("Coworking spaces", "community", "Coworking communities offer workshop, lunch-and-learn, and member referral channels.", "Workshop Offer", "Wave 2", "Medium", "Medium"),
    category("Startup accelerators", "community", "Accelerators need practical experts for cohorts and founder office hours.", "Workshop Offer", "Wave 2", "Medium", "Low"),
    category("Local chambers", "community", "Chambers provide credibility, events, and direct access to owner networks.", "Community/Event First", "Wave 3", "Medium", "Low"),
    category("Industry associations", "community", "Associations create concentrated access to niche business owners.", "Workshop Offer", "Wave 3", "Medium", "Medium"),
    category("Podcasts and newsletters", "press", "Niche media can build trust and generate evergreen inbound referrals.", "Press Submission", "Wave 3", "Medium", "Medium"),
    category("Software implementation partners", "partner", "Implementation teams need strategy and operations partners around client change.", "Referral Swap", "Wave 2", "High", "Low"),
  ],
  "local-service": [
    category("Property managers", "partner", "Property managers repeatedly need trusted local vendors and can refer urgent work.", "Email + Social Warm", "Wave 1", "High", "Medium"),
    category("Real estate agents", "partner", "Agents hear about homeowner needs during moves, listings, repairs, and upgrades.", "Referral Swap", "Wave 1", "High", "Medium"),
    category("HOAs and neighborhood groups", "community", "Neighborhood groups concentrate local trust and repeat service needs.", "Community/Event First", "Wave 2", "Medium", "Medium"),
    category("Local chambers", "community", "Chambers create warm introductions to owner networks and credibility signals.", "Community/Event First", "Wave 2", "Medium", "Low"),
    category("Complementary local trades", "partner", "Adjacent providers can cross-refer when customers need bundled help.", "Referral Swap", "Wave 1", "High", "Medium"),
    category("Insurance agents", "partner", "Agents often know when clients need repairs, inspections, or preventive services.", "Email + Social Warm", "Wave 3", "Medium", "Low"),
    category("Apartment communities", "direct", "Apartment communities can need recurring vendor support, resident perks, or move-in services.", "Retainer Pitch", "Wave 3", "Medium", "Medium"),
    category("Past customers", "past_client", "Satisfied customers can introduce neighbors and friends with a simple reward.", "Referral Ask", "Wave 1", "High", "Medium"),
  ],
  "event-vendor": [
    category("Wedding planners", "partner", "Planners coordinate vendor teams and can recommend reliable specialists repeatedly.", "Email + Social Warm", "Wave 1", "High", "Medium"),
    category("Venues", "partner", "Venues influence preferred vendor lists and see clients early.", "Preferred Vendor Pitch", "Wave 1", "High", "Medium"),
    category("Photographers and videographers", "partner", "Media teams collaborate closely with event vendors and can refer complementary services.", "Co-Marketing Offer", "Wave 2", "Medium", "Medium"),
    category("Caterers and bar teams", "partner", "Food and beverage teams work across weddings, galas, and corporate events.", "Email + Social Warm", "Wave 2", "Medium", "Medium"),
    category("Beauty teams", "partner", "Beauty teams are trusted by clients early and can make warm introductions.", "DM First", "Wave 2", "Medium", "High"),
    category("Corporate event teams", "direct", "Companies often need recurring event vendor support across seasonal programs.", "Retainer Pitch", "Wave 3", "Medium", "Low"),
    category("Boutiques and showrooms", "partner", "Local boutiques see clients during planning and can host co-marketing moments.", "In Person First", "Wave 3", "Medium", "Medium"),
    category("Past clients", "past_client", "Past clients can refer friends, family, and coworkers with a clear thank-you reward.", "Referral Ask", "Wave 1", "High", "Medium"),
  ],
  venue: [
    category("Wedding planners", "partner", "Planners need venue partners that make client decisions easier and smoother.", "Preferred Vendor Pitch", "Wave 1", "High", "Medium"),
    category("Corporate HR and admin teams", "direct", "Internal teams book offsites, celebrations, trainings, and recurring gatherings.", "Retainer Pitch", "Wave 1", "High", "Medium"),
    category("Nonprofits and gala committees", "direct", "Fundraising events recur annually and need dependable spaces.", "Email + Social Warm", "Wave 2", "Medium", "Medium"),
    category("Schools and alumni groups", "community", "Schools host recurring ceremonies, reunions, and community events.", "Community/Event First", "Wave 2", "Medium", "Medium"),
    category("Photographers and videographers", "partner", "Media teams can refer clients looking for photogenic, reliable spaces.", "Co-Marketing Offer", "Wave 2", "Medium", "Medium"),
    category("Caterers and production teams", "partner", "Production vendors know which clients need venue recommendations.", "Referral Swap", "Wave 3", "Medium", "Medium"),
    category("Local tourism and directories", "press", "Directories and tourism pages improve discovery for location-led searches.", "Press Submission", "Wave 3", "Medium", "Low"),
  ],
  "real-estate": [
    category("Mortgage brokers", "partner", "Mortgage brokers interact with buyers during high-intent purchase moments.", "Referral Swap", "Wave 1", "High", "Medium"),
    category("Real estate agents", "partner", "Agents can cross-refer across listings, open houses, and client transitions.", "Email + Social Warm", "Wave 1", "High", "Medium"),
    category("Title and escrow teams", "partner", "Title teams work with buyers, sellers, and agents at key transaction stages.", "Email + Social Warm", "Wave 2", "Medium", "Low"),
    category("Home inspectors", "partner", "Inspectors meet homeowners during decision-heavy moments.", "Referral Swap", "Wave 2", "Medium", "Medium"),
    category("Property managers", "partner", "Property managers know owners, investors, and renters with recurring needs.", "Email + Social Warm", "Wave 2", "Medium", "Medium"),
    category("Relocation specialists", "partner", "Relocation partners can introduce clients moving into a new market.", "Referral Swap", "Wave 3", "Medium", "Low"),
    category("Local employers", "direct", "Employers moving talent into the area can need trusted local partners.", "Retainer Pitch", "Wave 3", "Medium", "Low"),
  ],
  wellness: [
    category("Corporate HR teams", "direct", "HR teams buy recurring wellness programs, workshops, and employee perks.", "Retainer Pitch", "Wave 1", "High", "Medium"),
    category("Local employers", "direct", "Small employers need simple wellness offerings that are easy to schedule.", "Email + Social Warm", "Wave 1", "Medium", "Medium"),
    category("Physical therapists and chiropractors", "partner", "Adjacent health providers can refer clients who need complementary support.", "Referral Swap", "Wave 2", "Medium", "Medium"),
    category("Schools and parent groups", "community", "Schools and parents organize recurring programs, fundraisers, and enrichment.", "Community/Event First", "Wave 2", "Medium", "Medium"),
    category("Apartment communities", "direct", "Residential communities look for resident perks, classes, and events.", "Retainer Pitch", "Wave 2", "Medium", "Medium"),
    category("Local creators and newsletters", "press", "Niche local media can create credibility and discovery for wellness offerings.", "Press Submission", "Wave 3", "Medium", "Medium"),
    category("Past clients", "past_client", "Happy clients can introduce friends or colleagues when the ask is easy.", "Referral Ask", "Wave 1", "High", "Medium"),
  ],
  food: [
    category("Event planners", "partner", "Planners repeatedly need dependable food and beverage partners.", "Email + Social Warm", "Wave 1", "High", "Medium"),
    category("Venues", "partner", "Venues maintain preferred caterer lists and see event demand early.", "Preferred Vendor Pitch", "Wave 1", "High", "Medium"),
    category("Corporate admins", "direct", "Office managers book lunches, client events, celebrations, and recurring meals.", "Retainer Pitch", "Wave 1", "High", "Medium"),
    category("Hotels and boutique inns", "partner", "Hospitality teams can refer events, welcome packages, and guest experiences.", "Referral Swap", "Wave 2", "Medium", "Low"),
    category("Nonprofits and schools", "direct", "Community organizations host recurring events and fundraisers.", "Community/Event First", "Wave 2", "Medium", "Medium"),
    category("Tourism boards and local guides", "press", "Local food discovery depends heavily on guides, maps, and publications.", "Press Submission", "Wave 3", "Medium", "Medium"),
    category("Past customers", "past_client", "Returning customers can refer private events and group orders with a simple reward.", "Referral Ask", "Wave 1", "High", "Medium"),
  ],
  nonprofit: [
    category("Local businesses", "partner", "Businesses can sponsor programs, donate services, or share audiences.", "Community/Event First", "Wave 1", "High", "Medium"),
    category("Schools and universities", "community", "Education partners can unlock volunteers, venues, and recurring programs.", "Community/Event First", "Wave 1", "High", "Medium"),
    category("Faith and community centers", "community", "Community centers hold trusted relationships and can amplify mission work.", "In Person First", "Wave 2", "Medium", "Medium"),
    category("Foundations and civic groups", "direct", "Funders and civic groups can support initiatives that match their priorities.", "Email + Social Warm", "Wave 2", "Medium", "Low"),
    category("Corporate volunteer teams", "direct", "Companies often need structured volunteer and giving opportunities.", "Retainer Pitch", "Wave 2", "Medium", "Medium"),
    category("Local press and newsletters", "press", "Mission-led stories can build credibility and attract volunteers or donors.", "Press Submission", "Wave 3", "Medium", "Medium"),
    category("Past donors and volunteers", "past_client", "Existing supporters are the warmest source of introductions and testimonials.", "Referral Ask", "Wave 1", "High", "Medium"),
  ],
  custom: [
    category("Referral partners", "partner", "Adjacent businesses can introduce warmer leads than cold outreach.", "Referral Swap", "Wave 1", "High", "Medium"),
    category("Local chambers and business groups", "community", "Business groups create credibility, events, and warm owner introductions.", "Community/Event First", "Wave 1", "Medium", "Medium"),
    category("Community organizations", "community", "Community groups concentrate trust and can help you reach local decision makers.", "In Person First", "Wave 2", "Medium", "Medium"),
    category("Corporate teams", "direct", "Companies may need repeat support through projects, events, or retainers.", "Retainer Pitch", "Wave 2", "Medium", "Low"),
    category("Past customers", "past_client", "Happy customers can generate warm referrals with a simple reward system.", "Referral Ask", "Wave 1", "High", "Medium"),
    category("Local media and newsletters", "press", "Niche media can build trust, backlinks, and evergreen discovery.", "Press Submission", "Wave 3", "Medium", "Medium"),
  ],
};

const PRESETS = {
  photo: {
    taxonomyKey: "photo",
    businessName: "Your Studio",
    businessNiche: "Photography and videography studio",
    website: "",
    markets: "Los Angeles, Orange County",
    coreOffer: "Photography and videography for weddings, social events, and brand moments.",
    averageValue: 5000,
    referralReward: 300,
    idealCustomer: "Clients who value trust, polished visuals, and smooth vendor collaboration.",
    tone: "warm",
    goals: ["referral partners", "retainers"],
    coreCategories: ["Wedding planners", "Venues", "Florists and decor teams", "Past clients"],
    customVerticals: "",
  },
  planner: {
    taxonomyKey: "planner",
    businessName: "Your Planning Studio",
    businessNiche: "Wedding and event planning studio",
    website: "",
    markets: "Austin, Dallas",
    coreOffer: "Event planning and coordination for weddings, corporate events, and milestone celebrations.",
    averageValue: 6500,
    referralReward: 250,
    idealCustomer: "Busy clients and organizations that need calm, detail-driven event execution.",
    tone: "polished",
    goals: ["referral partners", "retainers", "direct customers"],
    coreCategories: ["Venues", "Corporate HR and admin teams", "Nonprofits and gala committees", "Photographers and videographers"],
    customVerticals: "",
  },
  consulting: {
    taxonomyKey: "consulting",
    businessName: "Your Consulting Studio",
    businessNiche: "Boutique consulting agency",
    website: "",
    markets: "Chicago, New York, Remote",
    coreOffer: "Boutique consulting for small businesses that need focused strategy, operations, and growth support.",
    averageValue: 8000,
    referralReward: 500,
    idealCustomer: "Owner-led companies ready to improve systems, positioning, operations, or revenue strategy.",
    tone: "direct",
    goals: ["referral partners", "retainers", "press"],
    coreCategories: ["Complementary agencies", "Accountants and bookkeepers", "Fractional CFOs and COOs", "Coworking spaces"],
    customVerticals: "",
  },
  "local-service": {
    taxonomyKey: "local-service",
    businessName: "Your Local Service Business",
    businessNiche: "Home, repair, cleaning, or professional local service",
    website: "",
    markets: "Phoenix, Scottsdale",
    coreOffer: "Reliable local service with fast response, trustworthy execution, and clear communication.",
    averageValue: 1200,
    referralReward: 150,
    idealCustomer: "Local customers and organizations who need dependable service and trust referrals from nearby businesses.",
    tone: "direct",
    goals: ["referral partners", "direct customers"],
    coreCategories: ["Property managers", "Real estate agents", "Complementary local trades", "Past customers"],
    customVerticals: "",
  },
  "event-vendor": {
    taxonomyKey: "event-vendor",
    businessName: "Your Event Vendor Studio",
    businessNiche: "Florist, beauty, decor, entertainment, or event vendor",
    website: "",
    markets: "Nashville, Franklin",
    coreOffer: "Event vendor services that help hosts create polished, memorable celebrations.",
    averageValue: 3500,
    referralReward: 250,
    idealCustomer: "Couples, hosts, and organizations who choose vendors through planners, venues, and trusted event teams.",
    tone: "warm",
    goals: ["referral partners", "retainers", "direct customers"],
    coreCategories: ["Wedding planners", "Venues", "Photographers and videographers", "Past clients"],
    customVerticals: "",
  },
  venue: {
    taxonomyKey: "venue",
    businessName: "Your Venue",
    businessNiche: "Venue or event space",
    website: "",
    markets: "Denver, Boulder",
    coreOffer: "A flexible event space for weddings, corporate gatherings, community events, and private celebrations.",
    averageValue: 7500,
    referralReward: 500,
    idealCustomer: "Hosts and organizations who need a memorable, reliable space supported by trusted vendor partners.",
    tone: "polished",
    goals: ["referral partners", "retainers", "press"],
    coreCategories: ["Wedding planners", "Corporate HR and admin teams", "Nonprofits and gala committees", "Photographers and videographers"],
    customVerticals: "",
  },
  "real-estate": {
    taxonomyKey: "real-estate",
    businessName: "Your Real Estate Business",
    businessNiche: "Real estate, mortgage, title, or home services",
    website: "",
    markets: "Charlotte, Raleigh",
    coreOffer: "Trusted real estate guidance for buyers, sellers, owners, or referral partners.",
    averageValue: 6500,
    referralReward: 500,
    idealCustomer: "People making home decisions who rely on agents, lenders, inspectors, and trusted local experts.",
    tone: "direct",
    goals: ["referral partners", "direct customers"],
    coreCategories: ["Mortgage brokers", "Real estate agents", "Home inspectors", "Property managers"],
    customVerticals: "",
  },
  wellness: {
    taxonomyKey: "wellness",
    businessName: "Your Wellness Studio",
    businessNiche: "Wellness, fitness, coaching, or health-adjacent studio",
    website: "",
    markets: "Portland, Vancouver",
    coreOffer: "Wellness programs, classes, coaching, or services that help people feel better and build sustainable routines.",
    averageValue: 900,
    referralReward: 100,
    idealCustomer: "Individuals, employers, and communities who trust local recommendations for wellness support.",
    tone: "community-first",
    goals: ["referral partners", "retainers", "direct customers"],
    coreCategories: ["Corporate HR teams", "Local employers", "Physical therapists and chiropractors", "Past clients"],
    customVerticals: "",
  },
  food: {
    taxonomyKey: "food",
    businessName: "Your Food Business",
    businessNiche: "Restaurant, caterer, bakery, or food brand",
    website: "",
    markets: "Atlanta, Decatur",
    coreOffer: "Memorable food experiences for private events, local customers, and recurring business needs.",
    averageValue: 2500,
    referralReward: 200,
    idealCustomer: "Event hosts, offices, and community groups who choose food through trusted local recommendations.",
    tone: "warm",
    goals: ["referral partners", "retainers", "press"],
    coreCategories: ["Event planners", "Venues", "Corporate admins", "Past customers"],
    customVerticals: "",
  },
  nonprofit: {
    taxonomyKey: "nonprofit",
    businessName: "Your Organization",
    businessNiche: "Nonprofit, community program, or mission-led group",
    website: "",
    markets: "Minneapolis, Saint Paul",
    coreOffer: "A mission-led program that needs partners, sponsors, donors, volunteers, or community visibility.",
    averageValue: 1000,
    referralReward: 0,
    idealCustomer: "Community members, sponsors, donors, and partner organizations aligned with the mission.",
    tone: "community-first",
    goals: ["referral partners", "press", "direct customers"],
    coreCategories: ["Local businesses", "Schools and universities", "Foundations and civic groups", "Past donors and volunteers"],
    customVerticals: "",
  },
  custom: {
    taxonomyKey: "custom",
    businessName: "Your Business",
    businessNiche: "",
    website: "",
    markets: "Your city, Nearby city",
    coreOffer: "Describe the service, package, or result you sell.",
    averageValue: 3000,
    referralReward: 250,
    idealCustomer: "Describe the customer, buyer, or organization most likely to value your offer.",
    tone: "warm",
    goals: ["referral partners", "retainers", "direct customers"],
    coreCategories: ["Referral partners", "Local chambers and business groups", "Past customers"],
    customVerticals: "",
  },
};

const FREE_TOOLS = [
  ["Google Business Profile", "Free listing on Google Search and Maps.", "https://www.google.com/business/", "Use this first for local discovery and trust."],
  ["Apollo.io", "B2B prospecting with a free/starter path and limited credits.", "https://www.apollo.io/pricing", "Use for research, then verify before outreach."],
  ["HubSpot CRM", "Free CRM for contact and deal tracking.", "https://www.hubspot.com/products/crm", "Track statuses after the workbook is exported."],
  ["Zoho CRM", "Free CRM option for very small teams.", "https://www.zoho.com/crm/free-crm.html", "Good lightweight alternative to HubSpot."],
  ["Google Sheets", "Shared spreadsheet tracker.", "https://www.google.com/sheets/about/", "Useful if collaborators prefer Sheets over Excel."],
  ["Zapier", "Free automation tier for simple workflows.", "https://zapier.com/pricing", "Connect forms, sheets, and CRM actions later."],
  ["Canva", "Free design tool for simple marketing assets.", "https://www.canva.com/pricing/", "Create referral cards, one-sheets, and social assets."],
];

let state = {
  activeView: "leads",
  toolsOpen: true,
  selectedCategories: new Set(),
  importedLeads: [],
  savedWorkbooks: [],
  activeWorkbookId: "",
  backendUrl: "",
  ownerId: "",
  aiSettings: {
    provider: "none",
    openaiKey: "",
    openaiModel: "gpt-5-mini",
    anthropicKey: "",
    anthropicModel: "claude-sonnet-4-5",
  },
  workbook: null,
};

let elements = null;

function getElements() {
  return {
    shell: document.querySelector(".workbook-shell"),
    form: document.querySelector("#generator-form"),
    preset: document.querySelector("#preset"),
    categoryList: document.querySelector("#category-list"),
    selectCore: document.querySelector("#select-core"),
    previewContent: document.querySelector("#preview-content"),
    workbookName: document.querySelector("#workbook-name"),
    download: document.querySelector("#download-workbook"),
    toggleTools: document.querySelector("#toggle-tools"),
    collapseTools: document.querySelector("#collapse-tools"),
    saveButtons: document.querySelectorAll(".js-save-workbook"),
    navItems: document.querySelectorAll(".nav-item"),
    navButtons: document.querySelectorAll("[data-nav-view]"),
    statusButtons: document.querySelectorAll("[data-status]"),
    toolTabs: document.querySelectorAll(".tool-tabs button"),
    savedWorkbooks: document.querySelector("#savedWorkbooks"),
    loadWorkbook: document.querySelector("#load-workbook"),
    deleteWorkbook: document.querySelector("#delete-workbook"),
    exportJson: document.querySelector("#export-json"),
    importJson: document.querySelector("#import-json"),
    importJsonFile: document.querySelector("#import-json-file"),
    backendUrl: document.querySelector("#backendUrl"),
    saveBackendUrl: document.querySelector("#save-backend-url"),
    syncBackend: document.querySelector("#sync-backend"),
    storageStatus: document.querySelector("#storage-status"),
    generateAi: document.querySelector("#generate-ai"),
    saveAiSettings: document.querySelector("#save-ai-settings"),
    clearAiSettings: document.querySelector("#clear-ai-settings"),
    aiStatus: document.querySelector("#ai-status"),
    importButton: document.querySelector("#import-leads"),
    clearImports: document.querySelector("#clear-imports"),
    importStatus: document.querySelector("#import-status"),
    actionStatus: document.querySelector("#action-status"),
    metrics: {
      categories: document.querySelector("#metric-categories"),
      leads: document.querySelector("#metric-leads"),
      waves: document.querySelector("#metric-waves"),
      sheets: document.querySelector("#metric-sheets"),
    },
    fields: {
      businessNiche: document.querySelector("#businessNiche"),
      businessName: document.querySelector("#businessName"),
      website: document.querySelector("#website"),
      markets: document.querySelector("#markets"),
      coreOffer: document.querySelector("#coreOffer"),
      averageValue: document.querySelector("#averageValue"),
      referralReward: document.querySelector("#referralReward"),
      idealCustomer: document.querySelector("#idealCustomer"),
      customVerticals: document.querySelector("#customVerticals"),
      leadPaste: document.querySelector("#leadPaste"),
      tone: document.querySelector("#tone"),
      aiProvider: document.querySelector("#aiProvider"),
      openaiKey: document.querySelector("#openaiKey"),
      openaiModel: document.querySelector("#openaiModel"),
      anthropicKey: document.querySelector("#anthropicKey"),
      anthropicModel: document.querySelector("#anthropicModel"),
    },
  };
}

function category(name, segment, whyItMatters, bestApproach, defaultWave, leadQuality, volume) {
  return { name, segment, whyItMatters, bestApproach, defaultWave, leadQuality, volume };
}

function init() {
  elements = getElements();
  loadSavedState();
  loadAiSettings();
  loadPreset("photo");
  bindEvents();
  setToolsOpen(false);
  renderAiSettings();
  renderStorageUi();
  if (state.savedWorkbooks.length) {
    loadSavedWorkbook(state.savedWorkbooks[0].id, { quiet: true });
  } else {
    generateAndRender();
  }
}

function bindEvents() {
  elements.navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activateSidebarItem(button);
      activateTab(button.dataset.navView);
      if (button.dataset.openTools === "true") {
        setToolsOpen(true);
      }
      if (button.dataset.closeTools === "true") {
        setToolsOpen(false);
      }
      focusToolTarget(button.dataset.focusTarget);
      renderPreview();
    });
  });

  elements.statusButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activateSidebarItem(button);
      setActionStatus(button.dataset.status);
      if (button.dataset.openTools === "true") {
        setToolsOpen(true);
      }
      if (button.dataset.closeTools === "true") {
        setToolsOpen(false);
      }
    });
  });

  elements.toggleTools.addEventListener("click", () => {
    setToolsOpen(!state.toolsOpen);
  });

  elements.collapseTools.addEventListener("click", () => {
    setToolsOpen(false);
  });

  elements.toolTabs.forEach((button) => {
    button.addEventListener("click", () => {
      activateToolTab(button);
      if (button.dataset.navView) {
        activateTab(button.dataset.navView);
        renderPreview();
      }
      focusToolTarget(button.dataset.toolTarget);
    });
  });

  elements.preset.addEventListener("change", () => {
    loadPreset(elements.preset.value);
    generateAndRender();
  });

  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    selectCustomCategoriesFromInput();
    renderCategories();
    generateAndRender();
    setActionStatus(`Generated ${state.workbook.sheets.length}-tab workbook preview with ${state.workbook.leads.length} lead rows. Download XLSX is ready.`);
  });

  elements.selectCore.addEventListener("click", () => {
    const preset = getPreset(elements.preset.value);
    state.selectedCategories = new Set(preset.coreCategories);
    selectCustomCategoriesFromInput();
    renderCategories();
    generateAndRender();
    setActionStatus("Core verticals selected.");
  });

  elements.importButton.addEventListener("click", () => {
    importLeadRows();
  });

  elements.clearImports.addEventListener("click", () => {
    state.importedLeads = [];
    elements.fields.leadPaste.value = "";
    updateImportStatus();
    generateAndRender();
  });

  elements.saveButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const snapshot = saveWorkbook();
      await syncWorkbookToBackend(snapshot, { quiet: true });
    });
  });

  elements.loadWorkbook.addEventListener("click", () => {
    loadSavedWorkbook(elements.savedWorkbooks.value);
  });

  elements.deleteWorkbook.addEventListener("click", () => {
    deleteSavedWorkbook(elements.savedWorkbooks.value);
  });

  elements.exportJson.addEventListener("click", () => {
    exportWorkbookJson();
  });

  elements.importJson.addEventListener("click", () => {
    elements.importJsonFile.click();
  });

  elements.importJsonFile.addEventListener("change", () => {
    importWorkbookJson(elements.importJsonFile.files?.[0]);
    elements.importJsonFile.value = "";
  });

  elements.saveBackendUrl.addEventListener("click", () => {
    state.backendUrl = normalizeBackendUrl(elements.backendUrl.value);
    persistBackendSettings();
    renderStorageUi();
    setStorageStatus(state.backendUrl ? "Backup URL saved." : "Backup URL cleared. Workbooks stay on this device.");
  });

  elements.syncBackend.addEventListener("click", async () => {
    const snapshot = saveWorkbook({ quiet: true });
    await syncWorkbookToBackend(snapshot);
  });

  elements.saveAiSettings.addEventListener("click", () => {
    saveAiSettings();
  });

  elements.clearAiSettings.addEventListener("click", () => {
    clearAiSettings();
  });

  elements.generateAi.addEventListener("click", async () => {
    await generateWithAi();
  });

  elements.download.addEventListener("click", () => {
    try {
      if (!state.workbook) {
        generateAndRender();
      }
      const profile = readProfile();
      const filename = `${slugify(profile.businessName || "find-rats")}-workbook.xlsx`;
      downloadBlob(createXlsx(state.workbook.sheets), filename);
      setActionStatus(`Download started: ${filename}`);
    } catch (error) {
      setActionStatus(`Could not start the download. Try opening the site in Chrome, Safari, or GitHub Pages. ${error.message || ""}`.trim());
    }
  });

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      activateTab(button.dataset.view);
      renderPreview();
    });
  });

  Object.values(elements.fields).filter(Boolean).forEach((field) => {
    field.addEventListener("change", () => {
      if (field === elements.fields.customVerticals) {
        selectCustomCategoriesFromInput();
        renderCategories();
      }
      generateAndRender();
    });
  });

  elements.fields.customVerticals.addEventListener("input", () => {
    selectCustomCategoriesFromInput();
    renderCategories();
    generateAndRender();
  });
}

function loadPreset(key) {
  const preset = getPreset(key);
  elements.preset.value = PRESETS[key] ? key : "custom";
  elements.fields.businessNiche.value = preset.businessNiche || "";
  elements.fields.businessName.value = preset.businessName;
  elements.fields.website.value = preset.website;
  elements.fields.markets.value = preset.markets;
  elements.fields.coreOffer.value = preset.coreOffer;
  elements.fields.averageValue.value = preset.averageValue;
  elements.fields.referralReward.value = preset.referralReward;
  elements.fields.idealCustomer.value = preset.idealCustomer;
  elements.fields.customVerticals.value = preset.customVerticals || "";
  elements.fields.tone.value = preset.tone;

  document.querySelectorAll("input[name='goals']").forEach((input) => {
    input.checked = preset.goals.includes(input.value);
  });

  state.selectedCategories = new Set(preset.coreCategories);
  renderCategories();
}

function loadSavedState() {
  const savedWorkbooks = readJsonStorage(STORAGE_KEY, []);
  state.savedWorkbooks = Array.isArray(savedWorkbooks) ? savedWorkbooks.map(sanitizeWorkbookSnapshot).filter(Boolean).sort(sortByUpdatedAt) : [];
  state.backendUrl = normalizeBackendUrl(localStorageGet(BACKEND_URL_KEY) || "");
  state.ownerId = localStorageGet(OWNER_ID_KEY) || createId("owner");
  localStorageSet(OWNER_ID_KEY, state.ownerId);
}

function loadAiSettings() {
  const saved = readJsonStorage(AI_SETTINGS_KEY, {});
  state.aiSettings = {
    ...state.aiSettings,
    ...sanitizeAiSettings(saved),
  };
}

function sanitizeAiSettings(value) {
  if (!value || typeof value !== "object") return {};
  const provider = ["none", "openai", "anthropic"].includes(value.provider) ? value.provider : "none";
  return {
    provider,
    openaiKey: String(value.openaiKey || ""),
    openaiModel: String(value.openaiModel || "gpt-5-mini"),
    anthropicKey: String(value.anthropicKey || ""),
    anthropicModel: String(value.anthropicModel || "claude-sonnet-4-5"),
  };
}

function renderAiSettings() {
  if (!elements?.fields?.aiProvider) return;
  elements.fields.aiProvider.value = state.aiSettings.provider;
  elements.fields.openaiKey.value = state.aiSettings.openaiKey;
  elements.fields.openaiModel.value = state.aiSettings.openaiModel;
  elements.fields.anthropicKey.value = state.aiSettings.anthropicKey;
  elements.fields.anthropicModel.value = state.aiSettings.anthropicModel;
  updateAiStatus();
}

function readAiSettingsFromForm() {
  return sanitizeAiSettings({
    provider: elements.fields.aiProvider.value,
    openaiKey: elements.fields.openaiKey.value.trim(),
    openaiModel: elements.fields.openaiModel.value.trim() || "gpt-5-mini",
    anthropicKey: elements.fields.anthropicKey.value.trim(),
    anthropicModel: elements.fields.anthropicModel.value.trim() || "claude-sonnet-4-5",
  });
}

function saveAiSettings() {
  state.aiSettings = {
    ...state.aiSettings,
    ...readAiSettingsFromForm(),
  };
  localStorageSet(AI_SETTINGS_KEY, JSON.stringify(state.aiSettings));
  updateAiStatus("AI settings saved on this device.");
}

function clearAiSettings() {
  state.aiSettings = {
    provider: "none",
    openaiKey: "",
    openaiModel: "gpt-5-mini",
    anthropicKey: "",
    anthropicModel: "claude-sonnet-4-5",
  };
  localStorageSet(AI_SETTINGS_KEY, JSON.stringify(state.aiSettings));
  renderAiSettings();
  updateAiStatus("AI keys cleared.");
}

function updateAiStatus(message) {
  if (!elements?.aiStatus) return;
  if (message) {
    elements.aiStatus.textContent = message;
    return;
  }
  const provider = state.aiSettings.provider;
  if (provider === "openai" && state.aiSettings.openaiKey) {
    elements.aiStatus.textContent = `OpenAI ready with ${state.aiSettings.openaiModel}.`;
  } else if (provider === "anthropic" && state.aiSettings.anthropicKey) {
    elements.aiStatus.textContent = `Anthropic ready with ${state.aiSettings.anthropicModel}.`;
  } else {
    elements.aiStatus.textContent = "AI is optional. The built-in generator works without a key.";
  }
}

async function generateWithAi() {
  saveAiSettings();
  const settings = state.aiSettings;
  const providerKey = settings.provider === "openai" ? settings.openaiKey : settings.provider === "anthropic" ? settings.anthropicKey : "";
  if (!providerKey) {
    updateAiStatus("Choose OpenAI or Anthropic and add your own API key first.");
    focusToolTarget("aiProvider");
    return;
  }

  try {
    updateAiStatus("Asking AI for a sharper GTM plan...");
    const aiPlan = await requestAiPlan(readProfile(), getSelectedCategories(), settings);
    applyAiPlan(aiPlan);
    selectCustomCategoriesFromInput();
    renderCategories();
    generateAndRender();
    activateTab("overview");
    setActionStatus("AI-enhanced workbook generated. Review the rows before outreach.");
    updateAiStatus("AI plan applied.");
  } catch (error) {
    updateAiStatus(`AI request failed. ${error.message || "Use the built-in generator or try a server proxy."}`);
  }
}

async function requestAiPlan(profile, categories, settings) {
  const prompt = buildAiPrompt(profile, categories);
  const raw = settings.provider === "openai" ? await callOpenAi(prompt, settings) : await callAnthropic(prompt, settings);
  return parseAiJson(raw);
}

function buildAiPrompt(profile, categories) {
  const payload = {
    businessName: profile.businessName,
    businessNiche: profile.businessNiche,
    markets: profile.markets,
    coreOffer: profile.coreOffer,
    idealCustomer: profile.idealCustomer,
    goals: profile.goals,
    selectedCategories: categories.map((cat) => cat.name),
  };
  return `You are helping a small US business build a practical lead-generation workbook. Return only valid JSON with this shape: {"coreOffer":"...", "idealCustomer":"...", "customVerticals":["..."], "positioningNotes":["..."]}. Use concrete partner/referral/B2B verticals. Do not invent specific businesses, emails, phone numbers, or addresses. Inputs: ${JSON.stringify(payload)}`;
}

async function callOpenAi(prompt, settings) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${settings.openaiKey}`,
    },
    body: JSON.stringify({
      model: settings.openaiModel || "gpt-5-mini",
      input: prompt,
    }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error?.message || `OpenAI returned ${response.status}.`);
  }
  return extractOpenAiText(data);
}

function extractOpenAiText(data) {
  if (typeof data.output_text === "string") return data.output_text;
  const output = Array.isArray(data.output) ? data.output : [];
  const chunks = [];
  output.forEach((item) => {
    (item.content || []).forEach((content) => {
      if (typeof content.text === "string") chunks.push(content.text);
    });
  });
  return chunks.join("\n").trim();
}

async function callAnthropic(prompt, settings) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": settings.anthropicKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: settings.anthropicModel || "claude-sonnet-4-5",
      max_tokens: 1200,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error?.message || `Anthropic returned ${response.status}.`);
  }
  return (data.content || []).map((item) => item.text || "").join("\n").trim();
}

function parseAiJson(text) {
  const raw = String(text || "").trim();
  const jsonText = raw.match(/\{[\s\S]*\}/)?.[0] || raw;
  const parsed = JSON.parse(jsonText);
  return {
    coreOffer: String(parsed.coreOffer || "").trim(),
    idealCustomer: String(parsed.idealCustomer || "").trim(),
    customVerticals: Array.isArray(parsed.customVerticals) ? parsed.customVerticals.map((item) => String(item).trim()).filter(Boolean).slice(0, 16) : [],
    positioningNotes: Array.isArray(parsed.positioningNotes) ? parsed.positioningNotes.map((item) => String(item).trim()).filter(Boolean).slice(0, 8) : [],
  };
}

function applyAiPlan(aiPlan) {
  if (aiPlan.coreOffer) {
    elements.fields.coreOffer.value = aiPlan.coreOffer;
  }
  if (aiPlan.idealCustomer) {
    elements.fields.idealCustomer.value = aiPlan.idealCustomer;
  }
  const existing = parseCustomCategoryNames(elements.fields.customVerticals.value);
  const merged = uniqueStrings([...existing, ...aiPlan.customVerticals]).slice(0, 16);
  if (merged.length) {
    elements.fields.customVerticals.value = merged.join(", ");
  }
  if (aiPlan.positioningNotes.length) {
    setActionStatus(aiPlan.positioningNotes.join(" "));
  }
}

function parseCustomCategoryNames(value) {
  return String(value || "")
    .split(/[\n,]+/)
    .map((item) => item.trim().replace(/\s+/g, " "))
    .filter(Boolean);
}

function uniqueStrings(values) {
  const seen = new Set();
  return values.filter((value) => {
    const key = normalizeHeader(value);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function localStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return "";
  }
}

function localStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function persistSavedWorkbooks() {
  const ok = localStorageSet(STORAGE_KEY, JSON.stringify(state.savedWorkbooks));
  if (!ok) {
    setStorageStatus("Could not save locally. Export JSON keeps a copy.");
  }
  return ok;
}

function persistBackendSettings() {
  localStorageSet(BACKEND_URL_KEY, state.backendUrl);
}

function renderStorageUi() {
  if (elements.backendUrl) {
    elements.backendUrl.value = state.backendUrl;
  }
  if (!elements.savedWorkbooks) return;
  const options = [
    '<option value="">Current draft</option>',
    ...state.savedWorkbooks.map((workbook) => {
      const date = workbook.updatedAt ? ` - ${formatShortDate(workbook.updatedAt)}` : "";
      return `<option value="${escapeAttr(workbook.id)}">${escapeHtml(workbook.name || "Untitled workbook")}${escapeHtml(date)}</option>`;
    }),
  ];
  elements.savedWorkbooks.innerHTML = options.join("");
  elements.savedWorkbooks.value = state.activeWorkbookId || "";
  setStorageStatus(
    state.savedWorkbooks.length
      ? `${state.savedWorkbooks.length} saved workbook${state.savedWorkbooks.length === 1 ? "" : "s"} on this device.`
      : "No saved workbooks yet."
  );
}

function saveWorkbook(options = {}) {
  selectCustomCategoriesFromInput();
  renderCategories();
  generateAndRender();
  const snapshot = buildWorkbookSnapshot();
  const existingIndex = state.savedWorkbooks.findIndex((workbook) => workbook.id === snapshot.id);
  if (existingIndex >= 0) {
    state.savedWorkbooks.splice(existingIndex, 1, snapshot);
  } else {
    state.savedWorkbooks.unshift(snapshot);
  }
  state.savedWorkbooks.sort(sortByUpdatedAt);
  state.activeWorkbookId = snapshot.id;
  persistSavedWorkbooks();
  renderStorageUi();
  if (!options.quiet) {
    setActionStatus(`${snapshot.name} saved.`);
    setStorageStatus(`${snapshot.name} saved on this device.`);
  }
  return snapshot;
}

function buildWorkbookSnapshot() {
  const profile = readProfile();
  const now = new Date().toISOString();
  const previous = state.savedWorkbooks.find((workbook) => workbook.id === state.activeWorkbookId);
  const name = profile.businessName || profile.businessNiche || "Untitled workbook";
  return {
    schemaVersion: 1,
    appName: APP_NAME,
    appVersion: APP_VERSION,
    id: state.activeWorkbookId || createId("workbook"),
    name,
    createdAt: previous?.createdAt || now,
    updatedAt: now,
    profile,
    selectedCategories: Array.from(state.selectedCategories),
    importedLeads: state.importedLeads,
    activeView: state.activeView,
  };
}

function loadSavedWorkbook(id, options = {}) {
  if (!id) {
    if (!options.quiet) setStorageStatus("Choose a saved workbook first.");
    return;
  }
  const snapshot = state.savedWorkbooks.find((workbook) => workbook.id === id);
  if (!snapshot) {
    if (!options.quiet) setStorageStatus("That workbook is not saved on this device.");
    return;
  }
  applyWorkbookSnapshot(snapshot);
  renderStorageUi();
  if (!options.quiet) {
    setActionStatus(`${snapshot.name} opened.`);
    setStorageStatus(`${snapshot.name} opened.`);
  }
}

function applyWorkbookSnapshot(snapshot) {
  const profile = snapshot.profile || {};
  const presetKey = PRESETS[profile.presetKey] ? profile.presetKey : PRESETS[profile.taxonomyKey] ? profile.taxonomyKey : "custom";
  elements.preset.value = presetKey;
  elements.fields.businessNiche.value = profile.businessNiche || "";
  elements.fields.businessName.value = profile.businessName || "";
  elements.fields.website.value = profile.website || "";
  elements.fields.markets.value = Array.isArray(profile.markets) ? profile.markets.join(", ") : "";
  elements.fields.coreOffer.value = profile.coreOffer || "";
  elements.fields.averageValue.value = Number(profile.averageValue || 0);
  elements.fields.referralReward.value = Number(profile.referralReward || 0);
  elements.fields.idealCustomer.value = profile.idealCustomer || "";
  elements.fields.customVerticals.value = profile.customVerticals || "";
  elements.fields.tone.value = profile.tone || "warm";

  const goals = Array.isArray(profile.goals) ? profile.goals : [];
  document.querySelectorAll("input[name='goals']").forEach((input) => {
    input.checked = goals.includes(input.value);
  });

  state.activeWorkbookId = snapshot.id;
  state.importedLeads = Array.isArray(snapshot.importedLeads) ? snapshot.importedLeads : [];
  state.selectedCategories = new Set(Array.isArray(snapshot.selectedCategories) ? snapshot.selectedCategories : getPreset(presetKey).coreCategories);
  state.activeView = snapshot.activeView || "leads";
  activateTab(state.activeView);
  renderCategories();
  generateAndRender();
}

function deleteSavedWorkbook(id) {
  if (!id) {
    setStorageStatus("Choose a saved workbook to delete.");
    return;
  }
  const snapshot = state.savedWorkbooks.find((workbook) => workbook.id === id);
  state.savedWorkbooks = state.savedWorkbooks.filter((workbook) => workbook.id !== id);
  if (state.activeWorkbookId === id) {
    state.activeWorkbookId = "";
  }
  persistSavedWorkbooks();
  renderStorageUi();
  setActionStatus(snapshot ? `${snapshot.name} deleted from this device.` : "Workbook deleted from this device.");
}

function exportWorkbookJson() {
  const current = buildWorkbookSnapshot();
  const workbooks = mergeWorkbookSnapshots([...state.savedWorkbooks, current]);
  const payload = {
    appName: APP_NAME,
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    workbooks,
  };
  const filename = `${slugify(current.name || "find-rats")}-find-rats.json`;
  downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), filename);
  setStorageStatus(`Exported ${workbooks.length} workbook${workbooks.length === 1 ? "" : "s"}.`);
}

function importWorkbookJson(file) {
  if (!file) {
    setStorageStatus("Choose a JSON file first.");
    return;
  }
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const payload = JSON.parse(String(reader.result || "{}"));
      const imported = normalizeWorkbookImport(payload);
      if (!imported.length) {
        throw new Error("No Find Rats workbooks found in that file.");
      }
      state.savedWorkbooks = mergeWorkbookSnapshots([...state.savedWorkbooks, ...imported]);
      persistSavedWorkbooks();
      applyWorkbookSnapshot(imported[0]);
      renderStorageUi();
      setActionStatus(`${imported[0].name} imported.`);
      setStorageStatus(`Imported ${imported.length} workbook${imported.length === 1 ? "" : "s"}.`);
    } catch (error) {
      setStorageStatus(error.message || "Could not import that JSON file.");
    }
  });
  reader.readAsText(file);
}

function normalizeWorkbookImport(payload) {
  const candidates = Array.isArray(payload) ? payload : Array.isArray(payload.workbooks) ? payload.workbooks : [payload];
  return candidates.map(sanitizeWorkbookSnapshot).filter(Boolean);
}

function sanitizeWorkbookSnapshot(value) {
  if (!value || typeof value !== "object") return null;
  const profile = value.profile && typeof value.profile === "object" ? value.profile : null;
  if (!profile) return null;
  const now = new Date().toISOString();
  const id = String(value.id || createId("workbook"));
  return {
    schemaVersion: 1,
    appName: APP_NAME,
    appVersion: String(value.appVersion || APP_VERSION),
    id,
    name: String(value.name || profile.businessName || profile.businessNiche || "Untitled workbook").slice(0, 90),
    createdAt: String(value.createdAt || value.updatedAt || now),
    updatedAt: String(value.updatedAt || now),
    profile: {
      presetKey: String(profile.presetKey || "custom"),
      taxonomyKey: String(profile.taxonomyKey || "custom"),
      businessNiche: String(profile.businessNiche || ""),
      businessName: String(profile.businessName || ""),
      website: String(profile.website || ""),
      markets: Array.isArray(profile.markets) ? profile.markets.map(String).slice(0, 8) : parseMarkets(String(profile.markets || "")),
      coreOffer: String(profile.coreOffer || ""),
      averageValue: Number(profile.averageValue || 0),
      referralReward: Number(profile.referralReward || 0),
      idealCustomer: String(profile.idealCustomer || ""),
      customVerticals: String(profile.customVerticals || ""),
      tone: String(profile.tone || "warm"),
      goals: Array.isArray(profile.goals) ? profile.goals.map(String) : [],
    },
    selectedCategories: Array.isArray(value.selectedCategories) ? value.selectedCategories.map(String).slice(0, 64) : [],
    importedLeads: Array.isArray(value.importedLeads) ? value.importedLeads.slice(0, 1000) : [],
    activeView: ["overview", "leads", "plan", "templates", "tools"].includes(value.activeView) ? value.activeView : "leads",
  };
}

function mergeWorkbookSnapshots(workbooks) {
  const byId = new Map();
  workbooks.map(sanitizeWorkbookSnapshot).filter(Boolean).forEach((workbook) => {
    const existing = byId.get(workbook.id);
    if (!existing || new Date(workbook.updatedAt).getTime() >= new Date(existing.updatedAt).getTime()) {
      byId.set(workbook.id, workbook);
    }
  });
  return Array.from(byId.values()).sort(sortByUpdatedAt).slice(0, 50);
}

function sortByUpdatedAt(a, b) {
  return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
}

async function syncWorkbookToBackend(snapshot, options = {}) {
  if (!state.backendUrl) {
    if (!options.quiet) setStorageStatus("Saved on this device. Add a backup URL to sync online.");
    return;
  }
  try {
    const response = await fetch(`${state.backendUrl}/api/workbooks`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-find-rats-owner": state.ownerId,
      },
      body: JSON.stringify({
        id: snapshot.id,
        name: snapshot.name,
        payload: snapshot,
      }),
    });
    if (!response.ok) {
      throw new Error(`Backup returned ${response.status}.`);
    }
    const remoteWorkbooks = await fetchBackendWorkbooks();
    if (remoteWorkbooks.length) {
      state.savedWorkbooks = mergeWorkbookSnapshots([...state.savedWorkbooks, ...remoteWorkbooks]);
      persistSavedWorkbooks();
      renderStorageUi();
    }
    setStorageStatus(`${snapshot.name} synced to backup.`);
  } catch (error) {
    setStorageStatus(`Could not sync backup. ${error.message || "Check the URL."}`);
  }
}

async function fetchBackendWorkbooks() {
  if (!state.backendUrl) return [];
  const response = await fetch(`${state.backendUrl}/api/workbooks`, {
    headers: {
      "x-find-rats-owner": state.ownerId,
    },
  });
  if (!response.ok) {
    throw new Error(`Backup returned ${response.status}.`);
  }
  const data = await response.json();
  return normalizeWorkbookImport(data);
}

function normalizeBackendUrl(value) {
  return String(value || "").trim().replace(/\/+$/g, "");
}

function createId(prefix) {
  const random = globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}_${random}`;
}

function formatShortDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function readProfile() {
  const preset = getPreset(elements.preset.value);
  const goals = Array.from(document.querySelectorAll("input[name='goals']:checked")).map((item) => item.value);
  return {
    presetKey: elements.preset.value,
    taxonomyKey: preset.taxonomyKey,
    businessNiche: elements.fields.businessNiche.value.trim(),
    businessName: elements.fields.businessName.value.trim(),
    website: elements.fields.website.value.trim(),
    markets: parseMarkets(elements.fields.markets.value),
    coreOffer: elements.fields.coreOffer.value.trim(),
    averageValue: Number(elements.fields.averageValue.value || 0),
    referralReward: Number(elements.fields.referralReward.value || 0),
    idealCustomer: elements.fields.idealCustomer.value.trim(),
    customVerticals: elements.fields.customVerticals.value.trim(),
    tone: elements.fields.tone.value,
    goals,
  };
}

function getPreset(key) {
  return PRESETS[key] || PRESETS.custom;
}

function parseMarkets(value) {
  return value
    .split(",")
    .map((market) => market.trim())
    .filter(Boolean)
    .slice(0, 8);
}

function getAllCategories() {
  const profile = readProfile();
  const baseCategories = CATEGORY_TAXONOMIES[profile.taxonomyKey] || CATEGORY_TAXONOMIES.custom;
  return mergeCategories(baseCategories, parseCustomCategories(profile));
}

function getSelectedCategories() {
  return getAllCategories().filter((item) => state.selectedCategories.has(item.name));
}

function renderCategories() {
  const preset = getPreset(elements.preset.value);
  elements.categoryList.innerHTML = getAllCategories()
    .map((item) => {
      const checked = state.selectedCategories.has(item.name) ? "checked" : "";
      const core = preset.coreCategories.includes(item.name) ? '<span class="badge gold">core</span>' : "";
      return `
        <label class="category-card">
          <input type="checkbox" data-category="${escapeAttr(item.name)}" ${checked} />
          <span>
            <span class="category-title">
              <span>${escapeHtml(item.name)}</span>
              ${core || `<span class="badge">${escapeHtml(item.segment)}</span>`}
            </span>
            <p>${escapeHtml(item.whyItMatters)}</p>
          </span>
        </label>
      `;
    })
    .join("");

  elements.categoryList.querySelectorAll("input[type='checkbox']").forEach((input) => {
    input.addEventListener("change", () => {
      if (input.checked) {
        state.selectedCategories.add(input.dataset.category);
      } else {
        state.selectedCategories.delete(input.dataset.category);
      }
      generateAndRender();
    });
  });
}

function selectCustomCategoriesFromInput() {
  parseCustomCategories(readProfile()).forEach((cat) => state.selectedCategories.add(cat.name));
}

function parseCustomCategories(profile) {
  return String(profile.customVerticals || "")
    .split(/[\n,]+/)
    .map((name) => name.trim().replace(/\s+/g, " "))
    .filter(Boolean)
    .slice(0, 16)
    .map((name, index) => {
      const niche = profile.businessNiche || profile.businessName || "this business";
      const wave = index < 5 ? "Wave 1" : index < 11 ? "Wave 2" : "Wave 3";
      const approach = index % 3 === 0 ? "Email + Social Warm" : index % 3 === 1 ? "Referral Swap" : "Community/Event First";
      return category(
        name,
        "custom",
        `${name} is a user-defined vertical that may open warm introductions for ${niche}.`,
        approach,
        wave,
        "User defined",
        "User defined"
      );
    });
}

function mergeCategories(baseCategories, customCategories) {
  const seen = new Set();
  return [...baseCategories, ...customCategories].filter((cat) => {
    const key = normalizeHeader(cat.name);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function generateAndRender() {
  const profile = readProfile();
  const categories = getSelectedCategories();
  const generatedLeads = buildLeads(profile, categories);
  const importedLeads = state.importedLeads.map((lead, index) =>
    normalizeImportedLead(profile, categories, lead, generatedLeads.length + index + 1)
  );
  const leads = [...importedLeads, ...generatedLeads.map((lead, index) => ({ ...lead, number: importedLeads.length + index + 1 }))];
  const waves = buildWaves(categories, leads);
  const templates = buildTemplates(profile, categories);
  const scripts = buildScripts(profile);
  const referral = buildReferralRows(profile);
  const playbook = buildPlaybook(profile, categories);
  const sheets = buildWorkbookSheets(profile, categories, leads, waves, templates, scripts, referral, playbook, importedLeads);

  state.workbook = { profile, categories, leads, generatedLeads, importedLeads, waves, templates, scripts, referral, playbook, sheets };
  updateImportStatus();
  updateMetrics();
  renderPreview();
}

function updateMetrics() {
  elements.metrics.categories.textContent = state.workbook.categories.length;
  elements.metrics.leads.textContent = state.workbook.leads.length;
  elements.metrics.waves.textContent = state.workbook.waves.length;
  elements.metrics.sheets.textContent = state.workbook.sheets.length;
}

function buildLeads(profile, categories) {
  const markets = profile.markets.length ? profile.markets : ["Primary market"];
  const rows = [];
  let rowNumber = 1;
  categories.forEach((cat) => {
    markets.slice(0, 4).forEach((market, marketIndex) => {
      const perMarket = cat.segment === "press" ? 1 : marketIndex === 0 ? 3 : 2;
      for (let index = 0; index < perMarket; index += 1) {
        rows.push({
          number: rowNumber,
          businessName: buildResearchTargetName(cat, market, index + 1),
          market,
          category: cat.name,
          contactName: "",
          contactTitle: "",
          email: "",
          phone: "",
          address: "",
          instagram: "",
          linkedIn: "",
          website: "",
          sourceUrl: "",
          whyTheyMatter: buildRationale(profile, cat, market),
          offerAngle: buildOfferAngle(profile, cat),
          approach: cat.bestApproach,
          wave: cat.defaultWave,
          status: "Not Started",
          priority: cat.defaultWave === "Wave 1" ? "Tier 1 - Anchor" : cat.defaultWave === "Wave 2" ? "Tier 2 - Network" : "Tier 3 - Amplifier",
          confidence: CONFIDENCE_UNVERIFIED,
          lastVerified: "",
          notes: `Research needed. Start with: ${buildSearchQueries(profile, cat, market)[0]}`,
          rowType: "Generated research target",
        });
        rowNumber += 1;
      }
    });
  });
  return rows;
}

function importLeadRows() {
  const rawText = elements.fields.leadPaste.value.trim();
  if (!rawText) {
    state.importedLeads = [];
    updateImportStatus("Paste rows first, then import.");
    generateAndRender();
    return;
  }

  try {
    const parsedRows = parseLeadTable(rawText);
    state.importedLeads = parsedRows;
    updateImportStatus();
    generateAndRender();
  } catch (error) {
    updateImportStatus(error.message || "Could not import those rows.");
  }
}

function parseLeadTable(text) {
  const rows = parseDelimitedRows(text);
  if (rows.length < 2) {
    throw new Error("Add a header row and at least one lead row.");
  }
  const headers = rows[0].map(normalizeHeader);
  const dataRows = rows
    .slice(1)
    .map((row) => row.map((cell) => cell.trim()))
    .filter((row) => row.some(Boolean));

  if (!dataRows.length) {
    throw new Error("No lead rows found after the header.");
  }

  return dataRows.map((row) => {
    const record = {};
    headers.forEach((header, index) => {
      const field = headerToField(header);
      if (field) {
        record[field] = row[index] || "";
      }
    });
    return record;
  });
}

function parseDelimitedRows(text) {
  const lines = text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .filter((line) => line.trim());
  const delimiter = inferDelimiter(lines[0] || "");
  if (delimiter === "\t") {
    return lines.map((line) => line.split("\t"));
  }
  return parseCsv(text);
}

function inferDelimiter(headerLine) {
  const tabCount = (headerLine.match(/\t/g) || []).length;
  const commaCount = (headerLine.match(/,/g) || []).length;
  return tabCount > commaCount ? "\t" : ",";
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"' && inQuotes && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell);
      if (row.some((value) => value.trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  row.push(cell);
  if (row.some((value) => value.trim())) rows.push(row);
  return rows;
}

function normalizeHeader(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function headerToField(header) {
  const aliases = {
    business: "businessName",
    "business name": "businessName",
    organization: "businessName",
    "organization name": "businessName",
    company: "businessName",
    "company name": "businessName",
    vendor: "businessName",
    studio: "businessName",
    "vendor studio": "businessName",
    market: "market",
    city: "market",
    location: "market",
    category: "category",
    vertical: "category",
    "contact name": "contactName",
    contact: "contactName",
    name: "contactName",
    "contact title": "contactTitle",
    title: "contactTitle",
    role: "contactTitle",
    email: "email",
    "email address": "email",
    phone: "phone",
    number: "phone",
    "phone number": "phone",
    address: "address",
    instagram: "instagram",
    ig: "instagram",
    linkedin: "linkedIn",
    "linked in": "linkedIn",
    website: "website",
    url: "website",
    "source url": "sourceUrl",
    source: "sourceUrl",
    "why they matter": "whyTheyMatter",
    rationale: "whyTheyMatter",
    approach: "approach",
    wave: "wave",
    status: "status",
    priority: "priority",
    confidence: "confidence",
    notes: "notes",
  };
  return aliases[header] || "";
}

function normalizeImportedLead(profile, categories, sourceLead, number) {
  const category = resolveCategory(sourceLead.category, categories);
  const market = sourceLead.market || profile.markets[0] || "Imported market";
  const confidence = sourceLead.confidence || inferConfidence(sourceLead);
  return {
    number,
    businessName: sourceLead.businessName || "Imported lead",
    market,
    category: category.name,
    contactName: sourceLead.contactName || "",
    contactTitle: sourceLead.contactTitle || "",
    email: sourceLead.email || "",
    phone: sourceLead.phone || "",
    address: sourceLead.address || "",
    instagram: sourceLead.instagram || "",
    linkedIn: sourceLead.linkedIn || "",
    website: sourceLead.website || "",
    sourceUrl: sourceLead.sourceUrl || sourceLead.website || "",
    whyTheyMatter: sourceLead.whyTheyMatter || buildRationale(profile, category, market),
    offerAngle: buildOfferAngle(profile, category),
    approach: sourceLead.approach || category.bestApproach,
    wave: normalizeWave(sourceLead.wave) || category.defaultWave,
    status: sourceLead.status || "Not Started",
    priority: sourceLead.priority || (category.defaultWave === "Wave 1" ? "Tier 1 - Anchor" : "Tier 2 - Network"),
    confidence,
    lastVerified: /^verified|^high$/i.test(confidence) ? new Date().toISOString().slice(0, 10) : "",
    notes: sourceLead.notes || "Imported by user. Verify source before outreach.",
    rowType: "Imported lead",
  };
}

function resolveCategory(inputCategory, categories) {
  if (!categories.length) {
    return category("Imported leads", "partner", "Imported rows supplied by the user.", "Email + Social Warm", "Wave 1", "Medium", "Medium");
  }
  const normalized = normalizeHeader(inputCategory || "");
  const exact = categories.find((item) => normalizeHeader(item.name) === normalized);
  if (exact) return exact;
  const partial = categories.find((item) => normalizeHeader(item.name).includes(normalized) || normalized.includes(normalizeHeader(item.name)));
  return partial || categories[0];
}

function inferConfidence(sourceLead) {
  if (sourceLead.email || sourceLead.phone || sourceLead.address || sourceLead.website || sourceLead.instagram || sourceLead.linkedIn) {
    return "User Supplied";
  }
  return CONFIDENCE_UNVERIFIED;
}

function normalizeWave(value) {
  const match = String(value || "").match(/[1-4]/);
  return match ? `Wave ${match[0]}` : "";
}

function updateImportStatus(message) {
  if (!elements?.importStatus) return;
  if (message) {
    elements.importStatus.textContent = message;
    return;
  }
  const count = state.importedLeads.length;
  elements.importStatus.textContent = count ? `${count} imported lead row${count === 1 ? "" : "s"} will be included first in the workbook.` : "No imported rows yet.";
}

function setActionStatus(message) {
  if (!elements?.actionStatus) return;
  elements.actionStatus.textContent = message;
}

function buildResearchTargetName(cat, market, index) {
  const suffix = index === 1 ? "Anchor" : index === 2 ? "Network" : "Amplifier";
  return `${market} ${cat.name} ${suffix} research target`;
}

function buildRationale(profile, cat, market) {
  const goalText = profile.goals.length ? profile.goals.join(", ") : "lead generation";
  const niche = profile.businessNiche ? ` for a ${profile.businessNiche}` : "";
  return `${cat.name} in ${market} can support ${goalText}${niche} because ${cat.whyItMatters.toLowerCase()}`;
}

function buildOfferAngle(profile, cat) {
  const reward = referralRewardLabel(profile);
  const offer = trimSentence(profile.coreOffer || "your core service");
  const map = {
    partner: `Offer a trusted partner intro, co-marketing idea, and ${reward}. Tie it to ${offer}.`,
    direct: `Lead with a simple retainer or project package for ${offer}.`,
    community: `Lead with respect, community value, and a low-pressure intro before pitching ${offer}.`,
    press: `Submit a strong story angle, best work, and proof that the feature serves their audience.`,
    past_client: `Thank them first, then make the referral ask easy with ${reward}.`,
  };
  return map[cat.segment] || `Connect the conversation to ${offer}.`;
}

function buildSearchQueries(profile, cat, market) {
  const cleanMarket = market || "near me";
  return [
    `${cat.name} ${cleanMarket}`,
    `${cat.name} ${cleanMarket} Instagram`,
    `${cat.name} ${cleanMarket} preferred vendor`,
    `${cat.name} ${cleanMarket} contact`,
  ].filter((query) => !/login|password|private|scrape|personal email/i.test(query));
}

function buildWaves(categories, leads) {
  return ["Wave 1", "Wave 2", "Wave 3"].map((wave, index) => {
    const waveCategories = categories.filter((cat) => cat.defaultWave === wave);
    const leadCount = leads.filter((lead) => lead.wave === wave).length;
    return {
      wave,
      timing: index === 0 ? "Month 1" : index === 1 ? "Month 2" : "Month 3",
      targetCategories: waveCategories.map((cat) => cat.name).join(", ") || "Optional lower-priority categories",
      leadCount,
      channel: index === 0 ? "Email + social warm-up" : index === 1 ? "DM, email, and in-person" : "Press, directories, and expansion",
      warmUp: "Follow, verify, and add one specific observation before outreach.",
      sendAction: "Send the category-specific template with one personalization placeholder completed.",
      followUp: "Follow up once after 5-7 business days, then move to nurture.",
      successMetric: index === 0 ? "5 warm replies or 2 intro calls" : index === 1 ? "3 partner conversations" : "2 credibility wins or directory updates",
    };
  });
}

function buildTemplates(profile, categories) {
  return categories.slice(0, 8).map((cat) => {
    const subject = subjectFor(profile, cat);
    const opener = openerFor(profile.tone, cat);
    const body = `${opener}\n\nI am reaching out because [SPECIFIC THING YOU NOTICED] made it clear that ${cat.name.toLowerCase()} could be a strong fit for ${profile.businessName || "our business"}.\n\n${cat.whyItMatters} I would love to explore a simple partner path: ${buildOfferAngle(profile, cat)}\n\nWould it be worth a short intro next week?\n\n${CAN_SPAM_FOOTER}`;
    return {
      category: cat.name,
      channel: cat.segment === "press" ? "Email submission" : cat.segment === "past_client" ? "Email or text" : "Email + social warm-up",
      tone: profile.tone,
      subject,
      body,
      placeholders: "[SPECIFIC THING YOU NOTICED]",
      complianceFooter: "Included by fixed app text",
    };
  });
}

function subjectFor(profile, cat) {
  if (cat.segment === "press") return `${profile.businessName || "Our studio"} submission idea for [PUBLICATION]`;
  if (cat.segment === "past_client") return `A quick thank-you and a referral idea`;
  if (cat.bestApproach === "Retainer Pitch") return `${profile.businessName || "Our studio"} retainer idea for [ORGANIZATION]`;
  return `${profile.businessName || "Our studio"} x [PARTNER NAME]`;
}

function openerFor(tone, cat) {
  const toneMap = {
    polished: "Hi [NAME], I wanted to send a thoughtful note after spending time with your recent work.",
    warm: "Hi [NAME], I have been following your work and wanted to reach out personally.",
    direct: "Hi [NAME], I am reaching out with a focused partnership idea.",
    "community-first": "Hi [NAME], I wanted to approach this with respect for the community and relationships you have built.",
    luxury: "Hi [NAME], your work has the kind of care and restraint that premium clients remember.",
    casual: "Hi [NAME], quick note because your work caught my eye.",
  };
  return toneMap[tone] || toneMap.polished;
}

function buildScripts(profile) {
  const reward = referralRewardLabel(profile);
  return [
    ["Instagram comment", "Warm-up", "Loved the way you handled [SPECIFIC DETAIL] in this event. The pacing and design felt really intentional."],
    ["Short DM", "DM First", `Hi [NAME], your work with [SPECIFIC PROJECT] caught my eye. I run ${profile.businessName || "a small business"} and had a specific collaboration idea that could help both of us reach warmer clients.`],
    ["Phone opener", "Call First", `Hi [NAME], this is [YOUR NAME] from ${profile.businessName || "the studio"}. I am not calling with a generic pitch; I am researching a small group of local partners and thought your team could be a fit.`],
    ["In-person intro", "Community/Event First", "I wanted to introduce myself respectfully first, learn how you prefer vendors to approach your community, and see whether there is a helpful way to support upcoming events."],
    ["Past client ask", "Referral Ask", `Thank you again for trusting us. If someone in your circle is planning something similar, I would be grateful for an introduction. We currently offer a ${reward} after a booked referral.`],
  ];
}

function buildReferralRows(profile) {
  const hasCashReward = Number(profile.referralReward) > 0;
  const reward = hasCashReward ? `$${profile.referralReward}` : "a non-cash thank-you, public recognition, donation acknowledgment, or mutual referral";
  return [
    ["Referral rule", hasCashReward ? `Pay ${reward} after the referred client books and pays deposit.` : `Offer ${reward} after the referral becomes a qualified opportunity.`],
    ["Who to ask first", "Past clients, planners, venues, community leaders, and vendors who already trust your work."],
    ["When to ask", "After gallery delivery, after a successful event, or when sending a thank-you note."],
    ["Tracking rule", "No reward is due until the booking is confirmed and deposit is paid."],
    ["Thank-you action", "Send handwritten note, public thanks if appropriate, and prompt reward payment."],
  ];
}

function referralRewardLabel(profile) {
  return Number(profile.referralReward) > 0 ? `$${profile.referralReward} referral reward` : "non-cash thank-you or mutual referral";
}

function buildPlaybook(profile, categories) {
  return categories.map((cat) => {
    const steps = [
      "Verify the business and find the right public contact channel.",
      "Warm the relationship with one specific, genuine interaction.",
      `Use the ${cat.bestApproach} approach and complete every personalization placeholder.`,
      "Follow up once after 5-7 business days.",
      "Move the lead to nurture if there is no clear next step.",
    ];
    return [cat.name, cat.bestApproach, steps.join(" ")];
  });
}

function buildWorkbookSheets(profile, categories, leads, waves, templates, scripts, referral, playbook, importedLeads = []) {
  const generatedAt = new Date().toISOString().slice(0, 10);
  const goals = profile.goals.join(", ");
  return [
    {
      name: "Start Here",
      rows: [
        [APP_NAME, ""],
        ["Business", profile.businessName],
        ["Markets", profile.markets.join(", ")],
        ["Generated", generatedAt],
        ["Mode", "Strategy + import MVP. No scraping, no server storage, no invented contact data."],
        ["Imported lead rows", importedLeads.length],
        ["First 7 days", "Verify the first 20 Tier 1 rows, add real source URLs, warm the relationship, then send the matching template."],
        ["Compliance", "Use verified public business channels, personalize outreach, and include opt-out language where required."],
      ],
    },
    {
      name: "Business Inputs",
      rows: [
        ["Field", "Value"],
        ["Business type", profile.taxonomyKey],
        ["Business niche", profile.businessNiche],
        ["Business name", profile.businessName],
        ["Website", profile.website],
        ["Markets", profile.markets.join(", ")],
        ["Core offer", profile.coreOffer],
        ["Average project value", profile.averageValue],
        ["Ideal customer", profile.idealCustomer],
        ["Goals", goals],
        ["Referral reward", profile.referralReward],
        ["Tone", profile.tone],
        ["Custom verticals", profile.customVerticals],
      ],
    },
    {
      name: "Category Map",
      rows: [
        ["Category", "Segment", "Why it matters", "Lead quality", "Volume", "Best approach", "Wave", "Example search queries", "Free tools"],
        ...categories.map((cat) => [
          cat.name,
          cat.segment,
          cat.whyItMatters,
          cat.leadQuality,
          cat.volume,
          cat.bestApproach,
          cat.defaultWave,
          profile.markets.map((market) => buildSearchQueries(profile, cat, market)[0]).join(" | "),
          "Google Business Profile, Apollo.io, HubSpot/Zoho CRM, Google Sheets",
        ]),
      ],
    },
    {
      name: "Lead Research List",
      rows: [
        ["#", "Row Type", "Business / Organization", "Market", "Category", "Contact Name", "Contact Title", "Email", "Phone", "Address", "Instagram", "LinkedIn", "Website", "Source URL", "Why They Matter", "Offer Angle", "Approach", "Wave", "Status", "Priority", "Confidence", "Last Verified", "Notes"],
        ...leads.map((lead) => [
          lead.number,
          lead.rowType,
          lead.businessName,
          lead.market,
          lead.category,
          lead.contactName,
          lead.contactTitle,
          lead.email,
          lead.phone,
          lead.address,
          lead.instagram,
          lead.linkedIn,
          lead.website,
          lead.sourceUrl,
          lead.whyTheyMatter,
          lead.offerAngle,
          lead.approach,
          lead.wave,
          lead.status,
          lead.priority,
          lead.confidence,
          lead.lastVerified,
          lead.notes,
        ]),
      ],
    },
    {
      name: "Imported Leads",
      rows: [
        ["#", "Business / Organization", "Market", "Category", "Contact Name", "Contact Title", "Email", "Phone", "Address", "Instagram", "LinkedIn", "Website", "Source URL", "Why They Matter", "Approach", "Wave", "Priority", "Confidence", "Notes"],
        ...(importedLeads.length
          ? importedLeads.map((lead) => [
              lead.number,
              lead.businessName,
              lead.market,
              lead.category,
              lead.contactName,
              lead.contactTitle,
              lead.email,
              lead.phone,
              lead.address,
              lead.instagram,
              lead.linkedIn,
              lead.website,
              lead.sourceUrl,
              lead.whyTheyMatter,
              lead.approach,
              lead.wave,
              lead.priority,
              lead.confidence,
              lead.notes,
            ])
          : [["", "Paste CSV/TSV rows in the website to populate this sheet.", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]]),
      ],
    },
    {
      name: "Outreach Waves",
      rows: [
        ["Wave", "Timing", "Target categories", "Lead count", "Channel", "Warm-up action", "Send action", "Follow-up action", "Success metric"],
        ...waves.map((wave) => [wave.wave, wave.timing, wave.targetCategories, wave.leadCount, wave.channel, wave.warmUp, wave.sendAction, wave.followUp, wave.successMetric]),
      ],
    },
    {
      name: "Email Templates",
      rows: [
        ["Category", "Channel", "Tone", "Subject", "Body", "Placeholders Used", "Compliance Footer"],
        ...templates.map((template) => [template.category, template.channel, template.tone, template.subject, template.body, template.placeholders, template.complianceFooter]),
      ],
    },
    {
      name: "DM and Call Scripts",
      rows: [["Script", "Approach", "Copy"], ...scripts],
    },
    {
      name: "Referral Program",
      rows: [["Item", "Guidance"], ...referral, [], ["Referrer", "Relationship", "Referral Date", "Referred Lead", "Project Value", "Status", "Reward Due", "Paid Date", "Thank-you Action"]],
    },
    {
      name: "Free Tools",
      rows: [["Tool", "Use", "Link", "How to use it"], ...FREE_TOOLS],
    },
    {
      name: "Approach Playbook",
      rows: [["Category", "Approach", "Steps"], ...playbook],
    },
    {
      name: "Sources Compliance",
      rows: [
        ["Area", "Guidance"],
        ["Source policy", "Every real contact row should include a public source URL before outreach."],
        ["Confidence policy", "Contact fields are Unverified until a human verifies them."],
        ["AI policy", "MVP uses deterministic templates. Future AI calls must use fixed categories, schemas, evals, and code-level validation."],
        ["CAN-SPAM", CAN_SPAM_FOOTER],
        ["No bulk spam", "This workbook is for low-volume personalized outreach and relationship building."],
        ["Version", APP_VERSION],
        ["Generated", generatedAt],
      ],
    },
  ];
}

function renderPreview() {
  if (!state.workbook) return;
  const labels = {
    overview: "Overview",
    leads: "Lead Research List",
    plan: "Outreach Waves",
    templates: "Email Templates",
    tools: "Free Tools",
  };
  if (elements.workbookName) {
    elements.workbookName.textContent = labels[state.activeView] || "Lead Research List";
  }
  if (state.activeView === "overview") {
    renderOverview();
  } else if (state.activeView === "plan") {
    renderPlan();
  } else if (state.activeView === "templates") {
    renderTemplates();
  } else if (state.activeView === "tools") {
    renderTools();
  } else {
    renderLeads();
  }
  resetSheetScroll();
}

function activateTab(view) {
  state.activeView = ["overview", "leads", "plan", "templates", "tools"].includes(view) ? view : "leads";
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === state.activeView);
  });
  updateSidebarActiveState(state.activeView);
}

function setToolsOpen(isOpen) {
  state.toolsOpen = Boolean(isOpen);
  if (!elements?.shell || !elements?.toggleTools) return;
  elements.shell.classList.toggle("tools-collapsed", !state.toolsOpen);
  elements.toggleTools.setAttribute("aria-expanded", String(state.toolsOpen));
  elements.toggleTools.textContent = state.toolsOpen ? "Tools ⇠" : "Tools ⇢";
}

function activateSidebarItem(activeItem) {
  if (!activeItem?.classList?.contains("nav-item")) return;
  elements.navItems.forEach((item) => item.classList.remove("active"));
  activeItem.classList.add("active");
}

function updateSidebarActiveState(view) {
  const preferred = {
    overview: "overview",
    leads: "leads",
    plan: "plan",
    templates: "templates",
    tools: "tools",
  };
  const match = Array.from(elements.navItems).find((item) => item.dataset.navView === preferred[view]);
  if (match) {
    activateSidebarItem(match);
  }
}

function activateToolTab(activeTab) {
  if (!activeTab) return;
  elements.toolTabs.forEach((button) => button.classList.remove("active"));
  activeTab.classList.add("active");
  setToolsOpen(true);
}

function focusToolTarget(targetId) {
  if (!targetId) return;
  setToolsOpen(true);
  requestAnimationFrame(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({ block: "center", behavior: "smooth" });
    if (typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
  });
}

function resetSheetScroll() {
  if (!elements.previewContent) return;
  requestAnimationFrame(() => {
    elements.previewContent.scrollTop = 0;
    elements.previewContent.scrollLeft = 0;
    const tableWrap = elements.previewContent.querySelector(".table-wrap");
    if (tableWrap) {
      tableWrap.scrollTop = 0;
      tableWrap.scrollLeft = 0;
    }
  });
}

function renderOverview() {
  const profile = state.workbook.profile;
  const rows = [
    ["Business", profile.businessName || "Untitled business", "Company profile", profile.businessNiche || profile.taxonomyKey, "Up to date"],
    ["Markets", profile.markets.join(", ") || "Primary market", "Input", `${state.workbook.categories.length} verticals`, "Ready"],
    ["Lead rows", state.workbook.leads.length, "Generated workbook", `${state.workbook.importedLeads.length} imported`, "Ready"],
    ["Outreach waves", state.workbook.waves.length, "Execution plan", "Month 1-3", "Ready"],
    ["Referral program", referralRewardLabel(profile), "Growth play", "Past customers + partners", "Ready"],
    ["Free tools", FREE_TOOLS.length, "Tool stack", "Apollo, CRM, Sheets", "Ready"],
  ];
  elements.previewContent.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="row-check-head"><input type="checkbox" aria-label="Select all overview rows" /></th>
            <th class="row-index-head">%</th>
            <th class="col-company">Workbook field</th>
            <th class="col-company">Value</th>
            <th class="col-domain">Type</th>
            <th class="col-wide">Notes</th>
            <th class="col-status">Status</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row, index) => `
                <tr>
                  <td class="row-check"><input type="checkbox" aria-label="Select overview row ${index + 1}" /></td>
                  <td class="row-index">${index + 1}</td>
                  <td>${escapeHtml(row[0])}</td>
                  <td>${escapeHtml(row[1])}</td>
                  <td>${escapeHtml(row[2])}</td>
                  <td>${escapeHtml(row[3])}</td>
                  <td><span class="green-dot"></span>${escapeHtml(row[4])}</td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderLeads() {
  const rows = state.workbook.leads.slice(0, 18);
  elements.previewContent.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="row-check-head"><input type="checkbox" aria-label="Select all leads" /></th>
            <th class="row-index-head">%</th>
            <th class="col-company">Find people from</th>
            <th class="col-domain">Market</th>
            <th class="col-domain">Category</th>
            <th class="col-domain">Enrich Company</th>
            <th class="col-url">Url</th>
            <th class="col-status">Find Employee</th>
            <th class="col-wide">AI snippet</th>
            <th class="col-status">Status</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (lead) => `
              <tr>
                <td class="row-check"><input type="checkbox" aria-label="Select lead ${lead.number}" /></td>
                <td class="row-index">${escapeHtml(lead.number)}</td>
                <td>${escapeHtml(lead.businessName)}</td>
                <td>${escapeHtml(lead.market)}</td>
                <td>${escapeHtml(lead.category)}</td>
                <td><span class="green-dot"></span>${escapeHtml(lead.website || lead.businessName)}</td>
                <td class="cell-link">${escapeHtml(lead.sourceUrl || lead.website || "Missing input")}</td>
                <td>${escapeHtml([lead.email, lead.instagram, lead.linkedIn].filter(Boolean).join(" | ") || "Add after research")}</td>
                <td>${escapeHtml(lead.offerAngle)}</td>
                <td><span class="${lead.confidence === CONFIDENCE_UNVERIFIED ? "orange-dot" : "green-dot"}"></span>${escapeHtml(lead.confidence)}</td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderPlan() {
  elements.previewContent.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="row-check-head"><input type="checkbox" aria-label="Select all waves" /></th>
            <th class="row-index-head">%</th>
            <th class="col-domain">Wave</th>
            <th class="col-domain">Timing</th>
            <th class="col-wide">Target categories</th>
            <th class="col-wide">Send action</th>
            <th class="col-wide">Follow-up</th>
            <th class="col-status">Success metric</th>
          </tr>
        </thead>
        <tbody>
          ${state.workbook.waves
            .map(
              (wave, index) => `
              <tr>
                <td class="row-check"><input type="checkbox" aria-label="Select wave ${index + 1}" /></td>
                <td class="row-index">${index + 1}</td>
                <td>${escapeHtml(wave.wave)}</td>
                <td>${escapeHtml(wave.timing)}</td>
                <td>${escapeHtml(wave.targetCategories)}</td>
                <td>${escapeHtml(wave.sendAction)}</td>
                <td>${escapeHtml(wave.followUp)}</td>
                <td>${escapeHtml(wave.successMetric)}</td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderTemplates() {
  elements.previewContent.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="row-check-head"><input type="checkbox" aria-label="Select all templates" /></th>
            <th class="row-index-head">%</th>
            <th class="col-domain">Category</th>
            <th class="col-domain">Channel</th>
            <th class="col-wide">Subject</th>
            <th class="col-wide">Cold LinkedIn Message</th>
            <th class="col-status">AI status</th>
          </tr>
        </thead>
        <tbody>
          ${state.workbook.templates
            .map(
              (template, index) => `
              <tr>
                <td class="row-check"><input type="checkbox" aria-label="Select template ${index + 1}" /></td>
                <td class="row-index">${index + 1}</td>
                <td>${escapeHtml(template.category)}</td>
                <td>${escapeHtml(template.channel)}</td>
                <td>${escapeHtml(template.subject)}</td>
                <td>${escapeHtml(template.body.replace(/\n/g, " "))}</td>
                <td><span class="green-dot"></span>100%</td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderTools() {
  elements.previewContent.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="row-check-head"><input type="checkbox" aria-label="Select all tools" /></th>
            <th class="row-index-head">%</th>
            <th class="col-company">Tool</th>
            <th class="col-wide">Use</th>
            <th class="col-url">Url</th>
            <th class="col-wide">How to use it</th>
            <th class="col-status">Cost</th>
          </tr>
        </thead>
        <tbody>
          ${FREE_TOOLS.map(
            ([name, use, link, how], index) => `
              <tr>
                <td class="row-check"><input type="checkbox" aria-label="Select tool ${index + 1}" /></td>
                <td class="row-index">${index + 1}</td>
                <td>${escapeHtml(name)}</td>
                <td>${escapeHtml(use)}</td>
                <td class="cell-link">${escapeHtml(link)}</td>
                <td>${escapeHtml(how)}</td>
                <td><span class="green-dot"></span>Free tier</td>
              </tr>
            `
          ).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function createXlsx(sheets) {
  const safeSheets = sheets.map((sheet, index) => ({
    name: uniqueSheetName(sheet.name, index, sheets),
    rows: sheet.rows,
  }));
  const files = {
    "[Content_Types].xml": contentTypesXml(safeSheets),
    "_rels/.rels": rootRelsXml(),
    "docProps/core.xml": corePropsXml(),
    "docProps/app.xml": appPropsXml(safeSheets),
    "xl/workbook.xml": workbookXml(safeSheets),
    "xl/_rels/workbook.xml.rels": workbookRelsXml(safeSheets),
    "xl/styles.xml": stylesXml(),
  };
  safeSheets.forEach((sheet, index) => {
    files[`xl/worksheets/sheet${index + 1}.xml`] = worksheetXml(sheet.rows);
  });
  return zipFiles(files, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
}

function contentTypesXml(sheets) {
  const worksheetOverrides = sheets
    .map((_, index) => `<Override PartName="/xl/worksheets/sheet${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
  ${worksheetOverrides}
</Types>`;
}

function rootRelsXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;
}

function corePropsXml() {
  const now = new Date().toISOString();
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>${APP_NAME} Workbook</dc:title>
  <dc:creator>${APP_NAME}</dc:creator>
  <cp:lastModifiedBy>${APP_NAME}</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified>
</cp:coreProperties>`;
}

function appPropsXml(sheets) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>${APP_NAME}</Application>
  <HeadingPairs><vt:vector size="2" baseType="variant"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>${sheets.length}</vt:i4></vt:variant></vt:vector></HeadingPairs>
  <TitlesOfParts><vt:vector size="${sheets.length}" baseType="lpstr">${sheets.map((sheet) => `<vt:lpstr>${xmlEscape(sheet.name)}</vt:lpstr>`).join("")}</vt:vector></TitlesOfParts>
</Properties>`;
}

function workbookXml(sheets) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    ${sheets.map((sheet, index) => `<sheet name="${xmlEscape(sheet.name)}" sheetId="${index + 1}" r:id="rId${index + 1}"/>`).join("")}
  </sheets>
</workbook>`;
}

function workbookRelsXml(sheets) {
  const sheetRels = sheets
    .map((_, index) => `<Relationship Id="rId${index + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${index + 1}.xml"/>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${sheetRels}
  <Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
}

function stylesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="3">
    <font><sz val="11"/><color rgb="FF18211F"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FF0F766E"/><name val="Calibri"/></font>
  </fonts>
  <fills count="4">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF0F766E"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE9F5F1"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border><left style="thin"><color rgb="FFD9E2DE"/></left><right style="thin"><color rgb="FFD9E2DE"/></right><top style="thin"><color rgb="FFD9E2DE"/></top><bottom style="thin"><color rgb="FFD9E2DE"/></bottom><diagonal/></border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="4">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1"/>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;
}

function worksheetXml(rows) {
  const normalized = normalizeRows(rows);
  const maxCols = normalized.reduce((max, row) => Math.max(max, row.length), 1);
  const cols = Array.from({ length: maxCols }, (_, index) => {
    const width = Math.min(42, Math.max(12, guessColumnWidth(normalized, index)));
    return `<col min="${index + 1}" max="${index + 1}" width="${width}" customWidth="1"/>`;
  }).join("");
  const sheetRows = normalized
    .map((row, rowIndex) => {
      const rowNumber = rowIndex + 1;
      const style = rowIndex === 0 ? 1 : rowIndex % 2 === 0 ? 3 : 0;
      const cells = row
        .map((value, colIndex) => cellXml(value, rowNumber, colIndex + 1, style))
        .join("");
      return `<row r="${rowNumber}">${cells}</row>`;
    })
    .join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <cols>${cols}</cols>
  <sheetData>${sheetRows}</sheetData>
</worksheet>`;
}

function normalizeRows(rows) {
  return rows.map((row) => (Array.isArray(row) ? row : [row]));
}

function guessColumnWidth(rows, colIndex) {
  const longest = rows.reduce((max, row) => {
    const value = row[colIndex] == null ? "" : String(row[colIndex]);
    return Math.max(max, value.length);
  }, 10);
  return Math.ceil(longest * 0.95 + 2);
}

function cellXml(value, row, col, style) {
  const ref = `${columnName(col)}${row}`;
  if (value === null || value === undefined || value === "") {
    return `<c r="${ref}" s="${style}"/>`;
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    return `<c r="${ref}" s="${style}"><v>${value}</v></c>`;
  }
  return `<c r="${ref}" t="inlineStr" s="${style}"><is><t>${xmlEscape(String(value))}</t></is></c>`;
}

function columnName(index) {
  let name = "";
  let value = index;
  while (value > 0) {
    const remainder = (value - 1) % 26;
    name = String.fromCharCode(65 + remainder) + name;
    value = Math.floor((value - 1) / 26);
  }
  return name;
}

function uniqueSheetName(name, index, allSheets) {
  const base = name.replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 28) || `Sheet ${index + 1}`;
  const seenBefore = allSheets.slice(0, index).filter((sheet) => sheet.name.slice(0, 28) === base).length;
  return seenBefore ? `${base.slice(0, 25)} ${seenBefore + 1}` : base;
}

function zipFiles(files, mimeType) {
  const encoder = new TextEncoder();
  const entries = [];
  const fileParts = [];
  let offset = 0;
  const now = new Date();
  const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((Math.floor(now.getSeconds() / 2)) & 31);
  const dosDate = (((now.getFullYear() - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);

  Object.entries(files).forEach(([name, content]) => {
    const nameBytes = encoder.encode(name);
    const data = typeof content === "string" ? encoder.encode(content) : content;
    const crc = crc32(data);
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const view = new DataView(localHeader.buffer);
    view.setUint32(0, 0x04034b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 0x0800, true);
    view.setUint16(8, 0, true);
    view.setUint16(10, dosTime, true);
    view.setUint16(12, dosDate, true);
    view.setUint32(14, crc, true);
    view.setUint32(18, data.length, true);
    view.setUint32(22, data.length, true);
    view.setUint16(26, nameBytes.length, true);
    view.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);
    fileParts.push(localHeader, data);
    entries.push({ nameBytes, crc, size: data.length, offset, dosTime, dosDate });
    offset += localHeader.length + data.length;
  });

  const centralParts = [];
  let centralSize = 0;
  entries.forEach((entry) => {
    const central = new Uint8Array(46 + entry.nameBytes.length);
    const view = new DataView(central.buffer);
    view.setUint32(0, 0x02014b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 20, true);
    view.setUint16(8, 0x0800, true);
    view.setUint16(10, 0, true);
    view.setUint16(12, entry.dosTime, true);
    view.setUint16(14, entry.dosDate, true);
    view.setUint32(16, entry.crc, true);
    view.setUint32(20, entry.size, true);
    view.setUint32(24, entry.size, true);
    view.setUint16(28, entry.nameBytes.length, true);
    view.setUint16(30, 0, true);
    view.setUint16(32, 0, true);
    view.setUint16(34, 0, true);
    view.setUint16(36, 0, true);
    view.setUint32(38, 0, true);
    view.setUint32(42, entry.offset, true);
    central.set(entry.nameBytes, 46);
    centralParts.push(central);
    centralSize += central.length;
  });

  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, entries.length, true);
  endView.setUint16(10, entries.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, offset, true);

  return new Blob([...fileParts, ...centralParts, end], { type: mimeType });
}

function crc32(data) {
  let crc = 0xffffffff;
  for (let index = 0; index < data.length; index += 1) {
    crc ^= data[index];
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function trimSentence(value) {
  return String(value).trim().replace(/[.!?]+$/g, "");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

globalThis.findRatsCore = {
  version: APP_VERSION,
  presets: PRESETS,
  taxonomies: CATEGORY_TAXONOMIES,
  buildLeads,
  buildWaves,
  buildTemplates,
  buildScripts,
  buildReferralRows,
  buildPlaybook,
  buildWorkbookSheets,
  parseLeadTable,
  parseCustomCategories,
  mergeCategories,
  normalizeImportedLead,
  referralRewardLabel,
  createXlsx,
  parseMarkets,
};

globalThis.leadGtmCore = globalThis.findRatsCore;

if (typeof window !== "undefined") {
  window.findRatsApp = {
    version: APP_VERSION,
    getSnapshot() {
      return {
        profile: state.workbook?.profile,
        categories: state.workbook?.categories ?? [],
        leads: state.workbook?.leads ?? [],
        waves: state.workbook?.waves ?? [],
        sheets: state.workbook?.sheets.map((sheet) => ({ name: sheet.name, rowCount: sheet.rows.length })) ?? [],
        savedWorkbooks: state.savedWorkbooks.map((workbook) => ({ id: workbook.id, name: workbook.name, updatedAt: workbook.updatedAt })),
      };
    },
    createWorkbookBlob() {
      if (!state.workbook) {
        throw new Error("Generate a workbook before exporting.");
      }
      return createXlsx(state.workbook.sheets);
    },
  };
  window.leadGtmApp = window.findRatsApp;
}

if (typeof document !== "undefined") {
  init();
}
