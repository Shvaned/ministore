interface ProductDetail {
  description: string;
  suitableFor: string;
  package_: string;
  manufacturer: string;
  usage: string;
  highlights: string[];
}

export const PRODUCT_DETAILS: Record<string, ProductDetail> = {
  "Composite Restorative Syringe (A2 Shade)": {
    description:
      "Premium light-cured composite restorative in a convenient syringe delivery system. Formulated for excellent handling, easy sculpting, and natural aesthetics in anterior and posterior restorations.",
    suitableFor: "Class I-V direct restorations, anterior and posterior",
    package_: "Single 4 g syringe, A2 shade",
    manufacturer: "DentalKart Professional",
    usage: "Apply in 2 mm increments, light-cure each layer for 20 seconds.",
    highlights: ["Professional Grade", "Light-Cured", "Natural Aesthetics", "Easy Sculpting"],
  },
  "Dental Amalgam Capsules (50 pc)": {
    description:
      "Pre-measured dental amalgam capsules for consistent, reliable posterior restorations. Each capsule delivers the ideal alloy-to-mercury ratio with minimal waste.",
    suitableFor: "Class I and II posterior restorations",
    package_: "Box of 50 pre-measured capsules",
    manufacturer: "DentalKart Professional",
    usage: "Triturate according to amalgamator instructions, condense within 3 minutes.",
    highlights: ["Professional Grade", "Pre-Measured", "Consistent Mix", "High Strength"],
  },
  "Glass Ionomer Cement Kit": {
    description:
      "Complete glass ionomer cement system for permanent cementation and liner applications. Provides excellent chemical adhesion to tooth structure and fluoride release.",
    suitableFor: "Cementation, liners, and bases",
    package_: "Kit with powder, liquid, mixing pad, and accessories",
    manufacturer: "DentalKart Professional",
    usage: "Mix powder and liquid according to ratio guide, apply within working time.",
    highlights: ["Professional Grade", "Fluoride Releasing", "Chemical Adhesion", "Low Solubility"],
  },
  "Light Cure Bonding Agent (5 ml)": {
    description:
      "High-performance light-cured bonding agent designed for reliable adhesion between tooth structure and composite restorative materials in direct and indirect procedures.",
    suitableFor: "Direct and indirect bonding procedures",
    package_: "5 ml bottle with applicator tip",
    manufacturer: "DentalKart Professional",
    usage: "Apply thin layer to prepared surface, light-cure for 10 seconds.",
    highlights: ["Professional Grade", "High Bond Strength", "Light-Cured", "Universal Application"],
  },
  "Endodontic Rotary Files (Assorted)": {
    description:
      "Nickel-titanium rotary files for efficient and safe root canal instrumentation. Assorted sizes cover a wide range of clinical scenarios for general endodontic practice.",
    suitableFor: "Root canal shaping and cleaning",
    package_: "Assorted pack with multiple sizes and tapers",
    manufacturer: "DentalKart Endo",
    usage: "Use with torque-controlled endomotor at recommended RPM settings.",
    highlights: ["Professional Grade", "NiTi Alloy", "Flexible", "Autoclavable"],
  },
  "Gutta Percha Points (120 pc)": {
    description:
      "Premium gutta percha points for three-dimensional obturation of root canal systems. Standardized sizes ensure consistent fit with endodontic instruments.",
    suitableFor: "Root canal obturation",
    package_: "Box of 120 points, assorted ISO sizes",
    manufacturer: "DentalKart Endo",
    usage: "Select appropriate master cone, verify tug-back before cementation.",
    highlights: ["Professional Grade", "Radiopaque", "ISO Standardized", "Biocompatible"],
  },
  "Digital Apex Locator": {
    description:
      "Accurate digital apex locator with clear LCD display and audible feedback. Compact, ergonomic design suitable for everyday endodontic practice with reliable multi-frequency technology.",
    suitableFor: "Working length determination in all root canal procedures",
    package_: "Device with lip clip, file clip, touch probe, and AAA batteries",
    manufacturer: "DentalKart Equipment",
    usage: "Connect to lip clip and file, advance file until apex signal indicates 0.0 reading.",
    highlights: ["Professional Grade", "Digital Precision", "Multi-Frequency", "Compact Design"],
  },
  "Orthodontic Metal Brackets (20 pc)": {
    description:
      "High-quality stainless steel orthodontic brackets with precision-milled slots for consistent torque expression and reliable bracket-wing design for predictable ligation.",
    suitableFor: "Fixed orthodontic treatment with MBT or Roth prescription",
    package_: "Pack of 20 brackets with mesh base",
    manufacturer: "DentalKart Ortho",
    usage: "Bond to etched enamel using orthodontic adhesive, light-cure for 20 seconds per bracket.",
    highlights: ["Professional Grade", "Stainless Steel", "Precision Milled", "Mesh Base"],
  },
  "Ortho Elastic Bands (1000 pc)": {
    description:
      "Medical-grade latex elastic bands for inter-arch traction in orthodontic treatment. Consistent force delivery across a wide range of clinical applications.",
    suitableFor: "Inter-arch elastics, Class II and III correction",
    package_: "Bag of 1000 bands, assorted sizes and forces",
    manufacturer: "DentalKart Ortho",
    usage: "Select appropriate force level, instruct patient on daily replacement.",
    highlights: ["Medical Grade", "Consistent Force", "Latex", "Assorted Sizes"],
  },
  "NiTi Archwire (Pack of 10)": {
    description:
      "Superelastic nickel-titanium archwires that deliver light, continuous forces for efficient tooth alignment with minimal patient discomfort during leveling and aligning phases.",
    suitableFor: "Initial leveling and aligning in fixed orthodontic treatment",
    package_: "Pack of 10 archwires, assorted sizes",
    manufacturer: "DentalKart Ortho",
    usage: "Engage in bracket slots and secure with ligatures or elastomeric modules.",
    highlights: ["Professional Grade", "Superelastic", "Shape Memory", "Low Friction"],
  },
  "Dental Explorer Probe (Stainless Steel)": {
    description:
      "Precision dental explorer with an ergonomic handle and a sharp, fine tip for accurate caries detection and margin examination. Manufactured from medical-grade stainless steel.",
    suitableFor: "Caries detection, margin examination, and calculus detection",
    package_: "Single instrument, individually packaged",
    manufacturer: "DentalKart Instruments",
    usage: "Sterilize before each use. Autoclavable at 134 °C.",
    highlights: ["High Precision", "Stainless Steel", "Ergonomic", "Autoclavable"],
  },
  "Extraction Forceps (Upper Molar)": {
    description:
      "Surgical-grade extraction forceps designed specifically for upper molar extractions. Serrated handles provide a secure grip, and the anatomically contoured beaks ensure controlled force delivery.",
    suitableFor: "Upper molar extractions, left and right",
    package_: "Single forceps, individually packaged",
    manufacturer: "DentalKart Instruments",
    usage: "Engage furcation area, apply controlled apical and buccal force.",
    highlights: ["Surgical Grade", "Stainless Steel", "Anatomically Contoured", "Autoclavable"],
  },
  "Autoclave Sterilization Pouches (200 pc)": {
    description:
      "Medical-grade sterilization pouches with integrated chemical indicators for reliable steam and chemical autoclave sterilization. Meets infection control standards.",
    suitableFor: "Instrument sterilization and storage",
    package_: "Box of 200 pouches, assorted sizes",
    manufacturer: "DentalKart Disposables",
    usage: "Place instruments inside, seal, and process in autoclave per manufacturer guidelines.",
    highlights: ["Medical Grade", "Chemical Indicator", "Sterile", "Assorted Sizes"],
  },
  "Nitrile Examination Gloves (Box of 100)": {
    description:
      "Powder-free nitrile examination gloves providing superior barrier protection and tactile sensitivity. Textured fingertips ensure a secure grip on instruments.",
    suitableFor: "Routine clinical examination and procedures",
    package_: "Box of 100 gloves, assorted sizes",
    manufacturer: "DentalKart Disposables",
    usage: "Select appropriate size, don before patient contact, dispose after single use.",
    highlights: ["Medical Grade", "Powder-Free", "Textured Grip", "Single Use"],
  },
  "Surgical Face Masks (50 pc)": {
    description:
      "Three-ply surgical face masks with high bacterial filtration efficiency. Comfortable elastic ear loops and adjustable nose clip for a secure fit during clinical procedures.",
    suitableFor: "Infection control during all clinical procedures",
    package_: "Box of 50 masks",
    manufacturer: "DentalKart Disposables",
    usage: "Secure loops behind ears, mold nose clip, dispose after single use.",
    highlights: ["Medical Grade", "3-Ply Protection", "Comfortable Fit", "Single Use"],
  },
  "Dental LED Curing Light": {
    description:
      "High-intensity LED curing light with multiple curing modes and a slim ergonomic handpiece. Delivers consistent output for reliable polymerization of light-cured dental materials.",
    suitableFor: "Curing light-cured composites, bonding agents, and sealants",
    package_: "Device with handpiece, charging base, and light guide",
    manufacturer: "DentalKart Equipment",
    usage: "Position light guide within 2 mm of restoration, cure per material instructions.",
    highlights: ["Professional Grade", "High Intensity", "Multiple Modes", "Ergonomic"],
  },
  "Ultrasonic Scaler Tips (Set of 5)": {
    description:
      "Precision-engineered ultrasonic scaler tips compatible with major ultrasonic scaling units. Assorted designs for supra and subgingival scaling across all quadrants.",
    suitableFor: "Supra and subgingival scaling and prophylaxis",
    package_: "Set of 5 tips with storage cassette",
    manufacturer: "DentalKart Equipment",
    usage: "Insert into ultrasonic handpiece, adjust power setting, use light sweeping motions.",
    highlights: ["Professional Grade", "Universal Fit", "Autoclavable", "Storage Cassette"],
  },
  "Alginate Impression Material (450 g)": {
    description:
      "Fast-setting alginate impression material with excellent dimensional stability and smooth surface reproduction. Pleasant mint flavour improves patient comfort during tray seating.",
    suitableFor: "Study models, opposing models, preliminary impressions",
    package_: "450 g container with measuring scoop",
    manufacturer: "DentalKart Professional",
    usage: "Mix powder with water per ratio, load impression tray, seat within working time.",
    highlights: ["Professional Grade", "Fast Setting", "Mint Flavour", "Dimensional Stability"],
  },
  "Disposable Saliva Ejectors (100 pc)": {
    description:
      "Flexible, kink-resistant saliva ejectors with a soft, comfortable tip for continuous intraoral suction. Compatible with standard high-volume evacuation systems.",
    suitableFor: "Continuous saliva removal during all clinical procedures",
    package_: "Box of 100 ejectors",
    manufacturer: "DentalKart Disposables",
    usage: "Connect to HVE system, position intraorally, dispose after single use.",
    highlights: ["Medical Grade", "Kink-Resistant", "Soft Tip", "Single Use"],
  },
  "Prophylaxis Paste - Mint (200 g)": {
    description:
      "Fine-grit prophylaxis paste with refreshing mint flavour for effective stain removal and surface polishing. RDA-balanced formulation is safe for enamel and dentin.",
    suitableFor: "Routine prophylaxis and stain removal",
    package_: "200 g jar",
    manufacturer: "DentalKart Disposables",
    usage: "Apply small amount to prophy cup or brush, polish at low speed with light pressure.",
    highlights: ["Professional Grade", "Fine Grit", "Mint Flavour", "Enamel Safe"],
  },
};

export function getProductDetail(productName: string): ProductDetail {
  return (
    PRODUCT_DETAILS[productName] ?? {
      description:
        "Professional dental supply manufactured to meet clinical standards for reliable everyday use.",
      suitableFor: "General dentistry",
      package_: "Standard packaging",
      manufacturer: "DentalKart",
      usage: "Use according to standard clinical protocols.",
      highlights: ["Professional Grade", "Clinic Ready"],
    }
  );
}

export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  Restoratives:
    "High-quality restorative materials for everyday clinical procedures including fillings, bonding, and cementation.",
  Endodontics:
    "Essential endodontic supplies for root canal treatments and pulp therapy procedures.",
  Orthodontics:
    "Orthodontic appliances and accessories for alignment and malocclusion correction.",
  Equipment:
    "Professional-grade dental equipment designed for reliability in busy clinical settings.",
  Instruments:
    "Precision dental instruments manufactured from high-grade stainless steel for durability.",
  Disposables:
    "Single-use disposable products that meet infection control standards for modern dental practices.",
};

export function getProductSuitability(category: string): string {
  const map: Record<string, string> = {
    Restoratives: "General Dentistry, Restorative Dentistry",
    Endodontics: "Endodontics, General Dentistry",
    Orthodontics: "Orthodontics, Pediatric Dentistry",
    Equipment: "All Dental Specialties",
    Instruments: "General Dentistry, Oral Surgery",
    Disposables: "All Dental Specialties",
  };
  return map[category] ?? "General Dentistry";
}
