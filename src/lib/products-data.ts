export type ProductCategory = "software" | "iot";

export type FeatureHighlight = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type ProductComparisonRow = {
  feature: string;
  ours: string;
  competitor: string;
};

export type ProductComparison = {
  badge: string;
  title: string;
  subtitle: string;
  competitorName: string;
  competitorUrl: string;
  rows: ProductComparisonRow[];
};

export type Product = {
  slug: string;
  number: string;
  category: ProductCategory;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  tagline: string;
  subtitle: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  image: string;
  imageAlt: string;
  overview: string;
  extendedOverview: string;
  featureGallery: FeatureHighlight[];
  features: { title: string; description: string }[];
  comparison?: ProductComparison;
  applications?: string[];
  businessValue: string;
  industries: string[];
  faqs: { q: string; a: string }[];
};

export const products: Product[] = [
  {
    slug: "dmc360deg",
    number: "01",
    category: "software",
    categoryLabel: "Software Product",
    title: "DMC360deg Software",
    shortTitle: "DMC360deg",
    tagline: "360° Business Control for Travel Companies",
    subtitle: "Multi-Company Management Software & Travel ERP",
    seoTitle: "DMC360deg Software — Best Self-Hosted Alternative to Sembark | EdgeintelliTech",
    seoDescription:
      "Compare DMC360deg vs Sembark. A one-time purchase, self-hosted alternative to Sembark with lifetime access, multi-company travel ERP, inbuilt HR & accounting, and full data migration.",
    seoKeywords:
      "DMC360 vs Sembark, alternative for Sembark, Sembark alternative, alternative for DMC360, DMC360deg Software, self-hosted travel CRM, one-time purchase DMC software, migrate data to DMC360, B2B travel ERP",
    image: "/images/product-dmc360.jpg",
    imageAlt: "DMC360deg multi-company travel and destination management ERP software dashboard",
    overview:
      "DMC360deg is an integrated, end-to-end business management platform designed specifically for Destination Management Companies (DMCs), travel agencies, and tourism businesses.",
    extendedOverview:
      "It provides a centralised system to manage multiple companies, business operations, customers, suppliers, employees, finances, and travel services through a single platform. The architecture supports multi-company operations, allowing business owners to manage multiple entities, branches, and teams from one unified dashboard.",
    featureGallery: [
      {
        title: "Multi-Company & Branch Management",
        description:
          "Manage multiple travel entities, regional branches, users, and role-based permissions from one centralised executive dashboard.",
        image: "/images/features/dmc360-multicompany.jpg",
        imageAlt: "DMC360deg multi-company and branch management interface",
      },
      {
        title: "Destination, Itinerary & Quotation Engine",
        description:
          "Build day-by-day itineraries, calculate supplier costing, manage B2B agent commissions, and generate customised B2C/B2B travel proposals.",
        image: "/images/features/dmc360-itinerary.jpg",
        imageAlt: "DMC360deg destination itinerary and quotation builder",
      },
      {
        title: "Accounts, HR & Operational Analytics",
        description:
          "Track invoices, payments, outstanding balances, employee attendance, payroll, and real-time financial reports across all branches.",
        image: "/images/features/dmc360-finance.jpg",
        imageAlt: "DMC360deg accounts, finance, and analytics dashboard",
      },
    ],
    features: [
      {
        title: "Multi-Company Management",
        description:
          "Manage multiple companies, branches, users, roles, and business operations through a unified platform.",
      },
      {
        title: "Destination & Quotation Management",
        description:
          "Manage destinations, travel packages, itineraries, costing, quotations, and customised travel proposals.",
      },
      {
        title: "DMC Outbound – B2B",
        description:
          "Manage international travel agents, business partners, supplier networks, B2B quotations, bookings, and commissions.",
      },
      {
        title: "B2C Management",
        description:
          "Manage direct customers, enquiries, customised packages, bookings, payments, and customer relationships.",
      },
      {
        title: "HR & Employee Management",
        description:
          "Employee records, attendance, leave management, payroll, departments, and performance tracking.",
      },
      {
        title: "Accounts & Finance",
        description:
          "Manage income, expenses, invoices, payments, outstanding balances, and comprehensive financial reports.",
      },
      {
        title: "CRM & Customer Management",
        description:
          "Manage leads, enquiries, follow-ups, customer profiles, and long-term business relationships.",
      },
      {
        title: "Operations Management",
        description:
          "Manage bookings, reservations, travel schedules, service confirmations, and execution workflows.",
      },
      {
        title: "Reports & Analytics",
        description:
          "Generate real-time business, financial, employee, sales, and operational performance reports.",
      },
      {
        title: "Migrate All Your Existing Data to DMC360",
        description:
          "Zero-hassle guided migration of your existing leads, customer profiles, supplier contracts, itineraries, quotations, invoices, and B2B agent records from spreadsheets or legacy SaaS CRMs into DMC360deg.",
      },
    ],
    comparison: {
      badge: "DMC360deg vs Sembark",
      title: "Looking for a Self-Hosted Alternative to Sembark?",
      subtitle:
        "Switch from recurring monthly SaaS fees to full ownership. Compare DMC360deg with Sembark across licensing, data privacy, multi-company control, and total cost of ownership.",
      competitorName: "Sembark",
      competitorUrl: "https://sembark.com/",
      rows: [
        {
          feature: "Pricing & Billing Model",
          ours: "One-Time Purchase · Lifetime Access (No Monthly SaaS)",
          competitor: "Monthly SaaS Subscription + Initial Setup Fee",
        },
        {
          feature: "Hosting & Infrastructure",
          ours: "Self-Hosted (Your Environment or Managed Annual cPanel/VPS)",
          competitor: "Vendor-Controlled Cloud Hosting",
        },
        {
          feature: "Data Security & Privacy",
          ours: "100% Isolated Database — Full Data Ownership",
          competitor: "Shared Multi-Tenant SaaS Cloud",
        },
        {
          feature: "Multi-Company & Branch Support",
          ours: "Native Multi-Company, Branch & Role Management",
          competitor: "Agency / Organization Workspace Tiers",
        },
        {
          feature: "B2B Outbound & B2C CRM",
          ours: "Dedicated B2B Agent Network + B2C Direct Portal",
          competitor: "Travel CRM, Lead Routing & Itinerary Builder",
        },
        {
          feature: "Inbuilt HR, Attendance & Payroll",
          ours: "Included Natively (Attendance, Leave, Payroll)",
          competitor: "Requires Separate HR / Payroll Tool",
        },
        {
          feature: "Full Accounts & Finance",
          ours: "Inbuilt Invoices, Payables, Ledgers & Financial Reports",
          competitor: "Supplier Ledgers & Proforma Invoicing",
        },
        {
          feature: "Existing Data Migration",
          ours: "Full Guided Data Migration to DMC360deg Included",
          competitor: "Standard Onboarding & CSV Import",
        },
        {
          feature: "New Feature Updates (AMC)",
          ours: "Optional Minimal Fixed-Cost Annual AMC",
          competitor: "Tied to Ongoing Monthly Subscription",
        },
      ],
    },
    businessValue:
      "Provides a complete business management ecosystem for DMCs, reducing manual operations, improving coordination, and offering real-time visibility across multiple companies and branches.",
    industries: ["Destination Management Companies (DMCs)", "Travel Agencies", "Tour Operators", "Hospitality Groups"],
    faqs: [
      {
        q: "Can DMC360deg manage multiple travel entities or branches from one login?",
        a: "Yes. DMC360deg is built on a multi-company architecture that lets owners and administrators oversee separate legal entities, regional branches, currencies, and user roles from one centralised control panel.",
      },
      {
        q: "Does DMC360deg support both B2B agent networks and direct B2C bookings?",
        a: "Yes. Dedicated B2B modules handle international agent partners, supplier contracts, and commissions, while B2C modules manage direct customer enquiries, custom itineraries, and payments.",
      },
      {
        q: "Are accounting and HR integrated into the same platform?",
        a: "Yes. Invoices, supplier payables, outstanding balances, attendance, leave, and payroll are natively integrated with booking operations so financial and team data stays synchronised.",
      },
      {
        q: "How does DMC360deg compare as an alternative to Sembark?",
        a: "Unlike Sembark's monthly SaaS subscription model, DMC360deg is a one-time purchase with lifetime access and self-hosted deployment — giving you 100% data privacy, native multi-company management, inbuilt HR & payroll, and optional minimal fixed-cost AMC for new features.",
      },
      {
        q: "Can we migrate all our existing data from Sembark or spreadsheets to DMC360deg?",
        a: "Yes. Our onboarding team handles complete migration of your existing leads, customer databases, supplier contracts, B2B agent lists, itineraries, and financial history into DMC360deg without disrupting active bookings.",
      },
    ],
  },
  {
    slug: "real-estate-3d-plot-crm",
    number: "02",
    category: "software",
    categoryLabel: "Software Product",
    title: "Real Estate 3D Plot & CRM",
    shortTitle: "Real Estate 3D",
    tagline: "Experience Properties Before You Visit",
    subtitle: "Interactive 3D Property Visualisation & Sales CRM",
    seoTitle: "Real Estate 3D Plot & CRM — Self-Hosted Alternative to Sell.Do | EdgeintelliTech",
    seoDescription:
      "Compare Real Estate 3D Plot & CRM vs Sell.Do. One-time purchase, self-hosted 3D layout walkthroughs, live plot inventory, WhatsApp CRM, and full data migration.",
    seoKeywords:
      "Real Estate 3D Plot vs Sell.Do, alternative for Sell.Do, Sell.Do alternative, self-hosted real estate CRM, 3D plot visualization software, one-time purchase real estate CRM, migrate data to Real Estate 3D",
    image: "/images/product-realestate-3d.jpg",
    imageAlt: "Real Estate 3D Plot and CRM platform displaying interactive 3D property masterplan and lead pipeline",
    overview:
      "A next-generation real estate platform that combines interactive 3D property visualisation with customer relationship management (CRM) for developers and sales teams.",
    extendedOverview:
      "It enables real estate developers, property owners, and sales teams to showcase plots and layouts through immersive 3D experiences. Customers can explore property layouts, virtually walk through the site, view individual plots, and submit enquiries without physically visiting the location.",
    featureGallery: [
      {
        title: "Interactive 3D Virtual Site Walkthrough",
        description:
          "Allow prospective buyers to explore complete property layouts, roads, and amenities in 3D from any browser before visiting the site.",
        image: "/images/features/realestate-3d-walkthrough.jpg",
        imageAlt: "Real Estate 3D virtual site walkthrough interface",
      },
      {
        title: "Live Plot Selection & Availability Map",
        description:
          "Display real-time plot status (Available, Reserved, Sold), exact dimensions, facing direction, and pricing tiers directly on the layout.",
        image: "/images/features/realestate-plot-selection.jpg",
        imageAlt: "Real Estate 3D live plot inventory and pricing map",
      },
      {
        title: "Real Estate CRM & WhatsApp Integration",
        description:
          "Capture plot-specific buyer enquiries, assign sales executives, connect via WhatsApp, and track bookings to conversion.",
        image: "/images/features/realestate-crm-whatsapp.jpg",
        imageAlt: "Real Estate CRM lead pipeline and WhatsApp integration",
      },
    ],
    features: [
      {
        title: "Interactive 3D Plot Visualisation",
        description:
          "Display complete property layouts, roads, amenities, and surroundings in an interactive 3D environment.",
      },
      {
        title: "Virtual Site Walkthrough",
        description:
          "Allow prospective buyers to navigate and explore the property virtually, similar to walking through the actual site.",
      },
      {
        title: "Plot Selection & Live Inventory",
        description:
          "View individual plots, dimensions, facing, real-time availability, pricing, and property details.",
      },
      {
        title: "Property & Project Management",
        description:
          "Manage multiple real estate projects, layouts, plot statuses, pricing tiers, and availability updates.",
      },
      {
        title: "Real Estate CRM",
        description:
          "Capture enquiries, manage leads, assign sales representatives, and track every customer interaction.",
      },
      {
        title: "Enquiry Management",
        description:
          "Allow customers to request property information, pricing sheets, and scheduled site visits directly from any plot.",
      },
      {
        title: "WhatsApp Integration",
        description:
          "Enable direct WhatsApp communication between prospective buyers and sales teams for instant follow-up.",
      },
      {
        title: "Booking & Follow-ups",
        description:
          "Manage customer interests, plot reservations, booking status, and automated sales follow-ups.",
      },
      {
        title: "Admin Dashboard",
        description:
          "Monitor project performance, sales enquiries, plot availability, and conversion analytics in real time.",
      },
      {
        title: "Migrate All Your Existing Data",
        description:
          "Import existing buyer leads, plot inventories, pricing sheets, booking statuses, and follow-up histories from spreadsheets or legacy CRMs seamlessly.",
      },
    ],
    comparison: {
      badge: "Real Estate 3D vs Sell.Do",
      title: "A Self-Hosted 3D Alternative to Sell.Do",
      subtitle:
        "Eliminate per-user monthly CRM fees while giving buyers interactive 3D plot walkthroughs and keeping 100% of your lead data private.",
      competitorName: "Sell.Do",
      competitorUrl: "https://www.sell.do/",
      rows: [
        {
          feature: "Pricing & Billing Model",
          ours: "One-Time Purchase · Lifetime Access (Unlimited Team)",
          competitor: "Per-User / Per-Month SaaS Subscription (Min. Seat Lock)",
        },
        {
          feature: "Interactive 3D Plot Walkthrough",
          ours: "Native 3D Layout Explorer & Live Plot Availability Map",
          competitor: "2D Unit Matrix (3D Requires External Integrations)",
        },
        {
          feature: "Hosting & Data Privacy",
          ours: "Self-Hosted — 100% Private Buyer & Lead Database",
          competitor: "Vendor-Managed Multi-Tenant Cloud",
        },
        {
          feature: "WhatsApp & Enquiry Capture",
          ours: "Built-In Plot-Specific WhatsApp & CRM Routing",
          competitor: "Usage-Based Add-Ons for Telephony & WhatsApp",
        },
        {
          feature: "Existing Data Migration",
          ours: "Guided Migration of Leads, Plots & History Included",
          competitor: "Standard Onboarding Setup",
        },
        {
          feature: "New Feature Updates (AMC)",
          ours: "Optional Minimal Fixed-Cost Annual AMC",
          competitor: "Requires Ongoing Monthly Subscription",
        },
      ],
    },
    businessValue:
      "Helps real estate businesses provide an immersive property-buying experience, improve buyer engagement, and convert online property enquiries into qualified sales opportunities.",
    industries: ["Real Estate Developers", "Land & Plot Promoters", "Township Planners", "Property Brokerages"],
    faqs: [
      {
        q: "Do buyers need to install any special software to view the 3D plot layout?",
        a: "No. The 3D plot explorer and virtual site walkthrough run directly in modern desktop and mobile web browsers with zero downloads.",
      },
      {
        q: "How does plot availability stay updated for sales teams and customers?",
        a: "When a sales executive marks a plot as reserved or sold inside the CRM admin dashboard, the 3D layout updates its availability status in real time.",
      },
      {
        q: "Can enquiries connect directly to our sales team's WhatsApp?",
        a: "Yes. Built-in WhatsApp integration routes plot-specific buyer enquiries straight to assigned sales representatives alongside full CRM lead tracking.",
      },
      {
        q: "How does Real Estate 3D Plot & CRM compare as an alternative to Sell.Do?",
        a: "Instead of paying per-user monthly SaaS fees like Sell.Do, Real Estate 3D Plot & CRM is a one-time purchase with lifetime access, native 3D plot walkthroughs, and complete self-hosted data privacy.",
      },
    ],
  },
  {
    slug: "virtual-material-studio",
    number: "03",
    category: "software",
    categoryLabel: "Software Product",
    title: "Virtual Material Studio",
    shortTitle: "Virtual Material Studio",
    tagline: "Visualise Before You Build",
    subtitle: "3D Home Design & Interior Material Visualisation Platform",
    seoTitle: "Virtual Material Studio — Self-Hosted Alternative to TilesView & Roomvo | EdgeintelliTech",
    seoDescription:
      "Compare Virtual Material Studio vs TilesView & Roomvo. One-time purchase 2D-to-3D home design, tile & paint studio, self-hosted brand catalog, and full catalog migration.",
    seoKeywords:
      "Virtual Material Studio vs TilesView, alternative for TilesView, Roomvo alternative, 3D tile visualizer software, one-time purchase tile studio, self-hosted paint and tile visualizer, migrate catalog to Virtual Material Studio",
    image: "/images/product-virtual-material-studio.jpg",
    imageAlt: "Virtual Material Studio 3D home design software previewing tiles and wall paints",
    overview:
      "Virtual Material Studio is an interactive 3D home design and material visualisation platform that allows customers to design their homes and preview interior materials before purchasing.",
    extendedOverview:
      "Users can draw their house floor plans, generate realistic 3D home models, and experiment with different tiles, flooring, and wall paints to understand how selected materials will look in their actual living spaces. The platform bridges the gap between material selection and real-world visualisation.",
    featureGallery: [
      {
        title: "2D Floor Plan & Instant 3D Home Generator",
        description:
          "Draw custom room layouts with walls, doors, and windows in 2D and convert them into walkable 3D home models in seconds.",
        image: "/images/features/vms-floorplan-2d-3d.jpg",
        imageAlt: "Virtual Material Studio 2D floor plan to 3D home generator",
      },
      {
        title: "Virtual Tile Studio & Brand Catalogue",
        description:
          "Preview floor tiles, wall tiles, surface patterns, and showroom catalogues inside realistic 3D rooms before ordering.",
        image: "/images/features/vms-tile-studio.jpg",
        imageAlt: "Virtual Tile Studio floor and wall texture preview",
      },
      {
        title: "Virtual Paint Studio & Design Sharing",
        description:
          "Test wall colour combinations and paint finishes under realistic lighting, then save and share designs with architects or showrooms.",
        image: "/images/features/vms-paint-studio.jpg",
        imageAlt: "Virtual Paint Studio wall colour and finish preview",
      },
    ],
    features: [
      {
        title: "2D Floor Plan Designer",
        description:
          "Draw and customise house floor plans, including rooms, walls, doors, windows, and dimensions.",
      },
      {
        title: "3D Home Generator",
        description:
          "Convert 2D floor plans into interactive, walkable 3D home models automatically.",
      },
      {
        title: "Virtual Tile Studio",
        description:
          "Explore different floor tiles, wall tiles, surface textures, patterns, and finishes inside 3D rooms.",
      },
      {
        title: "Virtual Paint Studio",
        description:
          "Apply different wall colours, shade combinations, and paint finishes across interior surfaces.",
      },
      {
        title: "Realistic 3D Rendering",
        description:
          "Visualise selected materials, lighting, and colour combinations in a realistic home environment.",
      },
      {
        title: "Material Catalogue",
        description:
          "Browse and select tiles, paints, flooring, and finishing products organised by brand and specification.",
      },
      {
        title: "Instant Material Customisation",
        description:
          "Swap materials and colours instantly to compare different interior design combinations side by side.",
      },
      {
        title: "Save & Share Designs",
        description:
          "Save project designs and share visualisations with family members, architects, interior designers, or showrooms.",
      },
      {
        title: "Product & Brand Integration",
        description:
          "Allow tile and paint manufacturers or retail showrooms to showcase their live product catalogues.",
      },
      {
        title: "Migrate All Your Existing Catalog & Designs",
        description:
          "Bulk import your existing tile SKUs, surface textures, paint shade codes, and showroom assets into Virtual Material Studio with zero downtime.",
      },
    ],
    comparison: {
      badge: "Virtual Material Studio vs TilesView",
      title: "A Self-Hosted Alternative to TilesView & Roomvo",
      subtitle:
        "Own your 3D tile and paint visualizer outright with a one-time license instead of paying recurring monthly SaaS fees per showroom or domain.",
      competitorName: "TilesView / Roomvo",
      competitorUrl: "https://www.tilesview.ai/",
      rows: [
        {
          feature: "Pricing & Billing Model",
          ours: "One-Time Purchase · Lifetime Access (Zero Monthly Fees)",
          competitor: "Monthly / Tiered Enterprise SaaS Subscription",
        },
        {
          feature: "2D Floor Plan to 3D Home",
          ours: "Built-In 2D Floor Plan Drawer + Walkable 3D Home",
          competitor: "Pre-Built Templates or Static Photo Overlays",
        },
        {
          feature: "Tile, Paint & Flooring Studio",
          ours: "Unified Tile, Wall Paint & Flooring 3D Studio",
          competitor: "Surface-Specific Add-On Tiers",
        },
        {
          feature: "Hosting & Brand Ownership",
          ours: "Self-Hosted on Your Own Domain & Infrastructure",
          competitor: "Vendor-Hosted SaaS Infrastructure",
        },
        {
          feature: "Catalog & SKU Migration",
          ours: "Guided Import of Existing Tile SKUs & Textures Included",
          competitor: "Tier-Based SKU / Catalog Caps",
        },
        {
          feature: "New Feature Updates (AMC)",
          ours: "Optional Minimal Fixed-Cost Annual AMC",
          competitor: "Included Only During Active Subscription",
        },
      ],
    },
    businessValue:
      "Helps tile showrooms, paint dealers, interior designers, architects, and homeowners make confident material selection decisions through realistic 3D visualisation.",
    industries: ["Tile & Flooring Showrooms", "Paint Manufacturers", "Interior Designers", "Architects & Builders"],
    faqs: [
      {
        q: "Can tile showrooms and paint brands upload their own product catalogues?",
        a: "Yes. Virtual Material Studio supports custom brand catalogues so showrooms can showcase their exact SKUs, tile dimensions, textures, and paint colour codes.",
      },
      {
        q: "How do customers start designing if they only have a rough room layout?",
        a: "Users can sketch a 2D floor plan with walls, doors, and windows in minutes and immediately convert it into a 3D home model for material testing.",
      },
      {
        q: "Can designs be shared with architects or showroom staff?",
        a: "Yes. Users can save their material selections and share a direct project view with architects, contractors, or showroom consultants.",
      },
      {
        q: "Why choose Virtual Material Studio as an alternative to TilesView or Roomvo?",
        a: "Virtual Material Studio combines a custom 2D-to-3D home builder with tile and paint studios under a one-time, self-hosted lifetime license — eliminating recurring SaaS fees.",
      },
    ],
  },
  {
    slug: "pos-multi-store",
    number: "04",
    category: "software",
    categoryLabel: "Software Product",
    title: "POS – Multi-Store Management System",
    shortTitle: "POS Multi-Store",
    tagline: "One Platform. Every Store. Complete Control.",
    subtitle: "Retail & Inventory Management System",
    seoTitle: "POS Multi-Store System — Self-Hosted Alternative to Zoho POS & Gofrugal | EdgeintelliTech",
    seoDescription:
      "Compare POS Multi-Store vs Zoho POS & Gofrugal. One-time purchase multi-branch retail POS, barcode & GST billing, inventory transfers, and full store data migration.",
    seoKeywords:
      "POS Multi-Store vs Zoho POS, alternative for Zoho POS, Gofrugal alternative, self-hosted multi-store POS, one-time purchase retail POS, GST billing multi-branch POS, migrate data to POS Multi-Store",
    image: "/images/product-pos-multistore.jpg",
    imageAlt: "POS Multi-Store Management System franchise and retail dashboard",
    overview:
      "A comprehensive Point of Sale (POS) and retail management platform designed to manage multiple stores, branches, warehouses, inventory, billing, and business operations from a centralised system.",
    extendedOverview:
      "The platform enables businesses to manage their entire retail ecosystem, from product purchasing and stock management to sales, billing, payments, and financial reporting. It supports multi-store operations, allowing business owners to monitor and control all their outlets through a single administration dashboard.",
    featureGallery: [
      {
        title: "Multi-Store & Franchise Management",
        description:
          "Manage multiple retail outlets, branches, GSTIN registrations, KYC documents, and store-wise performance from one centralised dashboard.",
        image: "/images/features/pos-multistore.jpg",
        imageAlt: "POS Multi-Store franchise and branch management screen",
      },
      {
        title: "Fast POS Billing & Payment Modes",
        description:
          "Scan barcodes via USB, Bluetooth, or camera for rapid Cash Memo and GST billing with discounts, taxes, and Cash, UPI, Card, or Split payments.",
        image: "/images/features/pos-billing.jpg",
        imageAlt: "POS Multi-Store barcode billing and GST checkout interface",
      },
      {
        title: "Product, Stock & Barcode Control",
        description:
          "Manage products, categories, brands, variants, HSN/GST slabs, Code-128 barcode labels, and real-time stock transfers across stores.",
        image: "/images/features/pos-inventory-barcodes.jpg",
        imageAlt: "POS Multi-Store product catalog and inventory management",
      },
    ],
    features: [
      {
        title: "Multi-Store Management",
        description:
          "Manage multiple retail outlets, branches, and business locations from one centralised dashboard.",
      },
      {
        title: "POS Billing",
        description:
          "Fast and efficient billing with support for multiple payment methods, discounts, taxes, and invoices.",
      },
      {
        title: "Product Management",
        description:
          "Manage products, categories, brands, variants, SKUs, barcodes, and pricing.",
      },
      {
        title: "Inventory Management",
        description:
          "Track stock levels, stock movements, transfers, adjustments, and availability across stores.",
      },
      {
        title: "Purchase Management",
        description:
          "Manage suppliers, purchase orders, goods received, and vendor payments.",
      },
      {
        title: "Sales Management",
        description:
          "Manage sales transactions, returns, refunds, discounts, and sales history.",
      },
      {
        title: "Customer Management",
        description:
          "Maintain customer profiles, purchase history, loyalty points, and customer relationships.",
      },
      {
        title: "Supplier Management",
        description:
          "Manage supplier information, purchases, outstanding payments, and transaction history.",
      },
      {
        title: "Employee & Role Management",
        description:
          "Manage employees, cashiers, permissions, shifts, and access controls.",
      },
      {
        title: "Accounts & Finance",
        description:
          "Track revenue, expenses, cash flow, taxes, and financial transactions.",
      },
      {
        title: "Reports & Analytics",
        description:
          "Generate store-wise, product-wise, sales, inventory, and financial reports.",
      },
      {
        title: "Centralised Administration",
        description:
          "Monitor overall business performance across all stores in real time.",
      },
      {
        title: "Migrate All Your Existing Store & Stock Data",
        description:
          "Migrate existing product SKUs, Code-128 barcodes, supplier ledgers, customer loyalty records, and branch stock levels into POS Multi-Store cleanly.",
      },
    ],
    comparison: {
      badge: "POS Multi-Store vs Zoho POS / Gofrugal",
      title: "A Self-Hosted Alternative to Zoho POS & Gofrugal",
      subtitle:
        "Scale across unlimited retail branches and franchises with a one-time purchase — without per-location or per-register monthly SaaS fees.",
      competitorName: "Zoho POS / Gofrugal",
      competitorUrl: "https://www.zoho.com/pos/",
      rows: [
        {
          feature: "Pricing & Billing Model",
          ours: "One-Time Purchase · Lifetime Access (No Per-Store SaaS)",
          competitor: "Per-Location / Per-Register Monthly or Annual SaaS",
        },
        {
          feature: "Hosting & Financial Privacy",
          ours: "Self-Hosted — 100% Isolated Sales & GST Records",
          competitor: "Vendor Cloud SaaS Infrastructure",
        },
        {
          feature: "Multi-Store & Franchise Control",
          ours: "Centralised Multi-Branch, Warehouse & GSTIN Management",
          competitor: "Per-Branch Add-On Charges",
        },
        {
          feature: "Barcode & GST Billing",
          ours: "USB/Bluetooth/Camera Barcode + GST & Split Payments",
          competitor: "Plan-Gated Transaction or Register Limits",
        },
        {
          feature: "Existing Data Migration",
          ours: "Full Guided SKU, Stock & Supplier Migration Included",
          competitor: "Manual CSV / Paid Onboarding",
        },
        {
          feature: "New Feature Updates (AMC)",
          ours: "Optional Minimal Fixed-Cost Annual AMC",
          competitor: "Tied to Ongoing SaaS Renewal",
        },
      ],
    },
    businessValue:
      "Simplifies retail operations, improves inventory accuracy, provides centralised control over multiple stores, and helps business owners make data-driven decisions.",
    industries: ["Retail Chains & Franchises", "Apparel & Saree Showrooms", "Supermarkets & Boutiques", "Multi-Branch Warehouses"],
    faqs: [
      {
        q: "Can we manage multiple branches and franchises from a single admin login?",
        a: "Yes. The centralised administration dashboard lets owners switch between branches, monitor store-wise revenue, and control staff permissions across all outlets.",
      },
      {
        q: "Does the POS support barcode scanning and GST billing?",
        a: "Yes. Cashiers can scan barcodes using USB, Bluetooth, or camera scanners, generate Cash Memos or GST invoices with HSN slabs, and print Code-128 barcode hang-tags and stickers.",
      },
      {
        q: "How are stock transfers and low-stock alerts handled across stores?",
        a: "Inventory Management tracks stock levels, inward receipts, inter-store transfers, and low-stock alerts in real time across every connected outlet.",
      },
      {
        q: "How does POS Multi-Store compare as an alternative to Zoho POS or Gofrugal?",
        a: "Unlike Zoho POS or Gofrugal's per-location/per-register recurring plans, POS Multi-Store is a one-time purchase with lifetime access, unlimited store scaling, and full self-hosted data privacy.",
      },
    ],
  },
  {
    slug: "jaltrack-smart-water",
    number: "05",
    category: "iot",
    categoryLabel: "IoT Product",
    title: "JalTrack – Smart Water Level Management",
    shortTitle: "JalTrack",
    tagline: "Smart Water. Smarter Living.",
    subtitle: "IoT Water Level Monitoring & Automated Pump Control",
    image: "/images/iot-jaltrack.jpg",
    imageAlt: "JalTrack solar-powered smart water tank sensor, indoor hub, and mobile monitoring dashboard",
    overview:
      "JalTrack is an intelligent IoT-based water level monitoring and management solution designed for residential buildings, apartments, commercial establishments, industries, and agriculture.",
    extendedOverview:
      "It enables users to monitor water levels across multiple tanks in real time, receive automatic alerts, and automate pump operations through a connected mobile-friendly dashboard. Solar-powered sensors reduce wiring requirements, while local monitoring ensures essential alerts continue working even without internet connectivity.",
    featureGallery: [
      {
        title: "Solar-Powered Rooftop Sensor & LoRa",
        description:
          "Wireless ultrasonic sensors powered by solar energy communicate over long-range LoRa to monitor overhead tanks, sumps, and borewells.",
        image: "/images/features/jaltrack-solar-sensor.jpg",
        imageAlt: "JalTrack solar rooftop sensor and LoRa wireless link",
      },
      {
        title: "Smart Pump Automation & Dry-Run Guard",
        description:
          "Smart relay integration automates pump switching based on tank thresholds while preventing dry running and overflow wastage.",
        image: "/images/features/jaltrack-pump-automation.jpg",
        imageAlt: "JalTrack smart pump automation and dry-run protection",
      },
      {
        title: "Real-Time Dashboard & Offline Alerts",
        description:
          "Track water levels in litres and percentages on mobile/web, integrate with Home Assistant or MQTT, and retain local buzzer alerts offline.",
        image: "/images/features/jaltrack-dashboard.jpg",
        imageAlt: "JalTrack mobile and web monitoring dashboard",
      },
    ],
    features: [
      {
        title: "Smart Water Level Monitoring",
        description:
          "Monitor water levels in overhead tanks, underground sumps, borewell storage, and industrial reservoirs.",
      },
      {
        title: "Real-Time Litre & Percentage View",
        description:
          "View exact water levels in litres and percentages through a connected web and mobile dashboard.",
      },
      {
        title: "Multi-Tank Management",
        description:
          "Monitor and manage multiple water tanks across buildings or sites from a single centralised system.",
      },
      {
        title: "Solar-Powered Rooftop Sensors",
        description:
          "Use solar energy to power rooftop sensors, eliminating manual battery charging and long power wiring.",
      },
      {
        title: "Long-Range Wireless LoRa",
        description:
          "Connect remote tank sensors to the indoor hub reliably using long-range LoRa wireless communication.",
      },
      {
        title: "Automatic Alerts & Notifications",
        description:
          "Receive instant alerts for low water levels, full tanks, overflow risks, possible leaks, and connectivity status.",
      },
      {
        title: "Water Consumption Tracking",
        description:
          "Analyse historical water level trends and identify unusual usage patterns or leakage early.",
      },
      {
        title: "Smart Pump Automation",
        description:
          "Integrate with smart relays to automate pump switching and help prevent dry running and tank overflows.",
      },
      {
        title: "Offline Local Monitoring",
        description:
          "Continue local water level display and buzzer alerts even when internet connectivity is unavailable.",
      },
      {
        title: "Smart Home & MQTT Integration",
        description:
          "Integrate seamlessly with Home Assistant and MQTT-based building automation systems.",
      },
    ],
    businessValue:
      "Helps households, apartments, commercial buildings, and industries reduce water wastage, prevent tank overflows, protect water pumps, and simplify water management.",
    industries: ["Residential & Apartments", "Commercial Buildings", "Industrial Facilities", "Agriculture"],
    faqs: [
      {
        q: "Does JalTrack require power wiring to the rooftop water tank?",
        a: "No. JalTrack's rooftop sensor unit is solar-powered and communicates wirelessly via long-range LoRa to the indoor hub.",
      },
      {
        q: "What happens if the Wi-Fi or internet connection goes down?",
        a: "JalTrack supports offline local monitoring—the indoor hub continues displaying water levels and sounding local buzzer alerts without internet access.",
      },
      {
        q: "Can JalTrack automatically turn water pumps on and off?",
        a: "Yes. When paired with smart relay control, JalTrack automates pump operation based on tank thresholds while protecting pumps against dry running.",
      },
    ],
  },
  {
    slug: "solar-agriculture-iot",
    number: "06",
    category: "iot",
    categoryLabel: "IoT Product",
    title: "Solar Agriculture IoT Management",
    shortTitle: "Solar Agriculture IoT",
    tagline: "Connect It. Manage It.",
    subtitle: "Solar-Powered Smart Farming & Automated Irrigation Platform",
    image: "/images/iot-solar-agriculture.jpg",
    imageAlt: "Solar-powered Agriculture IoT field sensor and automated irrigation station",
    overview:
      "An intelligent solar-powered IoT agriculture management solution designed to help farmers monitor, control, and automate agricultural operations remotely.",
    extendedOverview:
      "The platform connects agricultural fields, soil sensors, irrigation systems, water pumps, and weather monitoring devices into a unified management system. Using solar-powered IoT hardware, farmers can track field conditions and control irrigation from anywhere without depending entirely on grid electricity.",
    featureGallery: [
      {
        title: "Solar Soil & Weather Telemetry",
        description:
          "Monitor soil moisture, soil temperature, humidity, and field weather conditions continuously using off-grid solar-powered sensor units.",
        image: "/images/features/agri-soil-weather.jpg",
        imageAlt: "Solar Agriculture IoT soil moisture and weather monitoring",
      },
      {
        title: "Automated Drip Irrigation & Pump Control",
        description:
          "Trigger irrigation automatically from live soil moisture levels while monitoring borewells, sumps, and remote pump status.",
        image: "/images/features/agri-automated-irrigation.jpg",
        imageAlt: "Solar Agriculture IoT automated irrigation and pump control",
      },
      {
        title: "Remote Farm & Energy Analytics",
        description:
          "Organise fields, irrigation zones, and solar battery health from a unified mobile and web dashboard with historical analytics.",
        image: "/images/features/agri-farm-dashboard.jpg",
        imageAlt: "Solar Agriculture IoT farm analytics and energy dashboard",
      },
    ],
    features: [
      {
        title: "Smart Soil Monitoring",
        description:
          "Monitor soil moisture, soil temperature, humidity, and key agricultural field parameters continuously.",
      },
      {
        title: "Automated Irrigation Management",
        description:
          "Automatically schedule and trigger drip or field irrigation based on real-time soil moisture thresholds.",
      },
      {
        title: "Solar-Powered Field Devices",
        description:
          "Operate remote field sensors and telemetry nodes using integrated solar power and battery management.",
      },
      {
        title: "Water Level & Borewell Monitoring",
        description:
          "Monitor borewells, agricultural sumps, farm ponds, and irrigation storage tanks remotely.",
      },
      {
        title: "Smart Pump Control",
        description:
          "Remotely start, stop, and monitor agricultural water pumps and operating status from a mobile dashboard.",
      },
      {
        title: "Field Weather Monitoring",
        description:
          "Collect ambient temperature, humidity, rainfall, and micro-climate data to support informed farming decisions.",
      },
      {
        title: "Remote Multi-Field Dashboard",
        description:
          "Organise farms, fields, irrigation zones, and sensor locations through a centralised web and mobile platform.",
      },
      {
        title: "Data Analytics & Alerts",
        description:
          "Receive instant alerts on low water levels, dry soil, or equipment faults and analyse historical irrigation efficiency.",
      },
    ],
    applications: [
      "Smart irrigation and automated drip systems",
      "Greenhouse climate monitoring and automation",
      "Remote multi-acre farm monitoring",
      "Solar-powered borewell and pump management",
      "Livestock and farm infrastructure monitoring",
    ],
    businessValue:
      "Helps farmers reduce manual field checks, optimise water usage, improve irrigation efficiency, minimise electricity dependency, and manage agricultural operations remotely.",
    industries: ["Commercial Agriculture", "Greenhouses & Polyhouses", "Orchards & Plantations", "Agri-Tech Enterprises"],
    faqs: [
      {
        q: "Can the field sensors operate in remote farms without grid electricity?",
        a: "Yes. The field units are designed for low-power operation with integrated solar panels and rechargeable battery storage.",
      },
      {
        q: "How does automated irrigation save water?",
        a: "By measuring live soil moisture and tank/borewell availability, the system runs pumps and valves only when crops actually need water.",
      },
      {
        q: "Can the platform be tailored to specific crops or sensor configurations?",
        a: "Yes. Sensor nodes, valve controllers, and threshold rules are modular and configured to match specific field sizes, crops, and irrigation layouts.",
      },
    ],
  },
  {
    slug: "iot-prototype-development",
    number: "07",
    category: "iot",
    categoryLabel: "IoT Engineering",
    title: "IoT Prototype Development & Custom Solutions",
    shortTitle: "IoT Prototype Lab",
    tagline: "From Ideas to Intelligent Devices.",
    subtitle: "Custom Hardware, Embedded Systems & AIoT Product Engineering",
    image: "/images/iot-prototype.jpg",
    imageAlt: "Custom IoT prototype development workbench with ESP32 STM32 PCBs and precision sensors",
    overview:
      "A custom IoT prototype development service focused on transforming innovative concepts into functional, production-ready hardware and software solutions.",
    extendedOverview:
      "We design, develop, and integrate smart electronic devices, embedded firmware, sensors, wireless connectivity, cloud backends, and dashboards. From initial concept validation to working Proof of Concept (PoC) and manufacturing readiness, we help startups and enterprises bring connected products to market.",
    featureGallery: [
      {
        title: "Custom Hardware & PCB Engineering",
        description:
          "Design electronic schematics, power architectures, solar/battery circuits, and multi-layer PCBs ready for enclosure integration.",
        image: "/images/features/proto-pcb-hardware.jpg",
        imageAlt: "Custom IoT hardware schematic and PCB layout",
      },
      {
        title: "Embedded Firmware & Sensor Integration",
        description:
          "Develop reliable firmware for ESP32, STM32, and Arduino with Wi-Fi, BLE, LoRa, 4G, and industrial/environmental sensors.",
        image: "/images/features/proto-embedded-sensors.jpg",
        imageAlt: "Embedded firmware and multi-sensor wireless integration",
      },
      {
        title: "Cloud Backend, AIoT & PoC Validation",
        description:
          "Build real-time web/mobile dashboards, integrate AIoT inference, and validate hardware prototypes for commercial manufacturing.",
        image: "/images/features/proto-cloud-aiot.jpg",
        imageAlt: "IoT cloud backend, AIoT, and dashboard validation",
      },
    ],
    features: [
      {
        title: "IoT Concept & Architecture",
        description:
          "Convert business requirements into practical IoT hardware, connectivity, and cloud solution architectures.",
      },
      {
        title: "Hardware & Custom PCB Design",
        description:
          "Design electronic schematics, hardware architectures, and customised multi-layer PCB layouts.",
      },
      {
        title: "Embedded Firmware Engineering",
        description:
          "Develop reliable firmware for ESP32, ESP8266, Arduino, STM32, and ARM Cortex-M microcontrollers.",
      },
      {
        title: "Multi-Sensor Integration",
        description:
          "Integrate sensors for temperature, humidity, pressure, motion, distance, water levels, energy, and environment.",
      },
      {
        title: "Wireless Connectivity & Protocols",
        description:
          "Implement Wi-Fi, Bluetooth/BLE, LoRa, GSM, 4G, Modbus, and MQTT communication pipelines.",
      },
      {
        title: "AIoT & Edge AI Integration",
        description:
          "Embed Artificial Intelligence and Machine Learning models directly into connected hardware systems.",
      },
      {
        title: "Cloud, Web & Mobile Dashboards",
        description:
          "Build scalable IoT APIs, databases, and real-time dashboards for remote monitoring, alerts, and OTA control.",
      },
      {
        title: "PoC Testing & Manufacturing Support",
        description:
          "Perform sensor calibration, hardware validation, enclosure support, and PCB revisions for commercial production.",
      },
    ],
    applications: [
      "Healthcare and medical monitoring devices",
      "Industrial automation and predictive maintenance",
      "Smart homes and commercial building automation",
      "Water and energy monitoring systems",
      "Agriculture, livestock, and environmental monitoring",
    ],
    businessValue:
      "Helps startups, researchers, and enterprises turn ideas into working IoT products, reduce engineering risk, validate feasibility early, and accelerate time to commercial launch.",
    industries: ["Industrial Automation", "Healthcare & MedTech", "Smart Home & Building", "Agriculture & Energy"],
    faqs: [
      {
        q: "What is included in an IoT Proof of Concept (PoC) engagement?",
        a: "We deliver a working hardware prototype with integrated sensors, embedded firmware, wireless telemetry, and a functional web or mobile dashboard to validate your product in the field.",
      },
      {
        q: "Which microcontrollers and wireless standards do you support?",
        a: "We engineer with ESP32, ESP8266, STM32, and Arduino platforms, supporting Wi-Fi, BLE, LoRa, GSM/4G, Modbus, and MQTT.",
      },
      {
        q: "Do you support enclosure design and manufacturing preparation after prototyping?",
        a: "Yes. Beyond the initial PoC, we assist with PCB revisions, sensor calibration, enclosure integration, and manufacturing documentation.",
      },
    ],
  },
];

export const softwareProducts = products.filter((p) => p.category === "software");
export const iotProducts = products.filter((p) => p.category === "iot");
