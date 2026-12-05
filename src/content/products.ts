import type { Product, IconName } from "@/lib/types";

/**
 * ASK Technology's TARGET products.
 * Page copy (titles, intro, functional flow, functional areas, business benefits and FAQs) is taken word for word
 * from the product pages on the old asktek.net, at the client's request. Only obvious typos are fixed.
 */
const base = [
  {
    slug: "garment-erp-knit-woven",
    code: "ERP",
    name: "TARGET 360 ERP for Manufacturers",
    brand: "TARGET 360 ERP",
    shortName: "TARGET 360 ERP",
    stage: "Planning & export",
    audience: "manufacturers" as const,
    audienceLabel: "For manufacturers and exporters",
    image: "/images/products/manufacturers/enquiry-dashboard.webp",
    headline: "ERP for garment manufacturers and exporters",
    tagline: "Costing, sampling, orders and shipments in one system.",
    heroTitle: "Target 360 ERP – ERP for Textile & Garment Industries",
    heroAccent: "Textile & Garment Industries",
    heroText: "Unleashing Excellence in Textile & Garment Manufacturing",
    intro:
      "Elevate your textile and garment manufacturing with TARGET, our comprehensive ERP solution. Tailored for manufacturers and exporters, TARGET streamlines production processes, optimizes inventory management, and simplifies export documentation. Experience efficiency like never before, and watch your operations seamlessly align with global standards.",
    highlights: ["Live costing with markup control", "One enquiry pipeline", "Multi-unit, multi-currency", "CEO dashboards"],
    stepsTitle: "Functional Flow for TARGET ERP",
    steps: [
      "Enquiry", "Sampling", "Costing", "Approval", "Buyer order",
      "Bill of material", "Budgeting", "Time and Action", "Material Planning", "Price Bidding",
      "Procurement", "Inventory", "Quality Control", "Production", "Documentation & Shipment",
      "Finance & Account", "HR & Payroll", "MIS", "Analysis & Virtual Dashboard",
    ],
    features: [
      { icon: "order" as IconName, title: "Order Processing", text: "Entails seamlessly handling customer orders and overseeing order fulfillment operations, including the generation of invoices, packing slips, and shipping labels." },
      { icon: "chain" as IconName, title: "Supply Chain Integration", text: "Facilitates collaboration with suppliers and distributors by tracking shipments, managing supplier performance, and optimizing procurement processes." },
      { icon: "box" as IconName, title: "Inventory Management", text: "Involves optimizing inventory levels through advanced forecasting techniques to minimize stockouts, alongside managing multi-location warehouses and monitoring material movements." },
      { icon: "shield" as IconName, title: "Quality Control", text: "Measures are implemented throughout the production process, including the capture and analysis of quality data to enhance product quality and compliance." },
      { icon: "factory" as IconName, title: "Production Management", text: "Aims to optimize efficiency by implementing real-time monitoring and scheduling to streamline processes. This involves overseeing the tracking of raw materials, work-in-progress, and finished goods to ensure smooth operations throughout the production cycle." },
      { icon: "wallet" as IconName, title: "Financial Management", text: "Automates processes such as invoicing, billing, and payment processing, while also generating financial reports like profit and loss statements and balance sheets." },
      { icon: "invoice" as IconName, title: "Commercial Invoicing", text: "Generate professional invoices tailored to global buyers' requirements, ensuring smooth transactions and financial compliance." },
    ],
    benefits: [
      { title: "Improved Efficiency", text: "Streamline processes and eliminate manual tasks to increase operational efficiency." },
      { title: "Enhanced Visibility", text: "Gain real-time insights into production, inventory, and financial data for informed decision-making." },
      { title: "Cost Reduction", text: "Optimize inventory levels, minimize stockouts, and reduce production downtime to lower costs." },
      { title: "Increased Customer Satisfaction", text: "Deliver products on time and meet quality standards to enhance customer satisfaction." },
      { title: "Compliance", text: "Ensure compliance with industry regulations and standards, reducing the risk of penalties, fines, and litigation." },
      { title: "Scalability", text: "Scale your operations seamlessly as your business grows, with the flexibility to add new features and modules." },
    ],
    faqs: [
      { q: "What does TARGET ERP mean for the textile and garment industries?", a: "TARGET ERP is ERP software for the textile and garment industry, intended to streamline manufacturing, inventory management, order processing, finance, and supply chain operations, helping manufacturers improve their efficiency and manage their business processes from a single platform." },
      { q: "Does TARGET ERP have inventory management?", a: "Certainly. The software includes inventory management features for businesses in the textile and garment sector, such as management of multiple warehouses, tracking of material movements, inventory forecasting, and optimisation of stock levels." },
      { q: "Does TARGET ERP offer support for garment manufacturing?", a: "Yes, TARGET ERP is designed for garment manufacturing businesses and helps them efficiently manage production planning, raw materials, work-in-progress, finished goods, orders, inventory, and financial processes." },
      { q: "Can TARGET ERP handle textile production processes?", a: "Yes, TARGET ERP enables production management by keeping track of raw materials, work-in-progress, and finished goods; it also helps manufacturers monitor their production schedules and improve workflow efficiency." },
      { q: "What benefits can textile manufacturers get from using TARGET ERP?", a: "TARGET ERP helps textile manufacturers optimize their production, manage their inventory, keep track of materials, improve their quality control, and streamline their order fulfillment. This in turn reduces operational complexity and boosts overall productivity." },
    ],
    fit: { manufacturers: true, buyingHouses: false, exporters: true, brands: false },
    related: ["operation-bulletin-quick-ob", "garment-inspection-software", "buying-house-management"],
    legacyPath: "/erp-for-textiles-and-garments",
  },
  {
    slug: "buying-house-management",
    code: "BMS",
    name: "Buying House Management",
    brand: "Target BMS",
    shortName: "Target BMS",
    stage: "Costing & sourcing",
    audience: "buyingHouses" as const,
    audienceLabel: "For buying houses",
    image: "/images/products/bms/po-amendment-report.webp",
    headline: "Buying house software for apparel sourcing agents",
    tagline: "Keep buyer, factory and margin in one view.",
    heroTitle: "Target BMS – Buying House Management Solutions",
    heroAccent: "Buying House Management",
    heroText: "Enhance Communication and Simplify Vendor Collaboration with Target BMS",
    intro:
      "TARGET - BMS is a comprehensive business management solution designed to streamline operations and enhance efficiency across various aspects of your business. Our product comprises several modules tailored to address specific needs within your organization. Each module offers powerful functionalities to optimize processes and drive growth. From managing orders to tracking finances, TARGET - BMS empowers you to take control and achieve success in today's competitive landscape.",
    highlights: ["Buyer costing and vendor bidding", "Projected profit on every order", "Offline inspection audits", "Accounts for every party"],
    stepsTitle: "Functional Flow for TARGET BMS",
    steps: [
      "Enquiry", "Sampling", "Costing", "Buyer order",
      "Work Order", "Time and Action", "Production", "Quality & Inspection",
      "Documentation & Shipment", "Accounting", "Analysis & Virtual Dashboard", "MIS",
    ],
    features: [
      { icon: "tag" as IconName, title: "Buyer Costing", text: "Effortlessly generate and customize garment costing in alignment with buyer requirements, ensuring accuracy and competitiveness in pricing." },
      { icon: "order" as IconName, title: "Factory Order", text: "TARGET - BMS structures the FOS in terms of trading as well as commission basis. Once the FOS is generated, the system provides the Projected Profit report for the merchandiser and the management for a high-level expected margin." },
      { icon: "clock" as IconName, title: "Time and Action Planning", text: "Track and manage planned execution dates versus actual execution timelines, facilitating on-time delivery and efficient resource allocation." },
      { icon: "offline" as IconName, title: "Inspection Audits", text: "TARGET - BMS acts as a user-friendly tool, especially for the Inspection module, where the QA will be able to inspect in the factory even during the crucial period without internet access. TARGET - BMS captures the data locally while offline and uploads the data back." },
      { icon: "invoice" as IconName, title: "Commercial Invoicing", text: "Generate professional invoices tailored to global buyers' requirements, ensuring smooth transactions and financial compliance." },
      { icon: "wallet" as IconName, title: "Receipt, Payment, Credit Note, Debit Note and Journal Voucher for Buyer, Factory, Supplier and Forwarder", text: "TARGET - BMS has covered all the financial accounting vouchers in the most simplified way, so the end user will not hesitate or find it difficult to understand the accounting flow of the application." },
      { icon: "target" as IconName, title: "Vendor Bidding", text: "An invitation to bid is a way for business owners to get as many bids from vendors as possible for better pricing in terms of margin fixing. Target BMS boosts the system in fixing the fabrics and accessories cost with margin through the timely online bidding process." },
      { icon: "chart" as IconName, title: "Vendor Quotation & Evaluation", text: "The Vendor Bidding feature allows vendors to input their bid prices directly into the system. Once submitted, vendors can also view and compare their quotations with those from other vendors." },
      { icon: "lock" as IconName, title: "Log Based Buyer Access", text: "Operates on a highly secure log-based access system, enhancing overall security and ensuring authorized user stability. Stay confident knowing that your operations are safeguarded against unauthorized access, allowing you to focus on your core tasks with peace of mind." },
      { icon: "store" as IconName, title: "Outlet Management Dashboard", text: "Target BMS provides a user-friendly dashboard for overseeing multiple outlets from a single interface. Our solution offers real-time reporting, hierarchical access control, and seamless integration for efficient management." },
    ],
    benefits: [
      { title: "MIS Analysis Reports", text: "Comprehensive insights into business operations for informed decision-making." },
      { title: "Sales Analysis", text: "Detailed examination of sales data to optimize strategies and improve performance." },
      { title: "Email Alerts & Reminders for Advance", text: "Timely notifications to stay ahead of deadlines and commitments." },
      { title: "Vendor Registration and Fabric Bidding", text: "Streamlined processes for vendor management and material procurement." },
      { title: "Factory Contract Expiry Alert", text: "Proactive notifications to manage contract timelines and renewals efficiently." },
      { title: "Financial Accounting POS System", text: "Managing financial transactions seamlessly within point-of-sale operations." },
    ],
    faqs: [
      { q: "In what way does the Vendor Quotation & Evaluation module make fabric and accessories cheaper?", a: "TARGET BMS simplifies the bidding process by letting several suppliers submit their price offers directly to the database. It helps suppliers compare their quotes with the prices of rivals in real time, which fosters competition and lowers prices while ensuring reasonable margins on fabrics and accessories." },
      { q: "Can we use the Inspection Audits module when the manufacturer has no stable internet access?", a: "Definitely! One of the advantages of the Inspection Audits module is that it allows inspections without an active internet connection. Quality assurance teams can perform inspections without being connected to the internet, and the module saves and stores all the collected information. When the internet is working again, all data synchronizes without failure." },
      { q: "What insights regarding finances does the Factory Order module give to the management and merchandisers?", a: "When you create the Factory Order Sheet (FOS), TARGET BMS automatically calculates the estimated profit report. Merchandisers and the management can then see the forecasts regarding margins and profitability." },
      { q: "What is the significance of Time and Action Planning in timely delivery?", a: "With the Time and Action Planning feature in TARGET BMS, planned implementation dates can be measured against reality in real time. This enables early detection of delays, which leads to better handling of resources and corrective steps to fulfill delivery obligations to international customers." },
      { q: "Is our business data safe with TARGET BMS, and who has access to it?", a: "TARGET BMS is equipped with user privileges, which means end users are tracked and can access particular information only according to their permissions." },
    ],
    fit: { manufacturers: false, buyingHouses: true, exporters: true, brands: true },
    related: ["garment-inspection-software", "garment-erp-brands", "garment-erp-knit-woven"],
    legacyPath: "/buying_house_management",
  },
  {
    slug: "garment-inspection-software",
    code: "IOG",
    name: "Garment Inspection Software",
    brand: "TARGET 360 Inspection On Go",
    shortName: "Inspection On Go",
    stage: "Quality",
    audience: "buyingHouses" as const,
    audienceLabel: "For QA teams, buying houses and factories",
    image: "/images/products/inspection-on-go/garment-report-hero.webp",
    headline: "Inspect anywhere",
    tagline: "Report the moment you finish.",
    heroTitle: "Target Inspection On Go – Quality Checks That Move With You",
    heroAccent: "Move With You",
    heroText: "Tailored for Garment Industry Quality",
    intro:
      "Inspection On Go is a robust solution designed to streamline garment inspection processes from order creation to quality checks, optimizing workflow and ensuring transparency at every stage. It integrates real-time monitoring, offline capabilities, and mobile accessibility to help manufacturers and quality assurance teams maintain high standards, even in remote or disconnected environments.",
    highlights: ["Works offline, syncs later", "AQL-based inspections", "Garment and fabric reports", "PDF reports in one click"],
    stepsTitle: "Functional Flow for Inspection On Go",
    steps: [
      "Predefining AQL Parameters", "Buyer order", "Work Order",
      "Inspection Creation – Inline", "Inspection Creation – Pre Final", "Inspection Creation – Final",
      "Inspection Summary Report", "Defect Summary Report", "Defect Unit per Hundred",
    ],
    features: [
      { icon: "order" as IconName, title: "Buyer Order Management", text: "Seamlessly handle all aspects of buyer orders, from initial inquiry to direct order creation, enhancing efficiency and customer satisfaction." },
      { icon: "factory" as IconName, title: "Factory Order", text: "TARGET - IOG structures the FOS in terms of trading. Once the FOS is generated, the system provides the Projected Profit report for the merchandiser and the management for a high-level expected margin." },
      { icon: "offline" as IconName, title: "Inspection Audits", text: "TARGET - IOG acts as a user-friendly tool, especially for the Inspection module, where the QA will be able to inspect in the factory even during the crucial period without internet access. TARGET - IOG captures the data locally while offline and uploads the data back." },
      { icon: "lock" as IconName, title: "Access Control Management", text: "Multi-level access control ensures only authorized personnel can access sensitive data. Access the entire organization structure from anywhere through our cloud server integrated solution." },
      { icon: "chart" as IconName, title: "Real-Time Reporting with Target MIS", text: "Target MIS serves as a real-time reporting assistant, offering end-to-end traceability from Buyer Order to Factory Order and Inspection Status. It caters to various management levels by providing information in both summarized and detailed formats." },
      { icon: "shield" as IconName, title: "Inspection On-Go for QA", text: "Explore the unique product-tailored inspections through the Target Inspection On Go module. Effortlessly configure a variety of quality check types to ensure each item is properly checked for defects. Web and Mobile Integrated Solution." },
      { icon: "mobile" as IconName, title: "Offline Functionality & Sync Feature", text: "Our app supports offline inspections and data recording. Once online, the sync feature updates all information seamlessly, ensuring no data loss and keeping records up-to-date on both web and mobile platforms." },
    ],
    benefits: [
      { title: "Data-Driven Decision Making", text: "Make informed decisions based on real-time data and historical trends, leading to better quality control and optimized production." },
      { title: "Predictive Quality Control", text: "Use trends and patterns to predict potential quality issues and take preventative action before they impact production." },
      { title: "Increased Transparency", text: "Share analytics and insights across teams, fostering greater transparency and collaboration in improving product quality." },
      { title: "Continuous Improvement", text: "With access to detailed analytics, manufacturers can refine their processes over time, resulting in higher-quality output and reduced defect rates." },
    ],
    faqs: [
      { q: "What is TARGET Inspection On Go?", a: "TARGET Inspection On Go is software for garment inspections designed to simplify the quality control process from order creation to final checks. It enables QA teams to carry out efficient monitoring of inspections by means of web and mobile platforms." },
      { q: "Is TARGET Inspection On Go available on mobile devices?", a: "Yes, TARGET Inspection On Go is an integrated solution for garment inspection that is available on both web and mobile platforms, allowing QA teams to carry out inspections, record data, and conveniently access inspection information from various locations." },
      { q: "Does TARGET Inspection On Go provide real-time inspection reports?", a: "Certainly. The integrated Target MIS offers real-time reports and end-to-end traceability ranging from buyer orders through to factory orders and inspection status, and management has access to both summary and detailed reports." },
      { q: "Can TARGET Inspection On Go function without an internet connection?", a: "Yes, the software includes offline garment inspections so that members of the QA team can record inspection data even if they have no internet access. The data is then automatically synced with the system as soon as the device is connected." },
      { q: "How does TARGET Inspection On Go improve garment quality control?", a: "TARGET Inspection On Go lets inspectors record checks quickly in real time using a mobile device. This way, they can spot problems right away and share updates with the team. The tool keeps all inspection data in one place, which makes it easy to track patterns and see where issues happen most. Teams can use this information to fix problems sooner. As a result, fewer bad garments leave the factory, and customers get better products." },
    ],
    fit: { manufacturers: true, buyingHouses: true, exporters: true, brands: true },
    related: ["buying-house-management", "garment-erp-knit-woven", "garment-erp-brands"],
    legacyPath: "/garment_inspection_softwares",
  },
  {
    slug: "garment-erp-brands",
    code: "PLM",
    name: "TARGET 360 ERP for Brands",
    brand: "TARGET 360 ERP for Brands",
    shortName: "TARGET 360 for Brands",
    stage: "Sampling & development",
    audience: "buyingHouses" as const,
    audienceLabel: "For fashion brands",
    image: "/images/products/brands/sampling-dashboard-hero.webp",
    headline: "Sampling and PLM for retail and local brands",
    tagline: "Run samples, tech packs, approvals and orders in one place.",
    heroTitle: "Target 360 Brands – Garment Sampling, from Sample Brief to Buyer Delivery",
    heroAccent: "Garment Sampling",
    heroText: "Streamlining the Sampling Process in the Apparel Industry",
    intro:
      "Managing samples manually in the apparel industry often leads to inefficiencies, miscommunication, and costly errors. Our integrated software automates and optimizes the entire sampling process, providing a seamless connection with purchasing, inventory, production, and delivery. This ensures accurate tracking and communication between departments, minimizing errors and aligning sample specifications with bulk orders.",
    highlights: ["Accurate sample costing", "Tech pack and style approvals", "Barcode material tracking", "Material reconciliation"],
    stepsTitle: "Optimizing Garment Production – Essential Steps",
    stepsImage: "/images/products/brands/sampling-workflow.webp",
    stepsImageAlt:
      "Optimizing Garment Production – Essential Steps: 1 Sampling Costing, 2 Sample Order and Assortment, 3 Purchase Management, 4 Inventory Management, 5 Production Management, 6 Delivery to Customer, 7 Material Reconciliation",
    features: [
      { icon: "tag" as IconName, title: "Sampling Costing", text: "Offers a comprehensive overview of fabric, trim requirements, color and size variations, and special instructions. Helps create an accurate cost structure to align with customer expectations and budget." },
      { icon: "swatch" as IconName, title: "Sample Order Entry and Assortment", text: "Streamlines order management by entering precise details, including color, size, and quantity. Prevents errors during sample creation, ensuring production meets customer specifications." },
      { icon: "layers" as IconName, title: "Purchase Management", text: "Consolidates fabric and trim requirements across samples, allowing for pooled purchase orders. Reduces redundancy, lowers costs, and ensures the correct materials are available when needed." },
      { icon: "box" as IconName, title: "Inventory Management", text: "Tracks materials from receipt to production using unique barcodes, optimizing inventory levels and documenting material consumption to avoid wastage." },
      { icon: "factory" as IconName, title: "Production Management", text: "Manages the sample production workflow, tracking progress and aligning with customer specifications. Integrates with other system modules to ensure timely and high-quality sample delivery." },
      { icon: "truck" as IconName, title: "Delivery to Customer", text: "Manages the packaging and delivery process, tracking schedules to ensure timely delivery and maintain customer satisfaction through clear communication." },
      { icon: "chart" as IconName, title: "Material Reconciliation and Sampling Completed Report", text: "Analyzes material usage, comparing purchased materials with consumption and leftover stock. Provides insights into production efficiency, supporting accurate cost assessment and financial planning." },
    ],
    benefits: [
      { title: "Improved Communication", text: "Enhances coordination between departments, reducing errors and miscommunication." },
      { title: "Cost Control", text: "Tracks material costs and usage, helping to manage budgets more efficiently." },
      { title: "Enhanced Accuracy", text: "Automates sample tracking, minimizing mistakes and improving order precision." },
      { title: "Production Efficiency", text: "Streamlines production timelines to meet customer deadlines effectively." },
      { title: "Inventory Optimization", text: "Monitors stock levels, ensuring materials are used efficiently with minimal waste." },
      { title: "Customer Satisfaction", text: "Ensures timely delivery and quality, improving overall client satisfaction." },
    ],
    faqs: [
      { q: "What is TARGET ERP Fashion PLM and its impact on reducing time-to-market and sampling costs?", a: "TARGET ERP provides a platform that connects all stages of development and production in one source of information, removing paperwork from the process, eliminating excessive samples, getting approvals quickly and forecasting costs accurately. It has built-in functions for the fashion industry such as tech packs, BOMs and schedule monitoring." },
      { q: "What AI-related opportunities does TARGET ERP provide to enhance fashion work?", a: "TARGET ERP contains a group of AI-based solutions, called TARGET AI Copilots, to boost fashion processes. Margin Sentinel controls margins according to the planned requirements. Tech Pack Reader captures technical info from PDF documents in a second. Style Generator automatically generates color and style ideas based on inspirations. Bid Runner automates vendor quotation follow-ups. Intelligent Product Search finds all reference styles in a moment. All these tools relieve employees of manual work and speed up decision-making in apparel manufacturing." },
      { q: "What is the time required for implementing TARGET ERP PLM in the apparel manufacturing sector?", a: "The length of time for implementation varies: standard integration takes 2–6 weeks, a phased multi-module rollout 6–8 weeks, and a highly complex multi-country setup 8–12 weeks. TARGET ERP uses modern cloud-based storage, so there is no hardware installation or hosting to deal with." },
      { q: "What is the distinction between TARGET ERP and common PLM systems used in various sectors?", a: "Normal PLMs were designed for use across various industries and were then modified for use in apparel, so the solution contains compromises. With TARGET ERP, all functions relevant to the fashion industry have been designed from inception. This means characteristics like colorways, fits, trims, seasons, lab dips, tech packs, and BOM work automatically rather than your teams needing to define them as custom fields." },
      { q: "In what ways does TARGET ERP maintain the safety of product specifications, materials and suppliers' data?", a: "TARGET ERP operates on secure cloud infrastructure with role-based access privileges that allow access to data only to authorized members of staff. Sensitive product, materials and suppliers' information is no longer kept in unsecured spreadsheets and shared drives, since it is stored in one cohesive database. Access to the database is tracked and auditable, ensuring regulatory compliance in apparel production and export." },
    ],
    fit: { manufacturers: true, buyingHouses: true, exporters: false, brands: true },
    related: ["buying-house-management", "garment-inspection-software", "garment-erp-knit-woven"],
    legacyPath: "/garments_sampling_software",
  },
  {
    slug: "operation-bulletin-quick-ob",
    code: "OB",
    name: "Operation Bulletin (Quick OB)",
    brand: "Quick OB",
    shortName: "Quick OB",
    stage: "Production",
    audience: "manufacturers" as const,
    audienceLabel: "For industrial engineers and the sewing floor",
    image: "/images/products/quick-ob/process-dashboard-hero.webp",
    headline: "Operation bulletin and production tracking",
    tagline: "Build the OB, calculate SMV and track every hour.",
    heroTitle: "Quick OB – Revolutionizing Operation Bulletin",
    heroAccent: "Operation Bulletin",
    heroText: "Planning for Garment Manufacturers",
    intro:
      "Quick OB is a user-friendly, cloud-based application designed to help garment manufacturers streamline their operation bulletin planning. It simplifies key tasks like SMV (Standard Minute Value) calculation, production planning, and performance tracking, saving industrial engineers valuable time. By digitizing manual processes, Quick OB improves accuracy, allows easy reuse of data for repeat styles, and optimizes resource allocation. With real-time monitoring and customizable reports, it supports line writers, engineers, supervisors, and management in running a more efficient and transparent production process.",
    highlights: ["SMV in minutes", "Hour-by-hour tracking", "Planned vs actual, live", "Reuse data for repeat styles"],
    stepsTitle: "Streamlining Garment Production - Key Steps",
    stepsImage: "/images/products/quick-ob/production-steps.webp",
    stepsImageAlt:
      "Streamlining Garment Production - Key Steps: 1 Buyer Order, 2 Operation Bulletin, 3 Time Study, 4 Hourly/Daily Production, 5 Production Tracker, 6 Skill Matrix Tracker, 7 Style-Wise Production Analysis, 8 Planned Vs Actual",
    features: [
      { icon: "layers" as IconName, title: "Operation Bulletin", text: "Quick OB provides a powerful, reusable operation bulletin system that allows manufacturers to streamline operations across various styles. This feature is perfect for industrial engineers and production teams looking to plan operations efficiently. With its rapid SMV calculation, instant operation planning, and reusable data for repeat styles, this tool revolutionizes production processes and boosts efficiency." },
      { icon: "clock" as IconName, title: "Time & Study Calculation", text: "Conduct time studies with ease using Quick OB's built-in digital stopwatch. After running the study four times, the system automatically calculates the average, making it simple to determine the SAM (Standard Allowed Minutes). Integrated directly with the operation bulletin, this feature allows for quick worker allocation, machine count planning, and precise production cost estimation." },
      { icon: "mobile" as IconName, title: "Hourly / Daily Production", text: "Our digital solution provides a transparent, streamlined method for collecting hourly and daily production data. Line writers and supervisors can enter production status from any device, ensuring real-time data flow. Management teams can track factory and employee efficiency and receive quick, actionable analytical reports." },
      { icon: "target" as IconName, title: "Production Tracker", text: "Stay on top of production progress with real-time tracking. Compare planned vs. actual production, identify delays, and monitor the efficiency of each line. The system provides valuable insights into cost efficiency and bottleneck identification." },
      { icon: "chart" as IconName, title: "Style-Wise Production Analysis", text: "Get a detailed breakdown of production progress for each style. Compare planned versus actual costs and timelines, allowing for better decision-making and quicker identification of issues that cause delays." },
      { icon: "bell" as IconName, title: "Planned vs. Actual Monitoring", text: "Quick OB empowers manufacturers to monitor and analyze the gap between planned and actual production outputs. This feature drives continuous improvement by providing insights into production efficiency and potential areas of improvement." },
      { icon: "users" as IconName, title: "Skill Matrix Tracker", text: "Quick OB allows you to track and analyze employee skills with ease. This feature grades employees based on their operation performance, helping identify multi-skilled operators and top performers. It's an invaluable tool for tracking planned versus actual performance at an employee level." },
    ],
    // The old site lists the business benefits by role.
    rolesTitle: "Unlocking Business Advantages",
    roles: [
      {
        title: "For Industrial Engineers",
        points: [
          "Digital Operation Bulletin Planning: Streamline and digitize operation bulletin planning for greater efficiency.",
          "Accurate SMV Calculation: Utilize the time study feature to calculate SMVs with precision.",
          "Intelligent Reusability: Reuse operation bulletins and SMVs for repeat styles, saving time and effort.",
          "Efficient Resource Allocation: Plan machine counts, worker allocation, and production costs quickly and efficiently.",
          "Skill Matrix Integration: Identify top-performing operators based on skill levels, helping optimize workforce management.",
          "Real-Time Production Monitoring: Track unit-level and employee-level performance based on time studies.",
        ],
      },
      {
        title: "For Production Line Writers",
        points: [
          "Digital Line Writing: Transform traditional line writing into a digital process, accessible via mobile devices.",
          "Simplified Data Entry: Combine multiple data points like hours worked, individual, and line performance into a single entry.",
          "Real-Time Monitoring: Access real-time production targets and employee efficiency data at any time.",
          "Customizable Reporting: Tailor reports to meet specific operational needs.",
        ],
      },
      {
        title: "For Supervisors",
        points: [
          "Instant Production Status: Track the status of line production in real-time.",
          "Performance Monitoring: Identify high and low performers easily, providing insights for improvement.",
          "Detailed Hourly Reports: Generate and review hour-wise production reports effortlessly.",
        ],
      },
      {
        title: "For Management",
        points: [
          "Real-Time Reporting: Access comprehensive reports from anywhere, without relying on intermediaries.",
          "Transparency and Accountability: Promote transparency across all levels of the organization with real-time data sharing.",
          "Performance Insights: Get quick insights into unit-wise, line-wise, and employee-wise performance.",
          "Employee Efficiency Tracking: Evaluate individual employee efficiency, assisting with performance reviews and salary assessments.",
          "Planned vs. Actual Monitoring: Stay on top of production goals and outcomes, driving continuous improvement.",
          "Flexible and Customizable Reports: Access style-wise, day-wise, and month-wise reports tailored to your specific needs.",
        ],
      },
    ],
    faqs: [
      { q: "What is Quick OB?", a: "Quick OB is a cloud-based software application for garment manufacturers that assists teams in planning their operations, working out the SMV, managing production, and tracking performance digitally." },
      { q: "What benefits does Quick OB provide to garment manufacturers?", a: "Quick OB makes it easier to plan operation bulletins, track production, and manage the production line. It cuts down on the amount of manual work, increases accuracy, and enables teams to make quicker production decisions." },
      { q: "Who can use Quick OB?", a: "Industrial engineers, production line workers, supervisors, and management of garment factories can find the Quick OB tool useful. It offers digital operation planning, production monitoring, performance insights, and customizable reports." },
      { q: "Is it possible for Quick OB to track garment production in real time?", a: "Yes, Quick OB offers real-time production tracking so that supervisors and management can compare planned production with actual production, keep an eye on line efficiency, and detect any delays or bottlenecks." },
      { q: "Does Quick OB support time study and SMV calculation?", a: "Yes, Quick OB has time study and SMV/SAM calculation features, and this enables industrial engineers to plan worker allocation, machine requirements, and production costs more accurately." },
    ],
    fit: { manufacturers: true, buyingHouses: false, exporters: false, brands: false },
    related: ["garment-erp-knit-woven", "garment-inspection-software", "garment-erp-brands"],
    legacyPath: "/operation_bulletin",
  },
  {
    slug: "target-360-hrms",
    code: "HRMS",
    name: "TARGET 360 HRMS",
    brand: "TARGET 360 HRMS",
    shortName: "TARGET 360 HRMS",
    stage: "People & payroll",
    audience: "manufacturers" as const,
    audienceLabel: "For HR and admin teams",
    image: "/images/hrms-mockup.png",
    headline: "Attendance, payroll and staff records, made simple",
    tagline: "Handle attendance, payroll and staff records with less effort.",
    heroTitle: "Target 360 HRMS – HR & Payroll Solutions",
    heroAccent: "HR & Payroll",
    heroText: "Empowering Your Workforce, Streamlining Payroll",
    intro:
      "Say goodbye to HR and payroll complexities with Target HRMS. Tailored for diverse industries, especially manufacturing and compliance-focused factories, our solution provides a complete HR and payroll package. Experience the ease of mobile-responsive dashboards, ensuring that your workforce management is as dynamic as your business.",
    highlights: ["Attendance in one place", "Payroll without spreadsheets", "Complete staff records", "Connected to TARGET 360"],
    // "Key Features" on the old page.
    tags: ["Employee Management", "Attendance Tracking", "Payroll Processing", "Benefits Administration", "Performance Management", "Compliance Management"],
    features: [
      { icon: "users" as IconName, title: "Employee Management", text: "Involves maintaining a centralized employee database to manage personnel information such as contact details, employment history, and performance reviews, along with providing an employee self-service portal for accessing personal information, submitting leave requests, and updating details." },
      { icon: "clock" as IconName, title: "Time & Attendance", text: "Tracking utilizes an automated system to record employee attendance, hours worked, and overtime, often integrating with biometric devices or mobile apps for accurate time capture." },
      { icon: "wallet" as IconName, title: "Payroll Processing", text: "Includes comprehensive functionality to calculate salaries, deductions, and taxes accurately, along with automated payroll runs that cover direct deposit, check printing, and tax filing." },
      { icon: "shield" as IconName, title: "Benefits Administration", text: "Encompasses the management of employee benefits such as health insurance, retirement plans, and flexible spending accounts, including enrollment management, eligibility tracking, and employee self-service for benefits selection." },
      { icon: "chart" as IconName, title: "Performance Management", text: "Involves implementing a performance appraisal system for setting goals, conducting evaluations, and providing feedback, supported by performance dashboards and analytics for tracking employee performance and identifying areas for improvement." },
    ],
    benefits: [
      { title: "Efficiency", text: "Streamline HR processes, reduce manual tasks, and improve overall efficiency." },
      { title: "Accuracy", text: "Minimize errors in payroll processing and compliance management, ensuring accurate and timely payments." },
      { title: "Employee Satisfaction", text: "Provide self-service options for employees, empowering them to manage their information and benefits." },
      { title: "Compliance", text: "Ensure compliance with labor laws, regulations, and industry standards, reducing the risk of penalties and fines." },
      { title: "Cost Savings", text: "Reduce administrative costs associated with HR and payroll tasks." },
      { title: "Insightful Reporting", text: "Access real-time data and analytics for informed decision-making and strategic workforce planning." },
    ],
    faqs: [
      { q: "In what ways does TARGET HRMS ensure correct payroll processing and adherence to tax laws?", a: "TARGET HRMS contains a powerful payroll processing feature that automatically computes salaries, deductions, and taxes accurately. The system can perform automatic payroll runs, provide direct payment options, print checks, and file taxes – all of which cut down the chances of errors and help you comply with labor laws and tax regulations." },
      { q: "Are employees able to access their personal information and benefits without HR help?", a: "Indeed, TARGET HRMS has self-service features that let employees access personal information, request leave, modify their profiles, and enroll in benefits. This helps to decrease the workload of HR professionals and gives employees the opportunity to work independently." },
      { q: "How does the Time & Attendance system work, and can it work with our current biometric devices?", a: "TARGET HRMS contains an automated time and attendance recording system that accurately captures attendance and the number of hours worked. It operates with biometric machines or mobile devices, guaranteeing real-time attendance accounting without manual data entry." },
      { q: "What performance management tools does TARGET HRMS offer for monitoring the growth of employees?", a: "The Performance Management module allows for goal setting and performance assessments, and provides a feedback mechanism. It features performance dashboards and performance-related analytics, making it possible to monitor performance indicators in real time, identify areas of improvement, and make informed, data-based decisions about the development and retention of the workforce." },
      { q: "Is TARGET HRMS appropriate for manufacturing and compliance-oriented factories, and how can it help comply with regulations?", a: "Yes, TARGET HRMS is designed specifically for the manufacturing industry and compliance practices. It includes compliance management features needed to comply with labor laws, industry standards, and regulations for factories. The system centralizes employee records and automates compliance-related processes." },
    ],
    fit: { manufacturers: true, buyingHouses: true, exporters: true, brands: false },
    related: ["garment-erp-knit-woven", "operation-bulletin-quick-ob", "garment-inspection-software"],
    legacyPath: "/Target_HRMS_HR_and_Payroll_Solutions",
  },
];

/** Search, answer-engine and AI-assistant fields for each product. */
const extra: Record<string, Pick<Product, "answer" | "keywords" | "seo">> = {
  "garment-erp-knit-woven": {
    answer:
      "TARGET ERP is ERP software for textile and garment manufacturers and exporters by ASK Technology. It streamlines production, optimizes inventory and simplifies export documentation, covering order processing, supply chain integration, inventory management, quality control, production management, financial management and commercial invoicing on one platform.",
    keywords: ["garment ERP software", "apparel ERP", "ERP for garment manufacturers", "textile ERP software", "ERP for garment exporters"],
    seo: {
      title: "Garment ERP Software for Manufacturers | TARGET 360",
      description:
        "TARGET ERP for textile and garment manufacturers and exporters: order processing, supply chain, inventory, quality control, production, finance and commercial invoicing.",
    },
  },
  "buying-house-management": {
    answer:
      "TARGET BMS is buying house management software by ASK Technology. It covers buyer costing, factory orders on trading or commission basis with a projected profit report, time and action planning, offline inspection audits, commercial invoicing, vendor bidding and quotation evaluation, accounting vouchers for every party, log-based buyer access and an outlet management dashboard.",
    keywords: ["buying house software", "buying house management software", "garment sourcing software", "vendor bidding software", "merchandising software"],
    seo: {
      title: "Buying House Management Software | Target BMS",
      description:
        "TARGET BMS buying house software: buyer costing, factory orders with projected profit, T&A planning, offline inspection audits, vendor bidding and accounts.",
    },
  },
  "garment-inspection-software": {
    answer:
      "TARGET Inspection On Go is garment inspection software by ASK Technology. It streamlines inspection from buyer order to final quality check, with AQL-based inline, pre-final and final inspections, offline inspections that sync when back online, web and mobile access, and real-time reporting through Target MIS.",
    keywords: ["garment inspection software", "fabric inspection software", "AQL inspection app", "garment QC software", "offline inspection app", "4-point fabric inspection"],
    seo: {
      title: "Garment and Fabric Inspection Software | Inspection On Go",
      description:
        "TARGET Inspection On Go: garment inspection software with AQL inline, pre-final and final checks, offline mode with sync, web and mobile apps and real-time MIS reports.",
    },
  },
  "garment-erp-brands": {
    answer:
      "TARGET Garments Sampling is sampling and fashion PLM software by ASK Technology. It automates the sampling process from sampling costing and sample order entry through purchase, barcode inventory, production and delivery to material reconciliation, so sample specifications stay aligned with bulk orders.",
    keywords: ["fashion PLM software", "apparel PLM software", "garment sampling software", "sample tracking software", "PLM for fashion brands", "tech pack management software"],
    seo: {
      title: "Sampling and PLM Software for Fashion Brands | TARGET 360",
      description:
        "TARGET Garments Sampling and fashion PLM: sampling costing, sample orders, purchase, barcode inventory, production, delivery and material reconciliation.",
    },
  },
  "operation-bulletin-quick-ob": {
    answer:
      "Quick OB is a cloud-based operation bulletin application for garment manufacturers by ASK Technology. It simplifies SMV calculation with a digital time study, operation bulletin planning, hourly and daily production entry, production tracking, style-wise analysis, planned vs actual monitoring and a skill matrix tracker.",
    keywords: ["operation bulletin software", "SMV calculation software", "line balancing software", "garment production tracking", "skill matrix software"],
    seo: {
      title: "Operation Bulletin and SMV Software | Quick OB",
      description:
        "Quick OB: cloud operation bulletin software for garment factories with time study and SMV, hourly production, planned vs actual tracking and skill matrix.",
    },
  },
  "target-360-hrms": {
    answer:
      "Target HRMS is HR and payroll software by ASK Technology for manufacturing and compliance-focused factories. It covers employee management with self-service, time and attendance with biometric integration, payroll processing, benefits administration, performance management and compliance management, with mobile-responsive dashboards.",
    keywords: ["HRMS for garment industry", "payroll software for garment factory", "attendance software for factories", "garment factory HR software"],
    seo: {
      title: "HRMS and Payroll Software for Garment Factories",
      description:
        "Target HRMS: HR and payroll software for factories with employee self-service, biometric attendance, payroll, benefits, performance and compliance management.",
    },
  },
};

/**
 * Pictures from the old asktek.net product pages, in page order: the functional flow chart,
 * one picture per functional area and one icon per business benefit.
 */
const L = "/images/legacy";
const legacy: Record<string, { flow?: string; features: string[]; benefits: string[]; keyFeatures?: string[] }> = {
  "garment-erp-knit-woven": {
    flow: `${L}/flow/erp.webp`,
    features: ["orderpp", "ssm", "im", "Manufacturing", "ppp", "finance", "ci"].map((x) => `${L}/erp/${x}.webp`),
    benefits: ["time-management", "vision", "costs", "satisfaction", "approval", "maximize"].map((x) => `${L}/erp/${x}.webp`),
  },
  "buying-house-management": {
    flow: `${L}/flow/bms.webp`,
    features: ["buyerc", "factory", "time", "audit", "commercial", "receipt", "vendor", "evaluation", "log", "dashboardd"].map((x) => `${L}/erp/${x}.webp`),
    benefits: ["dashboard", "costs", "alert", "auction", "expiry", "payment-system"].map((x) => `${L}/erp/${x}.webp`),
  },
  "garment-inspection-software": {
    flow: `${L}/flow/iog.webp`,
    features: [1, 2, 3, 4, 5, 6, 7].map((x) => `${L}/iog/${x}.webp`),
    benefits: ["time-management", "vision", "eye-care", "satisfaction"].map((x) => `${L}/erp/${x}.webp`),
  },
  "garment-erp-brands": {
    features: [1, 2, 3, 4, 5, 6, 7].map((x) => `${L}/sampling/${x}.webp`),
    benefits: ["collaboration", "costs", "satisfaction", "statistics", "inventory-management", "quality-assurance"].map((x) => `${L}/erp/${x}.webp`),
  },
  "operation-bulletin-quick-ob": {
    features: [1, 2, 3, 4, 9, 100, 7].map((x) => `${L}/ob/${x}.webp`),
    benefits: [],
  },
  "target-360-hrms": {
    features: ["em", "ta", "pp", "ba", "pm"].map((x) => `${L}/hrms/${x}.webp`),
    benefits: ["/erp/statistics", "/hrms/target", "/erp/satisfaction", "/erp/approval", "/erp/costs", "/hrms/insight"].map((x) => `${L}${x}.webp`),
    keyFeatures: ["perform", "process", "fiscal", "manager", "employee", "compliance"].map((x) => `${L}/hrms/${x}.webp`),
  },
};

/** Product logos shown on the home page product cards. Products without one show their icon until a logo is uploaded in the CMS. */
const logos: Record<string, string> = {
  "garment-erp-knit-woven": "/images/target-360-logo.png",
  "garment-erp-brands": "/images/target-360-logo.png",
  "target-360-hrms": "/images/target-360-logo.png",
};

export const products: Product[] = base.map((b) => {
  const p: Product = { ...b, ...extra[b.slug], ...(logos[b.slug] ? { logo: logos[b.slug] } : {}) };
  const g = legacy[p.slug];
  if (!g) return p;
  return {
    ...p,
    ...(g.flow ? { stepsImage: g.flow, stepsImageAlt: `${p.stepsTitle}: ${(p.steps || []).join(", ")}` } : {}),
    features: p.features.map((f, i) => ({ ...f, image: g.features[i] })),
    benefits: p.benefits?.map((x, i) => ({ ...x, image: g.benefits[i] })),
    keyFeatures: g.keyFeatures && p.tags?.map((t, i) => ({ title: t, image: g.keyFeatures![i] })),
  };
});
