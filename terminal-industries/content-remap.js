// Neutral Atom content remap layer.
// Keeps the original Terminal Industries design and CSS unchanged.
// Transforms human-visible text, media URLs and the Nuxt payload for the home page.

const P = '/static/neutralatom/our-projects/';
const ABOUT_IMG = '/static/neutralatom/about/aboutus1.jpg';
const CLIENTS = {
  welspun: '/static/neutralatom/clients/welspun.jpg',
  jindal: '/static/neutralatom/clients/jindal.png',
  c1: '/static/neutralatom/clients/1.jpg',
  c2: '/static/neutralatom/clients/2.jpg',
  c4: '/static/neutralatom/clients/4.jpg',
};
const PROJECTS = {
  swb: P + 'SWB1.jpg',
  smg: P + 'SMG1.jpg',
  slac: P + 'SLAC2.jpg',
  ym: P + 'YM2.jpg',
  lmd: P + 'LMD1.jpg',
  om: P + 'order-management1.jpg',
  about: ABOUT_IMG,
};

const MEDIA_MAP = {
  // Client / partner logos (local and Storyblok)
  'dsv-b-w.svg': CLIENTS.welspun,
  'lineage.svg': CLIENTS.jindal,
  'goodyear2.svg': CLIENTS.c1,
  'mile-hi.png': CLIENTS.c2,
  'honda-logo-2000.png': CLIENTS.c4,
  'nfi.svg': CLIENTS.welspun,
  'ryder-green.svg': CLIENTS.jindal,
  'ryder.svg': CLIENTS.jindal,
  'hp.svg': CLIENTS.c1,
  'tjx-b-w.svg': CLIENTS.c2,
  'prologis.svg': CLIENTS.c4,
  'vince-logo-vector.png': CLIENTS.welspun,
  'untitled-design-2.svg': CLIENTS.jindal,
  'rac-b-w-website.svg': CLIENTS.c1,
  'marc-jacobs2.svg': CLIENTS.c2,
  'kirkland-b-w.svg': CLIENTS.c4,
  'foxconn-b-w.svg': CLIENTS.welspun,
  'pods-b-w-1.svg': CLIENTS.jindal,
  'nine-west-b-w-200-x-100-px-1.svg': CLIENTS.c1,
  'kasper-logo.png': CLIENTS.c2,
  'logo-stripe.png': CLIENTS.c4,
  'db-schenker-2.svg': CLIENTS.welspun,
  '8vc.svg': CLIENTS.jindal,
  'gartner.svg': '/static/neutralatom/iso-9001.svg',
  // Feature / resource / quote images
  'gate-entry.jpg': PROJECTS.smg,
  'yard.png': PROJECTS.ym,
  'dock-doors.png': PROJECTS.slac,
  'r.webp': PROJECTS.lmd,
  'quote-image.jpg': '/static/neutralatom/review-bg.jpg',
  'events.png': PROJECTS.om,
  'resources.png': PROJECTS.smg,
  'security-pr-social-post-1.jpg': PROJECTS.smg,
  'terminal-industries-com_-1.webp': PROJECTS.swb,
  'social-image.webp': PROJECTS.swb,
  'j.jpg': PROJECTS.ym,
  'ltsc.png': PROJECTS.about,
  'peer.png': CLIENTS.c1,
  'screenshot-2026-07-22-at-2-44-29-pm.png': PROJECTS.swb,
  'screenshot-2026-08-03-at-4-14-00-pm.png': PROJECTS.slac,
};

const HOME_MAP = {
  // Meta / title / closing
  'Terminal Yard Operating System | The New Industry Standard in Yard Operations':
    'Neutral Atom | Industrial Automation Solutions | Smart Weighbridge & Smart Loading',
  'Max throughput. Easy-to-use. Rapid ROI. Terminal Yard Operating System is the only AI-native, fully-integrated platform for the yard of the future. ':
    'Neutral Atom is an R&D company specialising in industrial automation, smart weighbridge, smart loading, packing plant automation, yard management, smart gate and in-plant logistics solutions.',
  'Copyright Terminal Industries © 2025 All Rights Reserved': '',
  'Copyright Terminal Industries © 2025 All Rights Reserved ': '',
  'Terminal Yard Operating System': 'Neutral Atom Industrial Automation',

  // Header and repeated calls to action
  'EXPLORE PRODUCT': 'EXPLORE SOLUTIONS',
  'REQUEST DEMO': 'REQUEST A QUOTE',
  'Get a quote': 'Request a quote',
  'Schedule a demo': 'Request a quote',
  'Learn more about the product': 'Learn more about our solutions',
  'The yard of the future starts today.': 'Innovations in Logistics and Automation Technologies',
  'Ready for your yard of the future? ': 'Ready to automate your plant?',
  'Ready for your yard of the future?': 'Ready to automate your plant?',
  'Follow us today.': 'Call +91 75060 18133 or email info@neutralatom.com',
  'Take charge of your yard': 'Request a Free Quote',
  'TAKE CHARGE OF YOUR YARD': 'REQUEST A FREE QUOTE',
  'Contact Request Type': 'How can we help?',
  'How can we help?': 'How can we help?',

  // Top navigation
  'About': 'About Us',
  'System': 'Solutions',
  'Markets': 'Products',
  'Featured': 'Explore',
  'Resources': 'Resources',
  'What is Terminal YOS': 'In-Plant Logistics Automation',
  'What is YOS™': 'In-Plant Logistics Automation',
  'Terminal at the Gate': 'Smart Gate In/Gate Out',
  'Terminal in the Yard': 'Yard Management',
  'Terminal In the Yard': 'Yard Management',
  'Terminal at the Dock': 'Smart Loading',
  'Terminal AI Computer Vision': 'Bulker Automation',
  'Terminal Computer Vision': 'Smart Weighbridge',
  'Yard Security': 'Order Management Solution',
  'The Yard Operating System™': 'Industrial Automation Solutions',
  'Terminal’s comprehensive AI-native system, including its own SmartYard YMS, automates and optimizes every aspect of your yard operations into a single source of truth. Modular, configurable, integrated.':
    'Neutral Atom industrial automation connects gate, weighbridge, yard, loading and dispatch into one seamless system for complete plant visibility.',
  'Turn a manual, fragmented logistics yard into an AI-driven system that automates operations, tracks assets, detects damage, and enhances security.':
    'Automate bulk weighbridge operations with ANPR/RFID validation, auto weight capture, voice announcements, tolerance handling and error alerts.',
  'The yard is the most exposed surface of the supply chain. Terminal YOS™ mitigates security risks by binding security,  cargo fraud prevention, and custody with core yard management, delivering the industry\'s only closed-loop system of record for yard operations.':
    'Fetch orders from SAP, split them intelligently and assign them to vendors and transporters with real-time visibility and accurate dispatch.',
  'Top 10 Yard Problems': 'Core Capabilities',
  'We know the yard. Explore the Top 10 challenges in yard logistics today and how Terminal provides specific, effective solutions for each one.':
    'Explore Neutral Atom core capabilities across weighbridge, packing plant automation, bulk handling, yard management, gate automation and order management.',
  'Get More Out of Your WMS and TMS': 'End-to-End Plant Logistics',
  'Get More out of TMS/WMS': 'Order Management Solution',
  'Terminal was designed to be a new industry standard in the yard to help unleash the performance and unlock the value and of your existing WMS and TMS systems.':
    'Connect gate, weighbridge, yard, loading and order management into one automated loop that improves turnaround time and plant visibility.',

  // Core capabilities (drop-down links)
  'Real-Time Visibility': 'Real-Time Plant Visibility',
  'Inefficient Operations': 'Paperless Operations',
  'High Operational Costs': 'Lower Operating Costs',
  'Poor Customer Experience': 'Faster Truck Turnaround',
  'Security, Safety, and Fraud': 'Accurate Weighment',
  'Supply Chain Resilience': 'End-to-End Traceability',
  'Slow Technology Adoption': 'Modular, Scalable Platform',
  'Meeting Sustainability Targets': 'Less Paper, Less Waste',
  'Labor Shortages and Workforce Issues': 'Reduced Manual Labour',
  'Lack of Integration and Data': 'SAP & ERP Integration',

  // Solutions / Products drop-down columns
  'Enterprise Operations': 'Core Solutions',
  'From medium-sized operations with a handful of yards, to large-enterprises with hundreds of yards under management, Terminal is easily configurable to your unique needs.':
    'From a single plant to multi-site operations, Neutral Atom solutions are configurable to your exact process and scale.',
  'By Size': 'Hardware Range',
  'By Size ': 'Hardware Range',
  'By Need': 'Why Neutral Atom',
  'By Need ': 'Why Neutral Atom',
  'Powered by AI-Native computer vision, the Terminal Yard Operating System extends beyond traditional yard management. ':
    'Neutral Atom builds hardware, firmware and software in-house for reliable, customised industrial automation.',
  'By Role': 'Industries We Serve',
  'By Role ': 'Industries We Serve',
  'From gate to boardroom, Terminal addresses the need of the many different constituents interested in improving yard operations. ':
    'Neutral Atom serves cement, steel, mining, packing, power and manufacturing plants of all sizes.',
  'By Industry': 'Plant Types',
  'Terminal\'s intelligent solutions are engineered to meet the unique and complex operational needs of leading companies across a wide range of industries.':
    'Our intelligent solutions are engineered to meet the unique and complex operational needs of plants across a wide range of industries.',
  'By Facility': 'By Facility Type',
  'Terminal provides a comprehensive operating system that optimizes efficiency and increases visibility for diverse facility types at scale.':
    'Neutral Atom provides automation that optimises efficiency and increases visibility for diverse plant types at scale.',

  // Solution links
  'Gate Management': 'Smart Gate In/Gate Out',
  'Carrier Risk Assessment and Driver ID': 'Smart Weighbridge',
  'Carrier Risk Assessment & Driver ID': 'Smart Weighbridge',
  'Dispatch and Spotter Orchestration': 'In-Plant Logistics Automation',
  'Dispatch & Spotter Orchestration': 'In-Plant Logistics Automation',
  'Yard Visibility': 'Yard Management',
  'Load Verification': 'Smart Loading',
  'Carrier Appointments': 'Order Management Solution',
  'End to End Yard Security': 'Bulker Automation',

  // Product names (role links)
  'Terminal for Executive Leadership': 'Smart Proprietary Controller',
  'Executive Leadership': 'Smart Proprietary Controller',
  'Terminal for Financial Decision Makers': 'Modbus Gate',
  'Financial Decision Makers': 'Modbus Gate',
  'Terminal for Digital Transformation & Innovation Teams': 'LED Controllers',
  'Digital Transformation & Innovation': 'LED Controllers',
  'Terminal for IT & Technology Professionals': 'RFID Reader',
  'IT & Technology Professionals': 'RFID Reader',
  'Terminal for Operations Management': 'Smart Ultrasonic Sensors',
  'Operations Management': 'Smart Ultrasonic Sensors',
  'Terminal for Logistics Specialists': 'Smart Announcements Controller',
  'Logistics Specialists': 'Smart Announcements Controller',
  'Terminal for Frontline Users': 'Handheld RFID Reader',
  'Frontline Users': 'Handheld RFID Reader',

  // Industries served
  'Terminal for 3PLs': 'For Cement Plants',
  'Third Party Logistics': 'Cement Plants',
  'Terminal for Retail & Grocery': 'For Steel & Metals',
  'Retail & Grocery': 'Steel & Metals',
  'Terminal for Consumer Packaged Goods (CPG)': 'For Mining & Minerals',
  'Consumer Packaged Goods': 'Mining & Minerals',
  'Terminal for Refrigerated Warehousing': 'For Packing Plants',
  'Refrigerated Warehousing': 'Packing Plants',
  'Terminal for Contract Carriers': 'For Bulk Terminals',
  'Contract Carriers': 'Bulk Terminals',
  'Terminal for Warehouse Yards': 'For Fly-Ash Handling',
  'Warehouse Yards': 'Fly-Ash Handling',
  'Terminal for Manufacturing Facilities': 'For Manufacturing Facilities',
  'Manufacturing Facilities': 'Manufacturing Facilities',
  'Terminal for Drop Lots': 'For Logistics Parks',
  'Drop Lots': 'Logistics Parks',
  'Terminal for Maintenance & Fueling Depots': 'For Power & Energy Plants',
  'Maintenance & Fueling Depots': 'Power & Energy Plants',

  // Explore drop-down cards
  'Events': 'About Neutral Atom',
  'Terminal on the Road': 'Leading Industrial Automation',
  '2026 Events': 'Since 2015',
  'Meet with Terminal on the Road': 'Leading Industrial Automation since 2015',
  'Meet with Terminal executives and GTM teams on the road at the industry\'s most compelling events. ':
    'Neutral Atom is an R&D company specialising in electronic product development, hardware and firmware development, industrial automation and in-plant logistics.',
  'Yard Security Grader': 'Factomate Series',
  'Grade your yard security now.': 'Controllers, Readers & Sensors',
  'Fill our an interactive questionnaire to grade your yard security capabilities across 5 distinct layers. Download a detailed report. ':
    'Explore our proprietary controllers, Modbus gate, LED controllers, RFID readers, smart ultrasonic sensors and announcement controllers.',
  'Yard Efficiency Calculator': 'Our Clients',
  'Go to Calculator': 'View Products',
  'See exactly how much you could save. Get real, customized results in seconds based on your current yard operations.':
    'Explore our proprietary hardware range built and tested in-house for reliable plant automation.',
  'Lights Out Yard: Episode 5 ': 'Our Clients & Partners',
  'Lights-Out Yard Webinar': 'Trusted Across Industries',
  'Register Today': 'View Clients',
  'Tune in monthly for real conversations on supply chain challenges, new technology, and the role of AI in modern yard operations.':
    'Leading plants and industries rely on Neutral Atom automation solutions to improve efficiency and visibility.',

  // Resources drop-down cards
  'All Resources': 'Our Solutions',
  'Access our full collection of news, press, podcasts, videos, case studies, blogs,  webinars, and more.':
    'Explore Smart Weighbridge, Smart Loading, Bulker Automation, Yard Management, Smart Gate and Order Management solutions.',
  'Press Releases': 'Factomate Series',
  'Explore our latest press releases covering product launches, company updates, and key developments.':
    'Smart proprietary controllers, Modbus gate, LED controllers, RFID readers, ultrasonic sensors and announcements controllers.',
  'Podcasts & Articles': 'About Us',
  'Explore thought-provoking discussions featuring our team and top voices across the industry.':
    'Learn about Neutral Atom vision, values, mission and the team driving industrial automation since 2015.',
  'Videos': 'Testimonials',
  'Watch videos of our computer vision, AI technology, and yard operations at work in real environments.':
    'Read what plant teams say about working with Neutral Atom.',
  'Watch Now': 'Read More',
  'Blogs': 'Clients',
  'Read insights, analysis, and opinions from leaders driving the future of supply chain and yard operations.':
    'See the plants and companies that trust Neutral Atom across India.',
  'Case Studies ': 'Contact Us',
  'Case Studies': 'Contact Us',
  'Read case studies from leading supply chain teams and the results they’ve achieved with our platform.':
    'Call +91 75060 18133 or email info@neutralatom.com for a free, no-obligation quote.',
  'Check them out!': 'Contact Us',
  'Webinars': 'ISO 9001:2016',
  '2026 State of the Yard Survey': 'Request a Free Quote',
  'Get real, customized results in seconds based on your current yard operations. ':
    'Tell us about your plant and our team will prepare a customised automation proposal.',

  // Hero carousel
  'We have reinvented the future of logistics through the yard.': 'Innovations in Logistics and Automation Technologies',
  'AI-native technology that turns the space between your gate and your dock... ':
    'Discover the future of logistics and automation with industry leaders.',
  'into one connected, automated system. ':
    'Maximising efficiency and profits through optimal supply chain and process management.',

  // Logo wall
  'Powering the yards behind the  brands you know': 'Trusted by plants and industries across India',

  // Solution cards
  'Fix one yard problem today. Expand on your timetable.': 'Start with one solution. Automate the whole plant.',
  '01 FAST START': '01 SMART WEIGHBRIDGE',
  'Fix One Problem in the Yard': 'Smart Weighbridge',
  'Gate, security, dock — start with the single problem slowing your yard down today. Go live in days with no disruption and at low cost. ':
    'Automate weighments with ANPR and RFID validation, voice guidance, tolerance handling and error alerts.',
  'FIX NOW': 'EXPLORE',
  '02 Single Site & Growing': '02 PACKING PLANT AUTOMATION',
  'I Have a Few Yards to Optimize': 'Smart Loading',
  'Begin with one site, prove the value, and roll out to the rest on your own timeline. No big platform commitment to get started.':
    'Automate bag counting, MRP printing, diverter control and real-time burst bag addition for accurate dispatch.',
  'ONE SYSTEM FOR ALL': 'EXPLORE ALL SOLUTIONS',
  '03 ENTERPRISE NETWORK': '03 IN-PLANT LOGISTICS',
  'I Run a Network of Yards': 'End-to-End In-Plant Logistics',
  'One control tower across every site, with the analytics and orchestration to manage your whole operation from a single view.':
    'Connect gate entry, yard management, weighbridge, loading and invoicing into one automated system with real-time visibility.',

  // ROI calculator
  'What\'s your yard costing you?': 'What is manual handling costing your plant?',
  'Tell us about your yard:': 'Tell us about your plant:',
  'Calculator': 'ROI Calculator',
  'Spotters per shift': 'Loading bays per shift',
  'How significant are your annual detention and demurrage costs?': 'How much time is lost to manual paperwork and truck waiting?',
  'Enter your work email below if you would like to run a custom ROI analysis with one of our team of yard experts.':
    'Enter your work email and our automation experts will prepare a custom savings estimate for your plant.',
  'With Terminal your yard saves': 'With Neutral Atom your plant saves',
  'Labor Savings': 'Manual Labour Savings',
  'Labor Savings ': 'Manual Labour Savings ',
  ' Labor Savings ': ' Manual Labour Savings ',
  '(Gate, Traffic, Dispatch, Yard Check)': '(Gate, Weighbridge, Yard, Loading)',
  'Spotter Savings': 'Vehicle & Equipment Savings',
  'Spotter Savings ': 'Vehicle & Equipment Savings ',
  ' Spotter Savings ': ' Vehicle & Equipment Savings ',
  '(Drivers and Unit Leases)': '',
  'With Terminal': 'With Neutral Atom',
  'With Terminal ': 'With Neutral Atom ',
  'your yard saves': 'your plant saves',
  'Detention & Demurrage Savings:': 'Waiting & Paperwork Savings:',
  'Thank you for submitting your data! A Terminal Yard Expert will be in touch within 1-business day to set up a cost savings consultation with you.':
    'Thank you for submitting your data! A Neutral Atom expert will be in touch within 1 business day to set up a savings consultation for your plant.',

  // Why Neutral Atom (features steps)
  'Introducing the Terminal Yard Operating System': 'Introducing Neutral Atom Industrial Automation',
  'The Terminal Yard Operating System™ (YOS™) uses computer vision and autonomous decision intelligence to turn chaotic, manually run yards into self-aware logistics environments. Its key benefits include:':
    'Neutral Atom is an R&D company specialising in electronic product development, hardware and firmware development, industrial automation and in-plant logistics. Its key strengths include:',
  'Why Terminal': 'Why Neutral Atom',
  'Orchestrate Yard Execution': 'Advanced Engineering',
  'Computer vision automates check-in, location, and validation gate to dock — up to 50% more throughput and 85% faster gate processing.':
    'Our advanced engineering lets us handle complex projects, from custom hardware and firmware to industrial automation, web apps and SaaS solutions.',
  'OTIF penalties fade away.': 'Certified engineers at every step.',
  'Build System You Need': 'Delivery on Time',
  'Start with the applications your need most and then expand as your needs grow or as your operations become more complex. Live in 5 days, low IT lift, no third-party devices to support. ':
    'We streamlined our processes to deliver your project on time without compromising on quality, keeping you informed at every step.',
  'Every asset is fully visible and predictable throughout its full journey.': 'One team, one solution, for every plant.',
  'Eliminates Unnecessary Labor': 'Certified Engineers',
  'Automated workflows eliminate the need for labor at the gate, dispatch, yard checks, and makes the dock more efficient.':
    'Our certified engineers work closely with you to understand your requirements and build customised solutions.',
  'Information silos across the supply chain vanish.': 'Transparent communication at every step.',
  'Fast Payback': 'Affordable Prices',
  'All-inclusive, priced as a service. Measurable payback in months, without a capital project.':
    'Our pricing is fair and competitive, giving you the best value for your investment.',

  // Platform / solutions carousel
  'Platform': 'Our Solutions',
  'One Modular Platform': 'Our Solutions',
  ' Infinite Possibilities': ' For Your Plant',
  'Build your Yard Operating System one application at a time. From gate to dock,  start with the application you need most and then expands as your needs grow. Terminal is designed to automate workflows, optimize worker productivity, and deliver maximum visibility of every asset and movement in the yard.':
    'Neutral Atom builds hardware, firmware and software under one roof. Start with one solution and expand as your plant grows, with complete visibility of every vehicle, material and movement.',
  'AT THE GATE': 'SMART GATE IN/GATE OUT',
  'Automate and Expedite Gate Operations': 'Smart Gate Automation',
  'Our system automates and streamlines the entire check-in and check-out process. The AI Computer Vision system accelerates gate flow, improves data accuracy,  reduces manual labor, and by integrating with your TMS, manages arrivals and enables digital compliance forms, replacing paper-based inspections.':
    'Neutral Atom Smart Gate automation uses RFID and Trip IDs to automate gate in and gate out. It makes operations paperless, verifies drivers and vehicles automatically and reduces waiting time.',
  'IN THE YARD': 'YARD MANAGEMENT',
  'Real-Time Visibility and Workflow Automation': 'Yard Management Solutions',
  'Our solution provides real-time visibility of all assets and goods from arrival to departure. It automates critical workflows, manages spotter vehicles, and helps plan shipments and appointments.':
    'RFID-based IoT yard management automates vehicle sequencing, vehicle announcements and LED display boards for smooth, efficient yard operations.',
  'AT THE DOCK': 'SMART LOADING',
  'Optimize Loading and Improve Dock Efficiency': 'Packing Plant Automation',
  'YOS': 'Neutral Atom',
  '  streamlines loading and monitoring by integrating with your Warehouse Management System (WMS) to synchronize dock schedules with real-time yard activity. It offers a clear view of all incoming and outgoing shipments, helps manage dock door availability, and allows for pre-planning to reduce wait times.':
    'Smart Loading automates MRP printing on cement bags, bag counting, diverter control and real-time burst bag addition for accurate dispatch.',
  'ACROSS OPERATIONS': 'IN-PLANT LOGISTICS AUTOMATION',
  'A Unified, Connected Data-Driven System': 'In-Plant Logistics Automation',
  'From gate to dock and beyond, our system offers a cohesive platform that optimizes workflows and provides maximum visibility across all your yards. It delivers real-time insights and analytics through custom dashboards and alerts, helping you make data-driven decisions.':
    'Our system automates yard management, vehicle sequencing, gate entry, weighment, loading and invoicing to reduce turnaround time and improve plant visibility.',
  'More': 'Explore',

  // Clients and testimonial
  'Built by the Industry': 'Our Clients & Partners',
  'Built by logistics leaders who want a new industry standard in the yard': 'Trusted by leading plants and industries across India',
  'Karen Jones': 'Ashutosh',
  'Head of New Product': 'Plant Operations',
  '“We have not seen this kind of accuracy with computer-vision technology… this is a significant milestone in the race to modernize the yard.”':
    '“The Smart Loading application has completely transformed the way we handle logistics at our cement plant in Hamirpur. With precise measurements and automated processes, we have experienced remarkable savings in time and resources.”',
  'Ryder System, Inc.': 'Hamirpur Cement Plant',

  // Contact form
  'Contact Us Interior Pages': 'Contact Neutral Atom',
  'Fill out the form, and we’ll be happy to discuss how Terminal can help you with your yard of the future:':
    'Fill out the form, and our team will be happy to discuss how Neutral Atom can help automate your plant:',
  '30-minute demo': 'Free consultation',
  'Needs discovery call': 'Plant site visit',
  'Yard ROI assessment': 'Customised automation proposal',
  'Trusted by those in the know.': 'Trusted by plants across India.',
  'John Doe': 'Your full name',
  'Project manager': 'Plant Head',
  '(323) 555-0147': '+91 75060 18133',
  'Company name': 'Company name',
  'Acme': 'Your company',
  '00NHn00000ZTeTu': 'Form',
  'How Can We Help?': 'How can we help?',
  'Schedule a 30-minute meeting with a yard expert': 'Request a free consultation',
  'Schedule a YOS(TM) Demo': 'Request a product demo',
  'Schedule a YOS™ Demo': 'Request a product demo',
  'Arrange ROI consultation': 'Request a free quote',
  'Set Up a 2-Day Proof of Value on site': 'Book a plant visit',
  'Something else': 'Something else',
  'Select options': 'Select an option',
  'Contact us and we will be in touch ': 'Contact us and we will be in touch',
  'same day, your way': 'at your convenience',
  'Thank you for getting in touch! We\'ll come back to you soon.': 'Thank you for getting in touch! Our team will reply soon.',
  'Something went wrong. Please try again.': 'Something went wrong. Please try again.',

  // Footer
  'Homepage': 'Home',
  'Home': 'Home',
  'Yard Operating System': 'In-Plant Logistics Automation',
  'Yard Efficiency Calculator': 'Smart Loading',
  'Contact': 'Contact Us',
  'Technical Index': 'Sitemap',
  '2025 Market Guide': 'ISO 9001:2016',
  'Featured Vendor': 'Global Certificate',
  'Gartner': 'ISO 9001:2016 Certified',
  'TECHNOLOGY': 'SOLUTIONS',
  'Technology': 'Solutions',
  'COMPANY': 'COMPANY',
  'REACH US': 'CONTACT US',

  // FAQs
  'Here are the most common questions teams have before getting started with Terminal.':
    'Here are the most common questions plants ask before getting started with Neutral Atom.',
  'What does Terminal actually do?': 'What does Neutral Atom do?',
  'Terminal is an AI-native Yard Operating System':
    'Neutral Atom is an R&D company specialising in electronic product development, hardware and firmware development, industrial automation and in-plant logistics',
  'TM': '',
  ' (YOS': ' solutions',
  ') that uses computer vision to automate yard execution from gate to dock. It replaces manual logs with a system that proactively decides and executes the next best move in real-time.':
    ' that automate operations from gate entry to dispatch.',
  'How is this different from a traditional Yard Management System (YMS)?': 'Can we start with just one solution?',
  'Traditional YMS are "digital clipboards" that record what already happened; Terminal is an ':
    'Yes. You can start with one solution such as the weighbridge, gate or loading, and add more applications later on the same platform. Neutral Atom is an ',
  'operating': 'automation',
  ' system that sees what is happening now and orchestrates what needs to happen next in the yard. ':
    ' platform that connects every step from gate entry to dispatch.',
  'What is "Agentic AI" in the context of the yard?': 'Do we need to replace our existing systems?',
  'It acts as a 24/7 autonomous supervisor that handles exceptions and reprioritizes tasks based on real-time conditions, ensuring the most critical moves happen first (e.g. how to prepare and reallocate resources for a late appointment)':
    'No. Our solutions work alongside your existing systems and processes. We connect where you need it, so your team keeps what already works.',
  'How accurate is the data captured by your system?': 'Which industries do you serve?',
  'Our proprietary computer vision stack delivers 50% or more improvement in data accuracy vs. manual operations, virtually eliminating the human error and "lost assets" common with manual entry.':
    'We serve cement, steel, metal and mining plants, packing plants, bulk terminals, fly-ash handling, power and manufacturing facilities.',
  'Can we manage multiple sites from a single login?': 'Do you provide support after installation?',
  'Yes; Terminal provides a "Global Control Tower" view, allowing you to compare KPIs, dwell times, and performance across all facilities in your network in one place.':
    'Yes. Our engineers train your team, support the system after handover and stay reachable Monday to Saturday, 9am to 6pm.',
  'Core Technology': 'Core Solutions',
  'How is Terminal priced?': 'How is Neutral Atom priced?',
  'Terminal is priced as a competitive annual, all-inclusive as-a-service model for all hardware, support, and services. Deployments can vary and are charged as a separate up-front fee.':
    'Our pricing is fair and competitive, with no hidden costs. Every quote is customised to your plant scope and requirements.',
  'What kind of ROI can I expect?': 'What kind of ROI can I expect?',
  'Most customers see a 4x+ ROI within the first year and achieve a full payback in less than 5 months through labor savings and faster throughput.':
    'Plants see faster turnaround, lower manual effort and fewer errors. We share a clear savings estimate before work starts.',
  'How does Terminal reduce carrier and facility costs?': 'How does Neutral Atom reduce plant costs?',
  'We reduce labor costs by automating routine yard tasks, reduce driver detention fees by improving gate processing times, faster responsiveness at the dock, and maximum visibility to all asset inventory in the yard. ':
    'We automate gate, weighbridge, yard and loading tasks to reduce manual work, waiting time and errors across your plant.',
  'Can Terminal help with regulatory compliance?': 'Do you handle custom hardware requirements?',
  'Yes; our Indirect Source Rule (ISR) feature automates compliance by generating audit-ready data for regulations like Rule 2305.':
    'Yes. We design custom boards, controllers, sensors and firmware in-house to fit your exact process.',
  'Who is Terminal best suited for?': 'Who is Neutral Atom best suited for?',
  'Highly modular, Terminal is built for both mid-market and enterprise 3PLs, retailers, and manufacturers managing complex, medium- to high-volume multi-yard networks that want to scale without adding headcount.':
    'Neutral Atom is built for cement, steel, mining, packing, power and manufacturing plants of all sizes, from a single plant to multi-site operations.',
  'Is Terminal a stable long-term partner? ': 'Is Neutral Atom a stable long-term partner?',
  'Founded in 2023 and backed by 8VC and four of the top 10 U.S. logistics firms (including Prologis and Ryder), Terminal offers deep financial and strategic stability.':
    'Neutral Atom has been building industrial automation since 2015, with certified engineers and in-house R&D, hardware and software teams.',
  'How fast can we go live?': 'How fast can we go live?',
  'Gate automation can be live in as little as 5 days, with full yard orchestration typically completed in 45 days.':
    'A single solution can go live in days. A full plant automation rollout depends on scope, and we share a clear milestone plan before work starts.',
  'Does Terminal integrate with my existing WMS/TMS?': 'Do your systems integrate with SAP or our ERP?',
  'Yes; we offer seamless, event-driven integration with major platforms like Manhattan, SAP, Blue Yonder, FourKites, and project44.':
    'Yes. Orders are automatically fetched from SAP, split intelligently and assigned to vendors and transporters. We also integrate with existing TMS/WMS systems.',
  'Do I need to buy expensive proprietary cameras?': 'Do we need expensive proprietary hardware?',
  'No; Terminal is hardware-agnostic and can often leverage your existing IP cameras, or you can use our plug-and-play "Terminal in a Camera" bundles.':
    'No. Neutral Atom designs its own controllers, RFID readers, LED controllers and sensors, and we can also work with suitable existing equipment.',
  'Is the platform modular or "all-or-nothing"?': 'Can we expand later?',
  'The system is highly configurable; you can start with a single use case, like Gate Acceleration, and expand into full yard orchestration over time.':
    'Yes. Start with a single application and add more as your needs grow. Every solution works on the same platform.',
  'What happens if our site’s internet goes down?': 'What happens if our plant has site-specific needs?',
  'Terminal is designed with local resilience; mission-critical tasks continue to buffer locally and sync to the cloud once connectivity is restored.':
    'Every project is customised. Our team visits the site, studies your process and builds hardware and software around your needs.',
  'How does Terminal protect my data?': 'How do you protect our plant data?',
  'We use a zero-trust security model with industry-standard encryption and are currently in the process of achieving SOC-2 compliance.':
    'We follow secure development practices, restrict access and handle your plant data with strict confidentiality.',
  'How do drivers and yard spotters interact with the system?': 'How do drivers interact with the system?',
  'Terminal is browser-based (no app to download). Drivers can use their personal mobile devices, while spotters and dock workers can be outfitted with any browser-enabled mobile device approved by the operator. ':
    'Drivers receive clear voice announcements and LED guidance, making the process simple and contactless.',
  'How does this change the role of my yard office staff?': 'How does this change the role of our plant staff?',
  'Staff shift from manual data entry to "exception management," only intervening when the AI flags a specific issue that requires human judgment.':
    'Staff stop typing data twice. Automatic capture at the gate, weighbridge and loading frees them for exception handling and coordination.',
  'Will implementation disrupt my current operations?': 'Will implementation disrupt our current operations?',
  'No; our deployment model requires little operational downtime and carries a very low IT lift for your team.':
    'No. We plan the rollout step by step with a low IT lift and minimal disruption to daily operations.',
  'What kind of support and training do you provide?': 'What kind of support and training do you provide?',
  'We provide "White-Glove" on-site training for all shifts, 24/7 live technical support, and a dedicated hypercare period post-launch.':
    'We provide on-site training for all shifts, remote support during working hours and a handover period after launch.',
  'What is your system availability guarantee?': 'What is your support availability?',
  'As long as yard internet is running, Terminal runs at a 99.9% uptime for all mission-critical workflows to ensure your yard operations never stop.':
    'Our team supports you Monday to Saturday, 9am to 6pm, and stays involved after handover.',
  'Site Operations': 'Site Operations',
};

// Trimmed lookup table so text split with extra spaces still maps.
const MAP = {};
for (const [k, v] of Object.entries(HOME_MAP)) {
  MAP[k] = v;
  const t = k.trim();
  if (!(t in MAP)) MAP[t] = v.trim();
}

const FALLBACK = [
  [/Terminal Yard Operating System™? \(YOS™?\)/g, 'Neutral Atom Industrial Automation Platform'],
  [/Yard Operating System™? \(YOS™?\)/g, 'Industrial Automation Platform'],
  [/Yard Operating System/g, 'Industrial Automation Platform'],
  [/Terminal Industries/g, 'Neutral Atom'],
  [/Terminal’s/g, 'Neutral Atom’s'],
  [/Terminal's/g, 'Neutral Atom\'s'],
  [/\bTerminal\b/g, 'Neutral Atom'],
  [/Terminal/g, 'Neutral Atom'],
  [/\bYOS™?/g, 'Neutral Atom'],
  [/SmartYard YMS/g, 'Neutral Atom Yard Management'],
  [/SmartYard/g, 'Neutral Atom'],
  [/Ryder System, Inc\./g, 'Hamirpur Cement Plant'],
  [/Ryder/g, 'Welspun'],
  [/Prologis/g, 'Jindal'],
  [/Lineage/g, 'Jindal Steel'],
  [/\bNFI\b/g, 'Welspun'],
  [/8VC/g, 'ISO 9001:2016'],
  [/Karen Jones/g, 'Ashutosh'],
  [/U\.S\./g, 'India'],
  [/United States/g, 'India'],
  [/Rejouice/gi, 'Neutral Atom'],
];

function decodeEntities(s) {
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (m, e) => {
    if (e[0] === '#') {
      const code = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: '\'', nbsp: '\u00a0', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', copy: '©', trade: '™', ndash: '–', mdash: '—' };
    return named[e] !== undefined ? named[e] : m;
  });
}
function escapeText(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function remapHuman(input) {
  if (typeof input !== 'string') return input;
  if (MAP[input] !== undefined) return MAP[input];
  const m = input.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!m) return input;
  const lead = m[1], core = m[2], trail = m[3];
  if (!core) return input;
  if (MAP[core] !== undefined) return lead + MAP[core] + trail;
  let out = core;
  for (const [re, rep] of FALLBACK) out = out.replace(re, rep);
  return lead + out + trail;
}

function mapUrl(u) {
  if (/rejouice\.com/i.test(u)) return 'https://www.neutralatom.com/';
  if (/linkedin\.com\/company\/terminal|youtube\.com\/@?Terminal|x\.com\/Terminal/i.test(u)) return 'https://www.neutralatom.com/contact.html';
  if (/explore\.terminal-industries\.com/i.test(u)) return 'https://www.neutralatom.com/contact.html';
  if (/terminal-industries\.com/i.test(u)) return u.replace(/https?:\/\/(?:www\.)?terminal-industries\.com/i, 'https://www.neutralatom.com');
  return u;
}

const URL_RE = /(?:https?:)?\/\/[^\s"',<>]+|\/?images\/[^\s"',<>]+/g;
function mapMediaUrls(str) {
  return str.replace(URL_RE, (url) => {
    try {
      let clean = url.split('?')[0].split('#')[0];
      let pathPart = clean.replace(/^(?:https?:)?\/\/[^/]+/i, '');
      pathPart = pathPart.split('/m/')[0];
      const base = decodeURIComponent(pathPart.split('/').pop() || '').toLowerCase();
      if (MEDIA_MAP[base]) return MEDIA_MAP[base];
    } catch (e) { /* keep original */ }
    return url;
  });
}

function isTechnical(s) {
  const t = s.trim();
  if (!t) return true;
  if (MAP[t] !== undefined || MAP[s] !== undefined) return false;
  if (/^(?:https?:)?\/\//i.test(t) || t.startsWith('/') || t.startsWith('#') || /^(?:mailto|tel|data):/i.test(t)) return true;
  if (/^#?[0-9a-fA-F]{3,8}$/.test(t)) return true;
  if (/^\d{4}-\d{2}-\d{2}T/.test(t)) return true;
  if (!/\s/.test(t) && /^[a-z0-9]+(?:[-_./][a-z0-9]+)+$/i.test(t)) return true;
  if (!/\s/.test(t) && /^[A-Za-z0-9_.]+$/.test(t)) return true;
  if (!/[A-Za-z]/.test(t)) return true;
  return false;
}

function mapColors(s) {
  return s
    .replace(/#abff02/gi, '#1fb5c7')
    .replace(/#052424/gi, '#0b1b4a')
    .replace(/#fb6b3c/gi, '#fab90a');
}

function remapValue(v) {
  if (typeof v === 'string') {
    if (/\bterminal-industries\.com|rejouice\.com|linkedin\.com\/company\/terminal|youtube\.com\/@?Terminal|x\.com\/Terminal/i.test(v) || /@[^ ]*terminal/i.test(v)) {
      if (/@[^ ]*terminal/i.test(v) && !/^https?:/i.test(v.trim())) return 'info@neutralatom.com';
    }
    if (/storyblok\.com|\/?images\/|^https?:\/\/|^\/\//i.test(v) || /\.(?:svg|png|jpe?g|webp)(?:\/|\?|$)|\/m\//i.test(v)) {
      const mapped = mapMediaUrls(v);
      if (mapped !== v) return mapped;
      if (/^(?:https?:)?\/\//i.test(v.trim())) return mapUrl(v);
    }
    v = mapColors(v);
    if (/terminal/i.test(v)) v = v.replace(/Terminal Industries/gi, 'Neutral Atom').replace(/Terminal/g, 'Neutral Atom').replace(/terminal/g, 'neutralatom');
    if (/rejouice/i.test(v)) v = v.replace(/Rejouice/gi, 'Neutral Atom').replace(/rejouice/gi, 'neutralatom');
    if (/\byos\b/i.test(v)) v = v.replace(/yos/gi, 'neutralatom');
    if (/copyright/i.test(v)) return '';
    if (isTechnical(v)) return v;
    const out = remapHuman(v);
    return out;
  }
  if (Array.isArray(v)) return v.map(remapValue);
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v)) o[k] = remapValue(v[k]);
    return o;
  }
  return v;
}

const LOGO_SVG = '<svg class="logo" width="215" height="49" viewBox="0 0 215 49" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Neutral Atom"><g stroke="currentColor" stroke-width="1.5" fill="none"><ellipse cx="24" cy="24.5" rx="19" ry="7.5"/><ellipse cx="24" cy="24.5" rx="19" ry="7.5" transform="rotate(60 24 24.5)"/><ellipse cx="24" cy="24.5" rx="19" ry="7.5" transform="rotate(120 24 24.5)"/></g><circle cx="24" cy="24.5" r="4" fill="currentColor"/><text x="54" y="31" fill="currentColor" font-family="Archivo, Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="0.3">NEUTRAL ATOM</text></svg>';

function isHomePath(p) {
  if (!p) return true;
  const clean = p.split('?')[0].replace(/\/+$/, '');
  return clean === '' || clean === '/index.html' || clean === '/index';
}

const NA_CSS = `
:root{--c-lime:#1fb5c7;--c-dark-green:#0b1b4a;--c-dark-green-05:rgba(11,27,74,.05);--c-dark-green-15:rgba(11,27,74,.15);--c-dark-green-20:rgba(11,27,74,.2);--c-orange:#fab90a;--c-dirty-white:#f2f6fa;--c-gray:#3d4658;--base-color:rgba(11,27,74,1)}
.credits{display:none!important}
header .inner{background-color:rgba(11,27,74,.86)!important;box-shadow:0 10px 34px rgba(6,18,53,.28)!important}
.cta-button--primary{background-color:#1fb5c7!important;color:#061235!important}
.cta-button--secondary{background-color:#fab90a!important;color:#061235!important}
.cta-button--tertiary{background-color:#eef5f8!important;color:#0b1b4a!important}
header .logo-link .logo{display:block!important;width:174px!important;height:44px!important;padding:6px 10px!important;box-sizing:border-box!important;background-color:#ffffff!important;background-image:url("/static/neutralatom/logo-1.png")!important;background-repeat:no-repeat!important;background-position:center!important;background-size:contain!important;background-origin:content-box!important;border-radius:8px!important;-webkit-mask:none!important;mask:none!important;flex:none!important}
header .logo-link .logo>*{display:none!important}
.mobile-drawer-logo-icon{display:block!important;width:152px!important;height:34px!important;background:url("/static/neutralatom/LG.png") left center/contain no-repeat!important;-webkit-mask:none!important;mask:none!important}
.mobile-drawer-logo-icon>*{display:none!important}
.neutralatom-logo{display:block!important;width:10.5rem!important;height:2.35rem!important;background:url("/static/neutralatom/LG.png") left center/contain no-repeat!important;-webkit-mask:none!important;mask:none!important}
.neutralatom-logo>*{display:none!important}
.logo-grid-wrapper .logo .slot__wrapper .image{width:94%!important;height:94%!important;max-width:94%!important;max-height:94%!important;--logo-scale:1!important;display:flex!important;align-items:center!important;justify-content:center!important}
.logo-grid-wrapper .logo .slot__wrapper img{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important}
.quote-block{text-shadow:0 2px 16px rgba(4,12,36,.6)!important}
.big-image-content .media-wrapper{filter:brightness(.72) saturate(1.05)!important}

.product-grid:not(.product-grid--dark) .product-grid__eyebrow{color:#4a5568!important}
.label.label-5{color:#4a5568!important}
.roi-calculator__label,.roi-calculator__slider-label{color:#4a5568!important}
.tab:not(.is-active),.tab-button:not(.tab-button--active){color:#4a5568!important;border-color:#9aa4b2!important}
.card-content__wrapper.lime,.card-content__wrapper.lime .card-subtitle,.card-content__wrapper.lime .card-title-expanded,.card-content__wrapper.lime .card-description,.card-content__wrapper.lime .card-description p{color:#061235!important}
.contact-text{color:#c9d6e8!important}
.expanded-card-wrapper-inner .card-content,.expanded-card-wrapper-inner .card-content *{color:#061235!important}
.form-info p:last-child span{color:#4a5568!important}
.video-carousel canvas{filter:brightness(.6) saturate(1.05)!important}
.video-carousel .title-sequence{text-shadow:0 2px 18px rgba(4,12,36,.65)!important}
`;

const DISABLE_LINKS_SCRIPT = `(function(){function mapHref(h,t){if(!h)return null;h=String(h);if(h==='/'||h===''||h.charAt(0)==='#')return null;if(h.indexOf('mailto:')===0||h.indexOf('tel:')===0)return null;if(h.indexOf('neutralatom.com')>-1){try{var u=new URL(h);h=u.pathname+(u.search||'');}catch(e){}}var low=h.toLowerCase();if(low.endsWith('.html'))return h.charAt(0)==='/'?h:'/'+h;var rules=[['about','/about.html'],['solution','/solutions.html'],['product','/product.html'],['contact','/contact.html'],['quote','/request-quote.html'],['resource','/news.html'],['news','/news.html'],['weighbridge','/smart-weighbridge.html'],['loading','/smart-loading.html'],['bulker','/bulker.html'],['packing','/bulker.html'],['yard','/yard.html'],['gate','/smart-gate.html'],['order','/order-management.html'],['in-plant','/in-plant-logistics.html'],['plant-logistics','/in-plant-logistics.html']];for(var i=0;i<rules.length;i++){if(low.indexOf(rules[i][0])>-1)return rules[i][1];}var txt=(t||'').toLowerCase();for(var i=0;i<rules.length;i++){if(txt.indexOf(rules[i][0])>-1)return rules[i][1];}return null;}function fix(){document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href'),t=(a.textContent||'').trim();var m=mapHref(h,t);if(m){if(m!==h)a.setAttribute('href',m);}else if(h&&h!=='/'&&h.charAt(0)!=='#'&&h.indexOf('mailto:')!==0&&h.indexOf('tel:')!==0&&!String(h).endsWith('.html')&&h.indexOf('http')!==0){a.setAttribute('href','/');a.removeAttribute('target');}});document.querySelectorAll('.footer .gartner-text').forEach(function(el){if(el.textContent.indexOf('Yard Management')>-1)el.innerHTML='ISO 9001:2016<br>Certified Quality<br>Global Certificate';});}document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(String(h).endsWith('.html')){e.preventDefault();window.location.href=h;}},true);document.addEventListener('auxclick',function(e){var a=e.target&&e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(String(h).endsWith('.html'))e.preventDefault();},true);document.addEventListener('DOMContentLoaded',fix);window.addEventListener('load',fix);new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});fix();})();`;

function remapHtml(html, urlPath) {
  if (!isHomePath(urlPath)) return html;

  // Remove the Rejouice design credit and add Neutral Atom theme, logo, logo-wall and link-lock styles.
  html = html.replace(/<div class="credits[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');
  // Remove remaining Terminal Industries URLs and schema/company names from the page source.
  html = html.replace(/https?:\/\/jobs\.ashbyhq\.com\/terminal-industries[^"'\s]*/gi, 'https://www.neutralatom.com/contact.html');
  html = html.replace(/https?:\/\/(?:www\.)?terminal-industries\.com\/?/gi, 'https://www.neutralatom.com/');
  html = html.replace(/Terminal Yard Operating System \| The New Industry Standard in Yard Operations/g, 'Neutral Atom | Industrial Automation Solutions | Smart Weighbridge & Smart Loading');
  html = html.replace(/Terminal Industries/g, 'Neutral Atom');
  html = html.replace(/https?:\/\/(?:www\.)?linkedin\.com\/company\/terminal-industries[^"'\s]*/gi, 'https://www.neutralatom.com/contact.html');
  html = html.replace(/terminal-industries/gi, 'neutralatom');
  if (!html.includes('na-hide-credit')) {
    html = html.replace(/<\/head>/i, '<style id="na-hide-credit">' + NA_CSS + '</style><script id="na-link-lock">' + DISABLE_LINKS_SCRIPT + '</script></head>');
  }

  // Transform the embedded Nuxt data payload.
  html = html.replace(/(<script[^>]*id="__NUXT_DATA__"[^>]*>)([\s\S]*?)(<\/script>)/i, (m, open, body, close) => {
    try {
      const data = JSON.parse(body);
      return open + JSON.stringify(remapValue(data)).replace(/</g, '\\u003c') + close;
    } catch (e) { return m; }
  });

  // Transform visible HTML text and attributes, leaving script/style bodies alone.
  const parts = html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>)/i);
  const out = parts.map((part) => {
    if (/^<(script|style)\b/i.test(part)) return part;

    let seg = mapMediaUrls(part);

    // Media in src/srcset/poster and meta content attributes.
    seg = seg.replace(/(\b(?:src|srcset|data-src|poster)=")([^"]*)(")/gi, (m, a, val, c) => a + mapMediaUrls(mapUrl(val)) + c);
    // Map Terminal routes to the Neutral Atom pages created for this site.
    const ROUTE_PAGE_MAP = {
      '/': '/',
      '/about': '/about.html',
      '/system': '/solutions.html',
      '/markets': '/product.html',
      '/contact': '/contact.html',
      '/demo-landing-page': '/request-quote.html',
      '/smart-yard-tm-yms': '/yard.html',
      '/terminal-across-your-operation': '/in-plant-logistics.html',
      '/the-agentic-ai-yard': '/smart-gate.html',
      '/yos-vs-yms': '/yard.html',
      '/why-terminal': '/about.html',
      '/all-resources': '/product.html',
      '/careers': '/contact.html',
      '/privacy-policy': '/about.html',
      '/security': '/about.html',
      '/what-is-terminal-yos': '/in-plant-logistics.html',
      '/terminal-at-the-gate': '/smart-gate.html',
      '/terminal-in-the-yard': '/yard.html',
      '/terminal-at-the-dock': '/smart-loading.html',
      '/terminal-ai-computer-vision': '/bulker.html',
      '/yard-security': '/bulker.html',
      '/modules/gate-management': '/smart-gate.html',
      '/modules/carrier-risk-assessment-and-driver-id': '/smart-weighbridge.html',
      '/modules/dispatch-and-spotter-orchestration': '/in-plant-logistics.html',
      '/modules/yard-visibility': '/yard.html',
      '/modules/load-verification': '/smart-loading.html',
      '/modules/carrier-appointments': '/order-management.html',
      '/resources': '/product.html',
      '/events': '/about.html',
      '/all-resources/lights-out-yard-episode-5': '/product.html',
      '/get-more-out-of-your-wms-and-tms': '/product.html',
      '/top-yard-problems/real-time-visibility': '/solutions.html',
      '/top-yard-problems/inefficient-operations': '/solutions.html',
      '/top-yard-problems/high-operational-costs': '/solutions.html',
      '/top-yard-problems/poor-customer-experience': '/solutions.html',
      '/top-yard-problems/security-safety-and-fraud': '/solutions.html',
      '/top-yard-problems/lack-of-supply-chain-resilience': '/solutions.html',
      '/top-yard-problems/slow-technology-adoption': '/solutions.html',
      '/top-yard-problems/meeting-sustainability-targets': '/solutions.html',
      '/top-yard-problems/labor-shortages-and-workforce-issues': '/solutions.html',
      '/top-yard-problems/lack-of-integration-and-data': '/solutions.html',
      '/yard-security-grader': '/product.html',
      '/yard-efficiency-calculator': '/product.html'
    };
    seg = seg.replace(/<a\b[^>]*>/gi, (tag) => {
      const m = tag.match(/\bhref="([^"]*)"/i);
      const href = m ? m[1] : '';
      let mapped = '/';
      if (href.startsWith('#')) mapped = href;
      else if (ROUTE_PAGE_MAP[href]) mapped = ROUTE_PAGE_MAP[href];
      else if (href.endsWith('.html')) mapped = href;
      else if (href.startsWith('/markets/')) mapped = '/product.html';
      else if (href.startsWith('/resources/')) mapped = '/product.html';
      else if (href.startsWith('/top-yard-problems/')) mapped = '/solutions.html';
      else if (href.startsWith('/modules/')) mapped = '/solutions.html';
      else if (href.startsWith('http')) mapped = 'https://www.neutralatom.com/contact.html';
      let t = tag.replace(/\bhref="[^"]*"/i, 'href="' + mapped + '"');
      if (!/\bhref=/i.test(t)) t = t.replace(/^<a\b/i, '<a href="' + mapped + '"');
      t = t.replace(/\s+target="_blank"/gi, '');
      return t;
    });
    seg = seg.replace(/(<meta\b[^>]*\bcontent=")([^"]*)("[^>]*>)/gi, (m, a, val, c) => a + mapUrl(mapMediaUrls(val)) + c);

    // Text-visible attributes.
    seg = seg.replace(/(\b(?:alt|title|aria-label|placeholder|value)=")([^"]*)(")/gi, (m, a, val, c) => {
      const d = decodeEntities(val);
      if (/^(?:https?:|\/|#)/i.test(d.trim())) return a + val + c;
      return a + escapeAttr(remapHuman(d)) + c;
    });

    // Text nodes.
    seg = seg.replace(/>([^<]+)</g, (m, txt) => {
      const d = decodeEntities(txt);
      if (!d.trim()) return m;
      return '>' + escapeText(remapHuman(d)) + '<';
    });
    return seg;
  });
  html = out.join('');

  // Clean meta description / og text and manifest title if any remain.
  html = html.replace(/(<meta\b[^>]*\bcontent=")([^"]*)("[^>]*>)/gi, (m, a, val, c) => {
    const d = decodeEntities(val);
    if (/^https?:/i.test(d.trim())) return a + val + c;
    return a + escapeAttr(remapHuman(d)) + c;
  });

  // Remove the remaining design-credit name from inline CSS and apply Neutral Atom colors inline.
  html = html.replace(/terminal-logo/gi, 'neutralatom-logo');
  html = html.replace(/Copyright Neutral Atom © 2025 All Rights Reserved/gi, '');
  html = html.replace(/rejouice/gi, 'neutralatom');
  html = mapColors(html)
    .replace(/rgba\(171,\s*255,\s*2,/gi, 'rgba(31,181,199,')
    .replace(/rgba\(5,\s*36,\s*36,/gi, 'rgba(11,27,74,')
    .replace(/rgba\(251,\s*107,\s*60,/gi, 'rgba(250,185,10,');

  // Sanitize hidden Terminal/Rejouice/YOS/copyright strings inside script bodies.
  html = html.replace(/<script[\s\S]*?<\/script>/gi, (script) => script
    .replace(/Terminal Industries/gi, 'Neutral Atom')
    .replace(/Terminal/g, 'Neutral Atom')
    .replace(/terminal/g, 'neutralatom')
    .replace(/Rejouice/gi, 'Neutral Atom')
    .replace(/rejouice/gi, 'neutralatom')
    .replace(/YOS/gi, 'Neutral Atom')
    .replace(/yos/gi, 'neutralatom')
    .replace(/Copyright[^<]*All Rights Reserved/gi, ''));

  return html;
}

function remapJsonText(text, urlPath) {
  if (!isHomePath(urlPath)) return text;
  try {
    const data = JSON.parse(text);
    return JSON.stringify(remapValue(data));
  } catch (e) {
    return text;
  }
}

module.exports = { remapHtml, remapJsonText };
