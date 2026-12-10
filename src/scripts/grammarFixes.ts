/**
 * The approved grammar corrections. A string pair replaces that text wherever it appears;
 * a pair marked `whole` replaces a field only when the field is exactly that text (titles);
 * a RegExp pair replaces whole words (spelling and product names).
 */
type Fix = [from: string | RegExp, to: string] | [from: string, to: string, mode: "whole"];

export const GRAMMAR_FIXES: Fix[] = [
  // TARGET 360 ERP for Manufacturers
  ["designed for garment manufacturers, exporters.", "designed for garment manufacturers and exporters."],
  ["Entails seamlessly handling customer orders and overseeing order fulfillment operations, including the generation of invoices, packing slips, and shipping labels.", "Handles customer orders and order fulfillment from start to finish, including invoices, packing slips and shipping labels."],
  ["Involves optimizing inventory levels through advanced forecasting techniques to minimize stockouts, alongside managing multi-location warehouses and monitoring material movements.", "Optimizes inventory levels with advanced forecasting to minimize stockouts. Manages multi-location warehouses and tracks every material movement."],
  ["Measures are implemented throughout the production process, including the capture and analysis of quality data to enhance product quality and compliance.", "Applies quality checks throughout the production process. Captures and analyzes quality data to improve product quality and compliance."],
  ["Aims to optimize efficiency by implementing real-time monitoring and scheduling to streamline processes. This involves overseeing the tracking of raw materials, work-in-progress, and finished goods to ensure smooth operations throughout the production cycle.", "Improves efficiency with real-time monitoring and scheduling. Tracks raw materials, work-in-progress and finished goods for smooth operations throughout the production cycle."],
  ["Generate professional invoices tailored to global buyers' requirements, ensuring smooth transactions and financial compliance.", "Generates professional invoices tailored to each global buyer's requirements, ensuring smooth transactions and financial compliance."],
  ["What does TARGET ERP mean for the textile and garment industries?", "What is TARGET ERP for the textile and garment industry?"],
  ["optimisation of stock levels", "optimization of stock levels"],

  // TARGET BMS
  ["TARGET - BMS is a comprehensive business management solution designed to streamline operations and enhance efficiency across various aspects of your business. Our product comprises several modules tailored to address specific needs within your organization. Each module offers powerful functionalities to optimize processes and drive growth. From managing orders to tracking finances, TARGET - BMS empowers you to take control and achieve success in today's competitive landscape.", "TARGET BMS is a complete buying house management solution that streamlines operations and improves efficiency across your business. Its modules are built for the specific needs of a buying house, and each one helps you optimize processes and grow. From managing orders to tracking finances, TARGET BMS keeps you in control in today's competitive market."],
  ["TARGET - BMS structures the FOS in terms of trading as well as commission basis. Once the FOS is generated, the system provides the Projected Profit report for the merchandiser and the management for a high-level expected margin.", "TARGET BMS creates the Factory Order Sheet (FOS) on a trading or commission basis. Once the FOS is generated, the system produces a Projected Profit report, giving merchandisers and management a clear view of the expected margin."],
  ["TARGET - BMS acts as a user-friendly tool, especially for the Inspection module, where the QA will be able to inspect in the factory even during the crucial period without internet access. TARGET - BMS captures the data locally while offline and uploads the data back.", "With TARGET BMS, QA teams can inspect in the factory even without internet access. The data is saved on the device while offline and uploaded automatically when the connection is back."],
  ["Receipt, Payment, Credit Note, Debit Note and Journal Voucher for Buyer, Factory, Supplier and Forwarder", "Accounting Vouchers for Every Party", "whole"],
  ["TARGET - BMS has covered all the financial accounting vouchers in the most simplified way, so the end user will not hesitate or find it difficult to understand the accounting flow of the application.", "TARGET BMS covers every accounting voucher (receipt, payment, credit note, debit note and journal) for buyers, factories, suppliers and forwarders, in a simple flow that every user can follow."],
  ["An invitation to bid is a way for business owners to get as many bids from vendors as possible for better pricing in terms of margin fixing. Target BMS boosts the system in fixing the fabrics and accessories cost with margin through the timely online bidding process.", "An invitation to bid lets you collect as many vendor bids as possible, so you get the best price and protect your margin. With timely online bidding, TARGET BMS helps you fix fabric and accessory costs with the right margin."],
  ["Log Based Buyer Access", "Log-Based Buyer Access", "whole"],
  ["Operates on a highly secure log-based access system, enhancing overall security and ensuring authorized user stability. Stay confident knowing that your operations are safeguarded against unauthorized access, allowing you to focus on your core tasks with peace of mind.", "Runs on a secure, log-based access system, so only authorized users can get in. Your operations stay protected from unauthorized access, and you can focus on your work with peace of mind."],
  ["Target BMS provides a user-friendly dashboard", "TARGET BMS provides a user-friendly dashboard"],
  ["Email Alerts & Reminders for Advance", "Advance Email Alerts & Reminders", "whole"],
  ["Managing financial transactions seamlessly within point-of-sale operations.", "Manages financial transactions seamlessly within point-of-sale operations."],
  ["submit their price offers directly to the database", "submit their price offers directly into the system"],
  ["What insights regarding finances does the Factory Order module give to the management and merchandisers?", "What financial insights does the Factory Order module give management and merchandisers?"],
  ["What is the significance of Time and Action Planning in timely delivery?", "How does Time and Action Planning help with on-time delivery?"],
  ["planned implementation dates can be measured against reality in real time", "planned dates are compared with actual dates in real time"],
  ["TARGET BMS is equipped with user privileges, which means end users are tracked and can access particular information only according to their permissions.", "TARGET BMS uses user privileges: every user's activity is logged, and each user sees only the information their permissions allow."],

  // TARGET Inspection On Go
  ["Tailored for Garment Industry Quality", "Built for Quality in the Garment Industry", "whole"],
  ["TARGET - IOG structures the FOS in terms of trading. Once the FOS is generated, the system provides the Projected Profit report for the merchandiser and the management for a high-level expected margin.", "TARGET Inspection On Go creates the Factory Order Sheet (FOS) for trading orders. Once the FOS is generated, the system produces a Projected Profit report, giving merchandisers and management a clear view of the expected margin."],
  ["TARGET - IOG acts as a user-friendly tool, especially for the Inspection module, where the QA will be able to inspect in the factory even during the crucial period without internet access. TARGET - IOG captures the data locally while offline and uploads the data back.", "With TARGET Inspection On Go, QA teams can inspect in the factory even without internet access. The data is saved on the device while offline and uploaded automatically when the connection is back."],
  ["Access the entire organization structure from anywhere through our cloud server integrated solution.", "Access your whole organization structure from anywhere with our cloud-based solution."],
  ["Explore the unique product-tailored inspections through the Target Inspection On Go module. Effortlessly configure a variety of quality check types to ensure each item is properly checked for defects. Web and Mobile Integrated Solution.", "Set up inspections tailored to each product with TARGET Inspection On Go. Easily configure different quality check types, so every item is properly checked for defects, on web and mobile."],
  ["It enables QA teams to carry out efficient monitoring of inspections by means of web and mobile platforms.", "It lets QA teams monitor inspections efficiently on web and mobile."],

  // TARGET 360 ERP for Brands
  ["TARGET Garments Sampling is sampling and fashion PLM software", "TARGET 360 Brands is sampling and fashion PLM software"],
  ["Sampling Costing", "Sample Costing", "whole"],
  ["Offers a comprehensive overview of fabric, trim requirements, color and size variations, and special instructions. Helps create an accurate cost structure to align with customer expectations and budget.", "Gives a complete view of fabric and trim requirements, color and size variations, and special instructions. Helps you build an accurate cost structure that meets customer expectations and budgets."],
  ["Streamlines order management by entering precise details, including color, size, and quantity", "Streamlines order management by capturing precise details, including color, size and quantity"],
  ["What is TARGET ERP Fashion PLM and its impact on reducing time-to-market and sampling costs?", "What is TARGET 360 Fashion PLM, and how does it reduce time-to-market and sampling costs?"],
  ["What AI-related opportunities does TARGET ERP provide to enhance fashion work?", "What AI tools does TARGET ERP offer fashion teams?"],
  ["What is the time required for implementing TARGET ERP PLM in the apparel manufacturing sector?", "How long does it take to implement TARGET ERP PLM?"],
  ["What is the distinction between TARGET ERP and common PLM systems used in various sectors?", "How is TARGET ERP different from general-purpose PLM systems?"],
  ["Normal PLMs were designed for use across various industries", "General PLM systems were designed for many industries"],
  ["rather than your teams needing to define them as custom fields", "rather than your team having to set them up as custom fields"],
  ["In what ways does TARGET ERP maintain the safety of product specifications, materials and suppliers' data?", "How does TARGET ERP keep product, material and supplier data safe?"],

  // Quick OB
  ["Quick OB – Revolutionizing Operation Bulletin", "Quick OB – Revolutionizing Operation Bulletin Planning", "whole"],
  ["Planning for Garment Manufacturers", "Built for Garment Manufacturers", "whole"],
  ["Time & Study Calculation", "Time Study Calculation", "whole"],
  ["providing insights into production efficiency and potential areas of improvement", "providing insights into production efficiency and areas for improvement"],
  ["Combine multiple data points like hours worked, individual, and line performance into a single entry.", "Combine hours worked, individual performance and line performance in a single entry."],
  ["Track the status of line production in real-time.", "Track the status of line production in real time."],
  ["Streamlining Garment Production - Key Steps", "Streamlining Garment Production – Key Steps"],

  // TARGET 360 HRMS
  ["Involves maintaining a centralized employee database to manage personnel information such as contact details, employment history, and performance reviews, along with providing an employee self-service portal for accessing personal information, submitting leave requests, and updating details.", "Keeps a central employee database with contact details, employment history and performance reviews. Employees use a self-service portal to view their details, request leave and update their information."],
  ["Tracking utilizes an automated system to record employee attendance, hours worked, and overtime, often integrating with biometric devices or mobile apps for accurate time capture.", "Records attendance, hours worked and overtime automatically, with biometric devices or mobile apps for accurate time capture."],
  ["Includes comprehensive functionality to calculate salaries, deductions, and taxes accurately, along with automated payroll runs that cover direct deposit, check printing, and tax filing.", "Calculates salaries, deductions and taxes accurately, with automated payroll runs that cover direct deposit, check printing and tax filing."],
  ["Encompasses the management of employee benefits such as health insurance, retirement plans, and flexible spending accounts, including enrollment management, eligibility tracking, and employee self-service for benefits selection.", "Manages employee benefits such as health insurance, retirement plans and flexible spending accounts, including enrollment, eligibility tracking and employee self-service."],
  ["Involves implementing a performance appraisal system for setting goals, conducting evaluations, and providing feedback, supported by performance dashboards and analytics for tracking employee performance and identifying areas for improvement.", "Provides a performance appraisal system for setting goals, running evaluations and giving feedback. Dashboards and analytics track performance and show areas for improvement."],
  ["identify areas of improvement", "identify areas for improvement"],
  ["Target HRMS", "TARGET 360 HRMS"],

  // Home page
  ["Tailored Ai Solutions", "Tailored AI Solutions", "whole"],
  ["Target 360 is Flexible, customizable solutions designed for every segment of the apparel industry -manufacturing & buying houses.", "TARGET 360 offers flexible, customizable solutions for every segment of the apparel industry, from manufacturers to buying houses."],
  ["Target 360 is Flexible, customizable solutions designed for every segment of the apparel industry - manufacturing & buying houses.", "TARGET 360 offers flexible, customizable solutions for every segment of the apparel industry, from manufacturers to buying houses."],

  // Round 2: About, AI Solution, Careers, Partner, Solutions, Industries, Customer stories, Locations
  ["Empowering Fashion Business with modern solution.", "Empowering Fashion Businesses with Innovative Solutions", "whole"],
  ["runs garment businesses management", "runs garment businesses", "whole"],
  ["TARGET 360 is an AI platform that covers design through delivery in one system", "TARGET 360 is an AI platform that covers everything from design to delivery in one system"],
  [/information,\s+including garment measurements/g, "information, including garment measurements"],
  ["Improved Profitability.", "Improved Profitability", "whole"],
  ["Better forecasts, so fewer market chances are missed.", "Better forecasts, so you miss fewer market opportunities."],
  ["Future ready", "Future-ready", "whole"],
  ["What is cut-to-pack ratio?", "What is the cut-to-pack ratio?"],
  ["Bhagayam Exports is a Chennai garment exporter producing for international markets, founded in 1980.", "Founded in 1980, Bhagayam Exports is a Chennai garment exporter producing for international markets."],
  // Product and company names
  [/\bTarget (BMS|ERP|Apparel ERP)\b/g, "TARGET $1"],
  [/\bAsk Technology\b/g, "ASK Technology"],
  [/\bTirupur\b/g, "Tiruppur"],
  // Round 3: decisions on the open questions
  ["TARGET Inspection On Go creates the Factory Order Sheet (FOS) for trading orders. Once the FOS is generated, the system produces a Projected Profit report, giving merchandisers and management a clear view of the expected margin.", "Create the factory order from the buyer order and link every inspection to it. QA results stay traced from buyer order to factory order, with live inspection status."],
  [/\bFrendi Fashions\b/g, "Frendi Fashion"],
  [/\bTarget (360|Inspection On Go)/g, "TARGET $1"],
  [/(\S) {2,}(?=\S)/g, "$1 "],
  // Round 4: Insights, Glossary, Careers, Legal (clear errors and the agreed name and spelling rules)
  [/\b(?:AskTek|Asktek) (?:Technology|Solutions)\b/g, "ASK Technology"],
  [/\b(?:AskTek|Asktek)\.net\b/g, "asktek.net"],
  [/\b(?:AskTek|Asktek)\b/g, "ASKTEK"],
  [/\bTARGET - (BMS|IOG|Inspection On Go)\b/g, "TARGET $1"],
  [/(\w)\.\.(?=\s|$)/g, "$1."],
  [/\b([Aa]) (operation|operational)\b/g, "$1n $2"],
  [/\b([Mm])etre(s?)\b/g, "$1eter$2"],
  // American spelling
  [/\b([Cc])olour/g, "$1olor"],
  [/\b([Cc])entre(s?)\b/g, "$1enter$2"],
  [/\b([Ll])abour\b/g, "$1abor"],
  [/\bprogramme\b/g, "program"],
  [/\b(synchroni|digitali|centrali|unauthori|recogni|organi|optimi|minimi|maximi|customi|standardi|utili|prioriti|categori|summari|visuali|speciali|reali|catal|decentrali)s(e|es|ed|ing|ation|ations|able)\b/g, "$1z$2"],
  // Round 5: Insights titles, two article openings and the job post (approved 10 December 2026)
  ["7 Signs Your Garment Factory Has Outgrown Excel: garment ERP software for export house.", "7 Signs Your Garment Factory Has Outgrown Excel: Garment ERP Software for Export Houses", "whole"],
  ["How Cloud-Based PPC Tool Shapes the Future of Smart Factories?", "How Cloud-Based PPC Tools Shape the Future of Smart Factories", "whole"],
  ["Stop Losing Control in Garment Inspections: How Digital Tools Are Transforming Buying Houses.", "Stop Losing Control in Garment Inspections: How Digital Tools Are Transforming Buying Houses", "whole"],
  ["The Skill Matrix: Stop Guessing. Start Growing", "The Skill Matrix: Stop Guessing, Start Growing", "whole"],
  ["India–US Trade Deal: A Turning Point for Textile & Apparel Exporter", "India–US Trade Deal: A Turning Point for Textile & Apparel Exporters", "whole"],
  ["India–EU FTA: A Defining Opportunity for Textiles & Apparel!", "India–EU FTA: A Defining Opportunity for Textiles & Apparel", "whole"],
  ["Production Planning Made Simple & Smart with Quick OB!", "Production Planning Made Simple & Smart with Quick OB", "whole"],
  ["Revolutionizing Apparel Manufacturing: Innovation, Smart Technology, and the Future of Integrated", "Revolutionizing Apparel Manufacturing: Innovation, Smart Technology, and the Future of Integrated Solutions", "whole"],
  ["How AI is Transforming Fabric Waste from a Cost Center into a Source of Efficiency", "How AI Is Transforming Fabric Waste from a Cost Center into a Source of Efficiency", "whole"],
  ["Our \"ERP is customizable for all Apparel manufacturers to buying Houses\": Mohammed Salahuddin.", "\"Our ERP Is Customizable for Everyone, from Apparel Manufacturers to Buying Houses\": Mohammed Salahuddin", "whole"],
  ["Why Garment ERP Is Critical and how ASKTEK Delivers it!", "Why Garment ERP Is Critical and How ASKTEK Delivers It", "whole"],
  ["Stronger Together: Driving Apparel Growth Through Smart Partnerships.", "Stronger Together: Driving Apparel Growth Through Smart Partnerships", "whole"],
  ["Your Static Reports Are Failing You: How a Live Operational Bulletin Tamed Mass Customization Chaos.", "Your Static Reports Are Failing You: How a Live Operation Bulletin Tamed Mass-Customization Chaos", "whole"],
  ["How TARGET ERP by ASK Technology Solves 5 Key Challenges in the Apparel Industry!", "How TARGET ERP by ASK Technology Solves 5 Key Challenges in the Apparel Industry", "whole"],
  ["Why Excel is Killing Your Factory Efficiency: The Apparel Industry's Wake-Up Call", "Why Excel Is Killing Your Factory Efficiency: The Apparel Industry's Wake-Up Call", "whole"],
  ["Why Excel is Killing Your Factory Efficiency: The Apparel Industry’s Wake-Up Call", "Why Excel Is Killing Your Factory Efficiency: The Apparel Industry’s Wake-Up Call", "whole"],
  ["Harnessing AI in the Fashion Supply Chain: Transforming Apparel Manufacturing and Brand Operations.", "Harnessing AI in the Fashion Supply Chain: Transforming Apparel Manufacturing and Brand Operations", "whole"],
  ["Why Manufacturing Companies Need an ERP Solution for Effective Management?", "Why Manufacturing Companies Need an ERP Solution for Effective Management", "whole"],
  ["How an ERP Can Help You Organize Your Business Efficiently.", "How an ERP Can Help You Organize Your Business Efficiently", "whole"],
  ["Best Buying House ERP: A Smart Solution for your Seamless Operations", "Best Buying House ERP: A Smart Solution for Your Seamless Operations", "whole"],
  ["Revolutionize Garment Manufacturing with Cloud-Based ERP – Boost Efficiency & Profits!", "Revolutionize Garment Manufacturing with Cloud-Based ERP – Boost Efficiency & Profits", "whole"],
  ["Revolutionize Quality Control: How Inspection On Go (TIOG) is Transforming Garment Manufacturing", "Revolutionize Quality Control: How Inspection On Go (TIOG) Is Transforming Garment Manufacturing", "whole"],
  ["Front-End developer intern", "Front-End Developer Intern", "whole"],
  ["Software Developer", "Software Development", "whole"],
  ["01 -02 years", "1–2 years", "whole"],
  ["Excel helped garment factories for many years. In 2026 with buyers asking for faster responses and more strict rules the problems start to show in clear and expensive ways.", "Excel has helped garment factories for many years. In 2026, with buyers asking for faster responses and stricter rules, its problems show in clear and expensive ways."],
  ["India’s apparel retail industry is now in a stage.", "India’s apparel retail industry is entering a new stage."],
  // Proper names keep their own spelling.
  [/\bChennai Trade Center\b/g, "Chennai Trade Centre"],
];

/** Applies every correction to one text; `hit` is told which ones matched. */
export function fixText(text: string, hit?: (i: number) => void): string {
  let out = text;
  GRAMMAR_FIXES.forEach(([from, to, mode], i) => {
    if (from instanceof RegExp) {
      const next = out.replace(from, to);
      if (next !== out) { out = next; hit?.(i); }
    } else if (mode === "whole") {
      if (out.trim() === from) { out = to; hit?.(i); }
    } else if (out.includes(from)) {
      out = out.split(from).join(to);
      hit?.(i);
    }
  });
  return out;
}
