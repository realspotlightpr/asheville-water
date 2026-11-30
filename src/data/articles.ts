export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: { src: string; alt: string; width: number; height: number; caption?: string };
  placeholder?: { title: string; note: string };
};

export type ArticleFaq = { question: string; answer: string };
export type ArticleSource = { label: string; url: string };

export type ArticleGuide = {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  answer: string;
  takeaways: string[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  sources: ArticleSource[];
  related: string[];
  heroPlaceholder?: { title: string; note: string };
  dateModified?: string;
};

export const articleGuides: ArticleGuide[] = [
  {
    slug: "how-water-softeners-work",
    title: "How Water Softeners Work: A Plain-English Guide",
    description: "Learn how ion-exchange water softeners remove hardness, what regeneration does, how salt is used, and what a softener can—and cannot—treat.",
    readTime: "8 min read",
    answer: "A traditional water softener uses ion-exchange resin to swap hardness minerals—primarily calcium and magnesium—for sodium or potassium ions. When the resin reaches capacity, the control valve runs a regeneration cycle that cleans and recharges the media with brine.",
    takeaways: [
      "Softening removes hardness; it is not the same as general contaminant filtration.",
      "A demand-initiated valve regenerates from actual water use instead of a fixed calendar.",
      "Correct sizing depends on tested hardness, household demand, and available flow.",
      "Salt-free conditioners may reduce scale behavior but do not create truly soft water.",
    ],
    sections: [
      {
        heading: "What hard water means",
        paragraphs: [
          "Hard water contains dissolved calcium and magnesium. These minerals are not usually a health concern, but they can leave scale on fixtures, reduce soap lather, spot glassware, and accumulate inside water-using appliances.",
          "Hardness is commonly reported as grains per gallon (GPG) or milligrams per liter as calcium carbonate. The number matters because it determines how much mineral load a softener must remove before regeneration.",
        ],
      },
      {
        heading: "The ion-exchange process step by step",
        paragraphs: [
          "Inside the mineral tank are thousands of resin beads carrying sodium or potassium ions. As hard water passes through the bed, calcium and magnesium attach to the resin while the exchange ions move into the water.",
          "Eventually the resin has captured as much hardness as it can. During regeneration, brine flows through the tank, displaces the accumulated hardness, and restores the resin’s exchange capacity. The system then rinses and returns to service.",
        ],
        bullets: [
          "Service: household water passes through the resin and hardness is removed.",
          "Backwash: the media bed is loosened and debris is flushed.",
          "Brine draw: concentrated salt solution recharges the resin.",
          "Rinse and refill: excess brine is cleared and the brine tank is prepared for the next cycle.",
        ],
      },
      {
        heading: "Efficient sizing and regeneration",
        paragraphs: [
          "An oversized or poorly programmed unit can waste salt and water; an undersized unit may regenerate too often or allow hardness through during peak demand. EPA recommends demand-initiated regeneration, which uses a meter or hardness sensor rather than regenerating only on a preset schedule.",
          "For a Western North Carolina home, useful inputs include tested hardness, iron if present, the number of residents and bathrooms, peak flow, and whether the property uses a septic system.",
        ],
      },
      {
        heading: "What a water softener does not remove",
        paragraphs: [
          "A softener should not be sold as a universal water purifier. Standard cation exchange does not replace carbon filtration for chlorine and many organic chemicals, reverse osmosis for broad drinking-water reduction, sediment filtration, or disinfection for bacteria.",
          "Combination systems can pair technologies, but each component should have a defined purpose supported by the water report.",
        ],
      },
    ],
    faqs: [
      { question: "Does softened water contain salt?", answer: "The brine used for regeneration is rinsed to drain. Ion exchange adds a relatively small amount of sodium or potassium to treated water, with the amount related to incoming hardness. People on sodium-restricted diets should ask a clinician and may prefer an unsoftened drinking tap or reverse osmosis." },
      { question: "How often should a softener regenerate?", answer: "There is no universal schedule. A correctly programmed demand-initiated system regenerates when its calculated capacity is nearly used, based on hardness, capacity, and household consumption." },
      { question: "Will a softener remove iron?", answer: "Some softeners can handle limited dissolved iron, but iron type and concentration matter. Higher levels, oxidized iron, sulfur, or manganese often require dedicated treatment before softening." },
      { question: "Is soft water safe to drink?", answer: "Softened water is commonly used throughout homes. Individual dietary or plumbing considerations vary; an under-sink reverse osmosis system can provide a separate drinking-water option." },
    ],
    sources: [
      { label: "EPA WaterSense: Cation Exchange Water Softeners", url: "https://www.epa.gov/watersense/cation-exchange-water-softeners" },
      { label: "EPA: Water-Efficient Water Softener Guide", url: "https://www.epa.gov/system/files/documents/2026-05/ws-products-water-softener-guide.pdf" },
    ],
    related: ["salt-vs-salt-free", "how-long-water-softeners-last", "water-softener-cost-roi"],
  },
  {
    slug: "water-softener-cost-roi",
    title: "Water Softener Cost and ROI: What Homeowners Should Calculate",
    description: "Understand water softener purchase price, installation, maintenance, operating costs, and the realistic ways softened water may create household value.",
    readTime: "9 min read",
    answer: "Water-softener ROI is not one guaranteed payback number. Calculate total installed price, salt and regeneration water, service, and media life; then compare those costs with the value of reduced scale, easier cleaning, lower soap use, and protection of water-using equipment.",
    takeaways: [
      "Compare complete installed scope—not only the tank price.",
      "Ask whether plumbing modifications, disposal, permits, and startup are included.",
      "Efficiency and correct programming affect ongoing salt and water use.",
      "Treat appliance-life or energy savings as potential value, not a guaranteed return.",
    ],
    sections: [
      { heading: "What determines installed cost?", paragraphs: ["System capacity, valve quality, media, plumbing complexity, drain access, electrical access, bypass configuration, pre-treatment, and local labor all influence installed price.", "Asheville Water Specialists publishes flat product pricing: current whole-home city-water systems begin at $2,699, with larger, dual-tank, well-water, and specialty configurations priced separately. A valid comparison should confirm exactly what is installed and warranted."], bullets: ["Equipment and media", "Licensed installation labor", "Bypass, connections, and drain routing", "Startup, programming, and water check", "Warranty terms and future service"] },
      { heading: "Ongoing operating costs", paragraphs: ["Traditional softeners use salt and water during regeneration. Usage varies with incoming hardness, household demand, system capacity, and programming. Demand-initiated regeneration can reduce unnecessary cycles compared with a fixed timer.", "Budget for salt, occasional inspection or cleaning, and eventual resin or component replacement. Well-water systems may also require prefilters or specialized media service."] },
      { heading: "Where household value can appear", paragraphs: ["Softening can reduce mineral scale on fixtures and inside appliances, improve soap performance, and reduce time spent removing deposits. These are real forms of value even when they do not appear as a monthly cash payment.", "Avoid proposals that promise a precise appliance lifespan or guaranteed utility savings without home-specific evidence. The strongest purchase case is usually solving a confirmed hardness problem with appropriately sized equipment."] },
      { heading: "A better way to compare quotes", paragraphs: ["Normalize every quote to the same treatment goal and flow requirement. Ask for the tested hardness, rated capacity at the programmed salt dose, expected regeneration frequency, warranty exclusions, and annual maintenance.", "A lower equipment price can become expensive if the system is undersized or unsupported; a higher price is not automatically better if it includes treatment your water does not need."] },
    ],
    faqs: [
      { question: "How much is a water softener in Asheville?", answer: "Our currently published whole-home city-water options start at $2,699 installed, with larger and specialized systems priced higher. Site conditions and the correct treatment design determine the final scope." },
      { question: "Does a water softener increase home value?", answer: "It may improve buyer appeal and protect fixtures, but resale value varies by market and property. Treat it primarily as a home-performance and water-quality improvement." },
      { question: "How much salt will I use?", answer: "Salt use depends on hardness, water consumption, capacity, and programming. Ask for the expected pounds per regeneration and estimated cycle frequency using your test results." },
      { question: "Is financing the same as ROI?", answer: "No. Financing changes when you pay; ROI considers total cost and household value over time. Compare interest and fees as part of total ownership cost." },
    ],
    sources: [{ label: "EPA WaterSense: Water Softener Efficiency", url: "https://www.epa.gov/watersense/cation-exchange-water-softeners" }],
    related: ["how-water-softeners-work", "how-long-water-softeners-last", "salt-vs-salt-free"],
  },
  {
    slug: "salt-vs-salt-free",
    title: "Salt vs. Salt-Free Water Treatment: The Honest Difference",
    description: "Compare ion-exchange softeners with salt-free conditioners, including hardness removal, scale control, maintenance, wastewater, and best-fit homes.",
    readTime: "8 min read",
    answer: "A salt-based ion-exchange softener removes calcium and magnesium and produces measurably soft water. A salt-free conditioner generally changes how hardness minerals form scale but leaves the minerals in the water. They solve related—but not identical—problems.",
    takeaways: ["Choose ion exchange when true hardness removal is the goal.", "Consider salt-free conditioning when avoiding salt, brine, power, or drain discharge is the priority.", "Do not evaluate either option before measuring hardness and defining the desired result.", "Neither technology is a substitute for contaminant-specific filtration."],
    sections: [
      { heading: "Traditional ion-exchange softening", paragraphs: ["Ion exchange captures calcium and magnesium on resin and replaces them with sodium or potassium ions. The result is lower measured hardness, improved soap behavior, and reduced scale formation.", "The tradeoffs are a brine tank, salt replenishment, regeneration wastewater, drain access, and programming. Efficient demand-initiated equipment regenerates from actual usage." ] },
      { heading: "Salt-free conditioning", paragraphs: ["Salt-free systems are commonly designed to alter mineral crystallization so hardness is less likely to adhere as scale. Because calcium and magnesium remain present, a hardness test before and after the unit may show little change.", "Conditioners can suit homeowners who accept that distinction and prioritize minimal maintenance, no brine, no electrical valve, or no regeneration discharge." ] },
      { heading: "Side-by-side decision guide", paragraphs: ["If the main complaints are poor soap lather, mineral spotting, and a desire for the feel of soft water, ion exchange is typically the more direct match. If the goal is scale management without salt and the water conditions fit the manufacturer’s limits, conditioning may be reasonable.", "Iron, manganese, sediment, low pH, or other conditions can interfere with either approach and may require pretreatment."], bullets: ["True hardness removal: ion exchange", "No salt or brine tank: salt-free", "No regeneration drain: salt-free", "Predictable soft-water result: ion exchange", "Contaminant removal: requires separate, appropriate filtration"] },
      { heading: "Questions to ask before buying", paragraphs: ["Ask the seller to state whether the proposed unit removes hardness or conditions scale, how performance is verified, what incoming-water limits apply, and what result you should expect at fixtures.", "Clear terminology matters. A salt-free conditioner should not be represented as chemically identical to a softener." ] },
    ],
    faqs: [
      { question: "Is salt-free water actually soft?", answer: "Usually no. Most salt-free conditioners leave calcium and magnesium in the water, so measured hardness remains. They are intended primarily for scale behavior." },
      { question: "Which system is better for well water?", answer: "Neither can be selected from the source alone. Test hardness, iron, manganese, pH, sulfur, sediment, and bacteria; pretreatment may be needed before softening or conditioning." },
      { question: "Does a softener make water salty?", answer: "Regeneration brine is rinsed away, but ion exchange adds some sodium or potassium based on removed hardness. It should not taste like brine when operating correctly." },
      { question: "Does salt-free treatment remove chlorine or PFAS?", answer: "No general salt-free scale conditioner should be assumed to remove those contaminants. Look for a separate technology and verified reduction claim." },
    ],
    sources: [{ label: "EPA WaterSense: How Ion-Exchange Softeners Work", url: "https://www.epa.gov/watersense/cation-exchange-water-softeners" }],
    related: ["how-water-softeners-work", "water-softener-cost-roi", "how-long-water-softeners-last"],
  },
  {
    slug: "how-long-water-softeners-last",
    title: "How Long Do Water Softeners Last? Components, Maintenance, and Warning Signs",
    description: "Learn what determines water-softener lifespan, which components wear first, how water chemistry affects resin, and when repair makes more sense than replacement.",
    readTime: "8 min read",
    answer: "A quality water softener can often serve a home for many years, but it does not have one universal expiration date. Valve design, resin quality, chlorine or iron exposure, sizing, regeneration efficiency, water pressure, and maintenance determine useful life component by component.",
    takeaways: ["The control valve, resin, tanks, seals, and brine components age differently.", "Chlorine, iron, sediment, and incorrect sizing can shorten resin or valve life.", "Changes in water feel do not always mean the entire system needs replacement.", "Record settings, service dates, hardness results, and salt use to spot trends."],
    sections: [
      { heading: "Think in components, not one expiration date", paragraphs: ["The pressure tanks may remain serviceable while resin loses capacity or a valve seal wears. A repairable valve issue should not automatically trigger full replacement, and new resin will not solve a failing control head.", "Warranty language helps reveal expected support but is not the same as predicted system life. Our whole-home offerings include a lifetime warranty and defined media coverage; review the written terms for the exact product." ] },
      { heading: "What shortens softener life?", paragraphs: ["Free chlorine can oxidize some resins over time. Iron and manganese can foul media and internal parts. Sediment can restrict valves. Excessive pressure, frequent regeneration, long periods without use, and incorrect programming also add stress."], bullets: ["Untreated iron or sediment", "High oxidant exposure", "Undersizing and frequent regeneration", "Bridged or contaminated salt", "Drain or injector restrictions", "Extreme water pressure"] },
      { heading: "Signs the system needs service", paragraphs: ["Useful clues include hardness returning before regeneration, unexplained salt use, constant drain flow, a tank that does not draw brine, reduced flow, error codes, or a sudden change in regeneration timing.", "Confirm the problem with a hardness test at an untreated and treated tap. Soap feel alone is subjective and can be affected by other water changes." ] },
      { heading: "Repair, re-bed, or replace?", paragraphs: ["Repair is often sensible when the tank and valve platform are supported and the failure is isolated. Re-bedding may make sense when resin capacity has declined but the mechanical system remains sound.", "Replacement becomes more compelling when parts are obsolete, the unit is incorrectly sized, multiple major components are failing, or the original treatment design no longer matches the water." ] },
    ],
    faqs: [
      { question: "How do I know if the resin is exhausted?", answer: "Compare hardness immediately after regeneration with hardness as capacity is used. Persistent leakage despite correct settings and a functioning valve may indicate fouling or capacity loss." },
      { question: "Should a softener be serviced every year?", answer: "Annual observation is useful even when no repair is needed: check salt condition, leaks, drain flow, settings, bypass position, and treated-water hardness." },
      { question: "Can chlorine damage softener resin?", answer: "Oxidants can degrade some resin over time. Exposure level, resin type, temperature, and contact duration affect the rate." },
      { question: "Is a lifetime warranty the same as lifetime equipment?", answer: "No. Warranty coverage applies to specified parts and conditions. Media, labor, consumables, and other components may have different terms." },
    ],
    sources: [{ label: "EPA: Selecting and Maintaining a Water-Efficient Softener", url: "https://www.epa.gov/system/files/documents/2026-05/ws-products-water-softener-guide.pdf" }],
    related: ["how-water-softeners-work", "water-softener-cost-roi", "salt-vs-salt-free"],
  },
  {
    slug: "pfas-in-wnc-water",
    title: "PFAS in Asheville Water: 2026 Results, Testing, and Filters",
    description: "See Asheville's PFAS results, current EPA limits, private-well testing steps, and how certified carbon or reverse-osmosis filters can reduce PFAS.",
    readTime: "10 min read",
    answer: "Asheville reports that its treated drinking water is currently below the federal PFAS maximum contaminant levels, based on the City’s published testing. That result does not describe every private well. PFAS cannot be seen, smelled, or tasted, so well owners need an appropriate laboratory test before choosing certified carbon, ion-exchange, or reverse-osmosis treatment.",
    takeaways: ["Asheville publishes annual PFAS sampling and reports its treated water below the current federal limits.", "PFAS presence cannot be diagnosed from taste, odor, or appearance.", "EPA’s enforceable limits for PFOA and PFOS are 4.0 parts per trillion each; a 2026 compliance-extension proposal is not yet a final change to those limits.", "Look for a third-party certified PFAS reduction claim and replace filters on schedule."],
    sections: [
      { heading: "What are PFAS?", paragraphs: ["Per- and polyfluoroalkyl substances are used in many industrial and consumer applications because of their resistance to heat, oil, stains, grease, and water. Their persistence means some compounds can remain in the environment and accumulate over time.", "PFAS is not one chemical. Test reports and certifications should identify the specific compound or reduction claim rather than using ‘forever chemicals’ as a vague sales phrase." ] },
      { heading: "What Asheville's PFAS results show", paragraphs: ["The City of Asheville says it began annual PFAS sampling of source and treated water in 2022 and publishes the results online. Its current public guidance states that treated drinking water is below the applicable PFOA, PFOS, PFBS, PFHxS, PFNA and HFPO-DA limits and hazard-index threshold.", "Municipal results are the right starting point for City water customers, but they do not describe a private well or prove what is present at every household tap. Check the latest City PFAS page and water-quality report rather than relying on an old screenshot or sales claim." ] },
      { heading: "How to test a private well for PFAS", paragraphs: ["Private-well owners are responsible for their own testing. Ask the county health department or an appropriately certified laboratory whether the property's location and nearby land use justify a PFAS panel, which compounds the panel covers, and how to collect the sample.", "Use the laboratory's supplied containers and instructions. PFAS sampling is unusually sensitive to cross-contamination from common consumer products and materials, so an improvised bottle or casual collection method can undermine the result." ] },
      { heading: "Which home filters can reduce PFAS?", paragraphs: ["EPA identifies granular activated carbon, ion-exchange resin, and high-pressure membranes such as reverse osmosis among established separation technologies. At home, activated carbon and under-sink RO are common options, but performance varies by compound, water chemistry, flow, and filter age.", "EPA recommends looking for accredited certification under NSF/ANSI 53 or NSF/ANSI 58 with a PFAS reduction claim and checking that the certification applies to the compound you want to reduce." ] },
      { heading: "Whole-home versus drinking-water treatment", paragraphs: ["An under-sink RO system treats a focused volume used for drinking and cooking. Whole-home carbon treats much higher flow and may address additional taste, odor, and organic-chemical goals, but design, contact time and replacement capacity become critical.", "Select treatment after defining the exposure route and confirmed result. No filter should be described as removing every PFAS indefinitely. Keep the baseline result, exact certification, rated capacity, installation date and replacement schedule together, then retest when the laboratory or health guidance calls for verification." ] },
    ],
    faqs: [
      { question: "Can boiling water remove PFAS?", answer: "No. Boiling does not destroy PFAS and can concentrate nonvolatile contaminants as water evaporates." },
      { question: "Does every carbon filter remove PFAS?", answer: "No. Media type, contact time, compound, flow, and capacity matter. Look for a relevant third-party certified reduction claim." },
      { question: "Is reverse osmosis effective for PFAS?", answer: "EPA identifies reverse osmosis as an effective high-pressure membrane technology for PFAS reduction. Choose certified equipment and maintain it as directed." },
      { question: "Should private wells be tested for PFAS?", answer: "Testing decisions depend on local risk and nearby land use. Ask your county health department or state environmental agency, especially near known releases, industrial sites, airports, landfills, or firefighting-foam use." },
    ],
    sources: [
      { label: "City of Asheville: PFAS Mitigation Efforts and Results", url: "https://www.ashevillenc.gov/department/water/pfas-mitigation-efforts/" },
      { label: "EPA: PFAS Drinking Water Regulation", url: "https://www.epa.gov/sdwa/and-polyfluoroalkyl-substances-pfas" },
      { label: "EPA: Filters Certified to Reduce PFAS", url: "https://www.epa.gov/water-research/identifying-drinking-water-filters-certified-reduce-pfas" },
      { label: "NC DEQ: PFAS and Private Wells", url: "https://www.deq.nc.gov/about/divisions/waste-management/deq-well-permit-decision-tool" },
    ],
    related: ["well-water-testing-wnc", "lead-pipes-older-homes", "how-water-softeners-work"],
  },
  {
    slug: "lead-pipes-older-homes",
    title: "Lead in Older Western NC Homes: Pipes, Testing, and Certified Filters",
    description: "Learn how lead enters drinking water in older homes, why the utility result may not match your tap, how to test, and which certified filters can reduce exposure.",
    readTime: "9 min read",
    answer: "Lead usually enters household drinking water through corrosion of lead service lines, solder, brass, fixtures, or internal plumbing—not because it is visibly present in source water. The only way to know the level at a specific tap is proper sampling and laboratory testing.",
    takeaways: ["Lead has no taste, smell, or color in drinking water.", "Home-specific plumbing can make your result different from the utility average.", "Use cold water for drinking and cooking, and follow local flushing guidance.", "Choose filters certified for lead reduction under applicable NSF/ANSI standards."],
    sections: [
      { heading: "Where lead can enter a home’s water", paragraphs: ["Older service lines, lead solder, brass fixtures, galvanized pipe downstream of lead, and some plumbing components can contribute lead when water remains in contact with them. Corrosion depends on water chemistry, temperature, stagnation time, and plumbing condition.", "Asheville’s utility publishes lead sampling and a service-line inventory, but a system-wide result cannot describe every individual property or faucet." ] },
      { heading: "How to test correctly", paragraphs: ["Contact the water utility or a state-certified laboratory for sampling instructions. Different sample types answer different questions: a first-draw sample evaluates water that sat in plumbing, while sequential or flushed samples can help locate the source.", "Do not rely on a general TDS meter or visual inspection. If construction, plumbing replacement, or disturbance occurred, ask whether follow-up testing is appropriate." ] },
      { heading: "Immediate exposure-reduction steps", paragraphs: ["Until results are understood, use cold water for drinking, cooking, and infant formula because hot water can dissolve metals more readily. Follow utility guidance on flushing after stagnation and regularly clean faucet aerators where particles can collect.", "Boiling does not remove lead. As water evaporates, it can increase the concentration." ] },
      { heading: "Choosing a filter for lead", paragraphs: ["EPA advises selecting point-of-use or pitcher filters evaluated by an accredited certification body for lead reduction. Look for the exact reduction claim and standards listed on the product—not merely an NSF logo.", "EPA’s consumer tool highlights products certified for lead reduction to 5 ppb or less and particulate reduction capabilities under NSF/ANSI 53 and 42. Replace cartridges on schedule because capacity is finite." ] },
    ],
    faqs: [
      { question: "Does Asheville have lead in its water?", answer: "The City’s annual report provides system sampling results, but lead often comes from property-specific service lines and plumbing. Check the current city report and service-line inventory, then test the tap if concerned." },
      { question: "Will a water softener remove lead?", answer: "Do not assume a standard softener is a certified lead-reduction device. Select treatment with an explicit, third-party certified lead claim." },
      { question: "Does reverse osmosis remove lead?", answer: "Some RO systems carry certified lead-reduction claims. Verify the exact model, certification, installation, and maintenance requirements." },
      { question: "Can I shower in water containing lead?", answer: "EPA guidance focuses on ingestion because human skin does not absorb lead in water. Drinking, cooking, and formula preparation are the primary concerns." },
    ],
    sources: [
      { label: "EPA: Certified Filters to Reduce Lead", url: "https://www.epa.gov/water-research/consumer-tool-identifying-point-use-and-pitcher-filters-certified-reduce-lead" },
      { label: "City of Asheville: 2025 Water Quality Report", url: "https://www.ashevillenc.gov/department/water/water-quality-report/" },
    ],
    related: ["pfas-in-wnc-water", "well-water-testing-wnc", "how-water-softeners-work"],
  },
  {
    slug: "well-water-testing-wnc",
    title: "Well Water Testing in Western NC: What to Test and When",
    description: "What to test in a Western North Carolina private well, how often, how an in-home visit differs from a certified lab, and what bacteria, nitrate, iron, pH, arsenic, radon, and uranium results mean.",
    readTime: "14 min read",
    dateModified: "2026-11-30",
    heroPlaceholder: {
      title: "In-home sample at the tap",
      note: "Photo needed: a real Asheville-area kitchen or utility sink with a certified-lab sample bottle in frame. No storefront, no stock photo, and no implied laboratory certification we do not hold.",
    },
    answer: "Private-well owners in Western North Carolina are responsible for testing. CDC and EPA say to test at least once a year for total coliform bacteria, nitrate, total dissolved solids, and pH, using a state-certified laboratory. Iron, manganese, hardness, arsenic, radon, and uranium are separate questions that depend on the well, the geology, and what you are trying to decide.",
    takeaways: [
      "Public-water rules do not monitor a private well after it is built. The owner does.",
      "Test coliform bacteria, nitrate, total dissolved solids, and pH at least once a year, and sooner after a flood, a repair, or a change in the water.",
      "A field reading can help plan equipment. Bacteria, nitrate, arsenic, uranium, and radon still need a certified laboratory.",
      "Boiling does not remove nitrate, arsenic, or metals, and it can concentrate nitrate as water evaporates.",
      "Orange stains and a rotten-egg smell are clues, not a diagnosis. Measure the water before choosing tanks.",
    ],
    sections: [
      {
        heading: "What a Western North Carolina well test is for",
        paragraphs: [
          "Most homes on city water can start with the utility’s current water-quality report. A private well is different. EPA’s drinking-water rules apply to public systems, not to a well that serves one house. Nobody from the utility samples it on a schedule. County environmental health staff can help you find a certified laboratory and explain a result, and the sampling is still yours to arrange.",
          "Western North Carolina wells are commonly drilled into fractured bedrock: granite, gneiss, and similar crystalline rock in the Blue Ridge. That geology is why radon and, less often, uranium show up in state groundwater studies, and why pH and alkalinity are worth measuring. It is not a reason to assume every well has the same problem. Two wells on the same ridge can test differently.",
          "Use the test to answer a specific question. Safety of the water you drink is one question. Stains, odor, scale, and which equipment belongs in the basement are another. A single “complete” package that is not aimed at either question wastes the sample.",
        ],
      },
      {
        heading: "Bacteria: total coliform and E. coli",
        paragraphs: [
          "CDC lists total coliform bacteria as a yearly test because coliforms are easier to find than every germ that could make someone sick. A total-coliform result is an indicator. It means the well or the plumbing may be letting in surface water, soil, or waste. It does not, by itself, name the illness risk.",
          "If the lab reports E. coli or fecal coliform, treat that as a reason to stop drinking the water until the county health department tells you otherwise. Use a known safe source for drinking and cooking while you sort out the well cap, casing, grading, nearby septic system, or a recent repair. An indicator test does not tell you whether a dangerous strain of E. coli is present. Ask the health department if a follow-up test is warranted.",
          "Bacteria samples are easy to ruin. Use the bottle the lab sends, do not rinse it, do not touch the inside of the cap, and get it to the lab inside the holding time they print on the form. A swivel aerator, a hose bib that sits in a puddle, or a leaky sample collected the day after shock chlorination can all mislead you.",
        ],
      },
      {
        heading: "Nitrate",
        paragraphs: [
          "Nitrate is on the annual list because it has a health standard and no taste. EPA’s drinking-water limit for nitrate is 10 milligrams per liter as nitrogen. Infants who drink formula mixed with high-nitrate water are the group EPA and health departments emphasize. Pregnant people are another reason to test sooner rather than waiting for the yearly date.",
          "Septic systems, livestock, and fertilizer are the usual sources, including on mountain lots where the well and the drain field share a slope. Nitrate dissolves. A sediment filter does not remove it, and boiling is the wrong response: as water steams off, the nitrate that stays behind becomes more concentrated. If a result is over the limit, use another source for drinking and cooking and ask the county what to do next. Reverse osmosis is one point-of-use option that can carry a certified nitrate-reduction claim. Confirm the claim on the exact model. Do not assume a whole-home carbon tank does this job.",
        ],
      },
      {
        heading: "Iron, manganese, hardness, and pH",
        paragraphs: [
          "These four decide equipment more often than they decide whether the water is legal to drink. EPA secondary standards, which are advisory guidelines for taste, color, and staining, are 0.3 milligrams per liter for iron, 0.05 milligrams per liter for manganese, and a pH range of 6.5 to 8.5. Total dissolved solids has a secondary level of 500 milligrams per liter. Hardness has no federal health limit. It is calcium and magnesium, reported as milligrams per liter or grains per gallon, and a softener cannot be sized without the number.",
          "Orange or brown staining often comes with iron. Black or dark staining can come with manganese. A rotten-egg smell can be hydrogen sulfide, a water heater, or bacteria, and the hot-versus-cold pattern matters. None of those clues replaces a measurement, and dissolved iron behaves differently from iron that has already turned into particles. The form changes which filter, oxidizer, or softener is even a candidate.",
          "Low pH and low alkalinity show up in crystalline-rock groundwater because the water has little mineral buffering. In a North Carolina Division of Water Resources study of private wells in selected mountain counties, the median pH was 6.2 and median alkalinity was 29 milligrams per liter. The same study’s median iron and manganese were low, below 0.05 and 0.01 milligrams per liter. That is a study of the wells they sampled, not a promise about your well. It is a reason to measure pH, alkalinity, iron, and manganese at the house instead of buying a neutralizer or an iron filter from a stain chart.",
        ],
      },
      {
        heading: "Arsenic",
        paragraphs: [
          "Arsenic has no taste, smell, or color. EPA’s drinking-water limit is 0.010 milligrams per liter (10 parts per billion). North Carolina health guidance treats it as a private-well test to ask about, because it occurs naturally in some groundwater in the state.",
          "A 2007 North Carolina groundwater study that included wells in Buncombe, Henderson, Transylvania, and other western counties did not find arsenic above its 5-microgram-per-liter detection limit in that set of samples. That result is useful context. It is not a clearance for an untested well. Ask the county environmental health office or the laboratory whether your location and well depth belong on an arsenic panel, and use their bottle and method.",
        ],
      },
      {
        heading: "Radon and uranium, where the geology makes them relevant",
        paragraphs: [
          "Radon and uranium are the tests that are specifically tied to the granitic and gneissic rock under much of the North Carolina mountains. There is no final federal drinking-water limit for radon. EPA has proposed limits and has not adopted them. The exposure EPA emphasizes from well water is radon gas released into indoor air during showers and other water use. The indoor-air action level people actually use is 4 picocuries per liter of air. Test the air. If that result is high, or the well is in granite or gneiss, ask a certified lab about a water-radon sample.",
          "North Carolina’s Division of Water Resources has published well studies from this region. In a 2007 report covering 87 private wells in selected western counties, radon-222 ranged from 140 to 16,900 picocuries per liter, with a median of 1,560. The report ties the higher results to younger granitic rocks, including formations such as Henderson Gneiss. A 2005 study of wells in Buncombe, Henderson, and Transylvania counties found the same pattern. Those are the wells in the studies, not a census of every well in the service area.",
          "Uranium does have a federal limit: 30 micrograms per liter. In those same state studies it was above that limit in a small share of the sampled wells, about 2 percent in the 2007 set and about 2 to 3 percent in the three-county 2005 set, and it was associated with granitic rock. Most sampled wells were under the limit. The only way to know about yours is a laboratory metals or radiological test. A carbon filter or a softener should not be described as uranium treatment unless that exact model has a certified claim for it.",
        ],
      },
      {
        heading: "When to test, and how often",
        paragraphs: [
          "CDC and EPA both say to test a private well at least once a year for total coliform bacteria, nitrate, total dissolved solids, and pH. Do it sooner when the water’s taste, smell, or color changes; after a flood or heavy surface-water influence; after you repair or replace the pump, the cap, or other well parts; and when someone in the house is pregnant or an infant is drinking formula mixed with the water.",
          "Add iron, manganese, hardness, alkalinity, and pH together when you are choosing or checking treatment equipment. Ask the county which metals, including arsenic and uranium, fit the property, especially at purchase, after a new well is drilled, or when land use nearby changes. Repeat a radon-in-water test when an indoor-air test is elevated or when you are deciding on aeration or another radon-specific step.",
          "A new well’s construction sample is not a lifetime clearance. Keep the report, note what it included, and start the yearly cycle from there.",
        ],
        bullets: [
          "Every year: total coliform, nitrate, total dissolved solids, and pH.",
          "Right away: flood, well or pump work, or a new taste, odor, or color.",
          "Before buying equipment: iron, manganese, hardness, alkalinity, and the form of any iron.",
          "Ask the county: arsenic, uranium, and radon in water, based on the well and the rock.",
        ],
      },
      {
        heading: "How in-home testing works",
        paragraphs: [
          "Asheville Water Specialists is a service-area company. There is no storefront to drop a sample off. A consultation can start from a laboratory report you already have, without a visit. When a visit is the useful next step, it happens at the house.",
          "On a visit we look at the things a mail-in number cannot see: the wellhead and whether surface water drains toward it, the pressure tank, staining on fixtures, and whether a smell or a color shows up on hot water, cold water, or both. Screening measurements such as pH, hardness, iron, and total dissolved solids can be taken at the house. Those readings are for planning. They are not a certified bacteria, nitrate, arsenic, uranium, or radon result.",
          "Health-related samples use the laboratory’s containers and the laboratory’s instructions, then go to a state-certified lab. We do not operate that laboratory. After the results are back, the consultation is a written explanation of what each number supports and what it does not. If you want equipment, a licensed North Carolina plumber does the installation. You can reach us at (828) 551-0885.",
        ],
        placeholder: {
          title: "Field check at a well visit",
          note: "Photo needed: a real in-home visit showing pH, hardness, or iron screening beside the pressure tank or wellhead. Use a photo from an actual job, with the homeowner’s permission. Do not stage a stock scene or add a certification mark.",
        },
      },
      {
        heading: "What the results mean for treatment",
        paragraphs: [
          "Read the unit, the detection limit, and whether the comparison value is a health standard or an aesthetic guideline. A non-detect means the lab did not find that substance above its reporting limit. It does not mean the water is free of everything else.",
          "Order matters when you do treat. Sediment often comes off first so it does not clog the next stage. Iron and sulfur treatment, if the test supports it, usually belongs before a softener. Low pH may need neutralization before some media will work. Ultraviolet disinfection needs clear water and a follow-up bacteria test; it does not remove nitrate, arsenic, or radon gas. Reverse osmosis is usually one drinking-water tap, not the whole house.",
          "Retest the measurement that justified the equipment after it is installed. A system that makes the water look clearer but misses the number you were trying to change is not finished. If a health-related result is over the limit, call the county health department before you shop for a tank.",
        ],
        image: {
          src: "/gallery/well-water-softener-sediment-filter.webp",
          alt: "Black well-water softener and brine cabinet with a blue sediment filter, installed on a block wall next to a pressure tank",
          width: 1157,
          height: 1800,
          caption: "Sediment filtration and a softener come after a test, not before one. This basement install is the kind of equipment a hardness and iron result can justify.",
        },
      },
    ],
    faqs: [
      { question: "Who regulates private wells in North Carolina?", answer: "EPA public-water rules do not apply to a privately owned well. The owner is responsible for ongoing testing. County environmental health offices and the state handle well construction permits, certified laboratories, and help interpreting a result." },
      { question: "Can a home test kit replace a laboratory?", answer: "A field reading or a screening kit can be useful for pH, hardness, or iron when you are planning equipment. Bacteria, nitrate, arsenic, uranium, and radon decisions should use a state-certified laboratory and that lab’s sampling instructions." },
      { question: "Should I test after heavy rain or flooding?", answer: "Yes, if floodwater, surface runoff, or a damaged wellhead may have reached the well. Use a safe drinking-water source until you have a bacteria result and any instructions the county gives you. Do not boil the water to deal with nitrate." },
      { question: "Does Asheville Water Specialists run a certified lab?", answer: "No. In-home screening and a review of your results are part of the consultation. Samples for health-related contaminants go to a state-certified laboratory." },
      { question: "What causes orange stains or a rotten-egg odor?", answer: "Orange staining often suggests iron, and dark staining can suggest manganese. A rotten-egg odor can be hydrogen sulfide, a water heater, or bacteria. Test before choosing treatment, because the form of the iron and whether the smell is only in the hot water change the answer." },
    ],
    sources: [
      { label: "CDC: Guidelines for Testing Well Water", url: "https://www.cdc.gov/drinking-water/safety/guidelines-for-testing-well-water.html" },
      { label: "EPA: Protect Your Home’s Water", url: "https://www.epa.gov/privatewells/protect-your-homes-water" },
      { label: "EPA: National Primary Drinking Water Regulations", url: "https://www.epa.gov/ground-water-and-drinking-water/national-primary-drinking-water-regulations" },
      { label: "EPA: Secondary Drinking Water Standards", url: "https://www.epa.gov/sdwa/secondary-drinking-water-standards-guidance-nuisance-chemicals" },
      { label: "EPA: Radon", url: "https://www.epa.gov/radon" },
      { label: "NC Division of Water Resources: radon and radionuclides in western wells, 2007", url: "https://www.ncwater.org/Reports_and_Publications/GWMS_Reports/Quality/Radon-222_and_Other_Naturally-Occurring_Radionuclides_in_Private_Drinking_Water_Wells_and_Radon_in_Indoor_Air_in_Selected_Counties_in_Western_North_Carolina,_2007.pdf" },
    ],
    related: ["pfas-in-wnc-water", "lead-pipes-older-homes", "salt-vs-salt-free"],
  },
];
