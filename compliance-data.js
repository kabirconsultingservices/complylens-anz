window.COMPLIANCE_DATA = {
  meta: {
    reviewedOn: "2026-05-12",
    reviewTimezone: "Australia/Sydney",
    version: "0.1.0",
    disclaimer:
      "This app gives product compliance triage, not legal advice or regulator approval. Confirm current requirements with the regulator or a qualified compliance professional before supply."
  },
  profiles: [
    {
      id: "general-consumer",
      title: "General consumer product",
      summary: "Baseline consumer product safety obligations for goods supplied in Australia or New Zealand.",
      keywords: ["product", "consumer", "retail", "item", "goods"],
      flags: {},
      warning:
        "Check for mandatory standards, bans, unsafe goods notices, recalls and category-specific regulators. A product may trigger more than one regime.",
      markets: {
        AU: {
          testing: [
            "Screen the product against ACCC mandatory standards and bans before supply.",
            "Keep sourcing, design, quality and safety evidence, including supplier test reports where relevant.",
            "Assess foreseeable use and misuse, including child access and chemical, battery, electrical, choking, burn and entrapment risks."
          ],
          certification: [
            "No single general Australian product approval applies to all consumer goods.",
            "Use category-specific certification where required, such as EESS, gas, therapeutic goods, WELS or mandatory product standards.",
            "Do not rely on overseas marks alone where Australian rules require local evidence or labelling."
          ],
          registration: [
            "Registration depends on product category. Examples include EESS, ARTG, AICIS, WELS and gas certification databases.",
            "Maintain supplier identity, traceability and recall-ready records.",
            "Confirm state and territory obligations where applicable."
          ],
          sources: [
            ["ACCC product safety rules", "https://www.productsafety.gov.au/business/understand-product-safety-rules"],
            ["ACCC mandatory standards", "https://www.productsafety.gov.au/business/understand-product-safety-rules/product-safety-standards-and-how-to-comply"],
            ["ACCC product bans", "https://www.productsafety.gov.au/business/understand-product-safety-rules/product-bans-and-how-to-comply"]
          ]
        },
        NZ: {
          testing: [
            "Check New Zealand mandatory product safety standards, consumer information standards and unsafe goods notices.",
            "Ask for and keep evidence of safety tests or certificates where a standard applies.",
            "Assess general safety under consumer law, including foreseeable use and how the product is marketed."
          ],
          certification: [
            "New Zealand does not provide a blanket pre-sale approval for all consumer products.",
            "Use category-specific certification where required, such as WorkSafe electrical/gas, RSM radio/EMC, EPA hazardous substances or Medsafe medical devices.",
            "Imported goods may be checked at the border where a mandated product safety standard applies."
          ],
          registration: [
            "Registration depends on product category. Examples include WAND for medical devices, GASD for gas appliances and RSM supplier records.",
            "Keep traceability and product safety records for audit and recall purposes.",
            "Check current unsafe goods notices before sale."
          ],
          sources: [
            ["Product Safety NZ business requirements", "https://www.productsafety.govt.nz/for-business/requirements-for-all-businesses/"],
            ["Commerce Commission product standards", "https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/"],
            ["Product Safety NZ mandatory standards", "https://www.productsafety.govt.nz/for-businesses/making-sure-products-are-safe/mandatory-product-safety-standards/"]
          ]
        }
      }
    },
    {
      id: "electrical-household",
      title: "Electrical or electronic equipment",
      summary: "Mains-connected or household/personal electrical equipment, including chargers, appliances, power supplies and electronic devices.",
      keywords: ["charger", "adapter", "power supply", "appliance", "toaster", "kettle", "lamp", "fan", "heater", "vacuum", "dishwasher", "washing machine", "dryer", "electrical", "electronic", "plug", "230v", "240v", "mains", "cable", "extension lead", "power board"],
      flags: { electrical: 35 },
      warning:
        "Electrical products often trigger overlapping safety, EMC, radio, energy or water rules. Determine the exact product standard and risk class.",
      markets: {
        AU: {
          testing: [
            "Determine if the product is EESS in-scope: low voltage, household/personal/similar use, generally above 50 V AC or 120 V DC and below 1000 V AC or 1500 V DC.",
            "Identify EESS risk level 1, 2 or 3. Hold evidence that the equipment is electrically safe and complies with the relevant AS/NZS standard.",
            "For level 2, keep a compliance folder. For level 3, obtain a current Certificate of Conformity from a recognised certifier."
          ],
          certification: [
            "Level 1 requires evidence of compliance; certificate is voluntary.",
            "Level 2 requires evidence and registration; Certificate of Suitability may be used but is not mandatory.",
            "Level 3 requires a Certificate of Conformity and registration before supply."
          ],
          registration: [
            "Responsible Supplier must be registered on the EESS database.",
            "Level 2 and level 3 equipment registration is mandatory. Level 1 equipment registration is voluntary.",
            "Apply the Regulatory Compliance Mark after completing applicable safety and ACMA steps."
          ],
          sources: [
            ["EESS in-scope definition", "https://www.eess.gov.au/equipment/risk-level-definition/"],
            ["EESS responsible supplier", "https://www.eess.gov.au/registration/registration-responsible-supplier/"],
            ["EESS equipment registration", "https://www.eess.gov.au/registration/registration-in-scope-electrical-equipment/"]
          ]
        },
        NZ: {
          testing: [
            "All electrical products must be safe and generally supported by recognised test reports to the relevant NZS or AS/NZS standards.",
            "Medium-risk declared articles require a Supplier Declaration of Conformity with supporting test report or certificate.",
            "High-risk declared articles require WorkSafe approval, recognised certification or accepted EESS registration."
          ],
          certification: [
            "High-risk declared articles need formal approval or recognised certification before supply.",
            "Medium-risk declared articles need an SDoC. Some EESS-compliant and registered products may satisfy New Zealand requirements.",
            "Domestic products must be suitable for New Zealand mains supply, frequency, plug, markings and English instructions."
          ],
          registration: [
            "Check WorkSafe high and medium risk lists. Keep SDoC and evidence available for Energy Safety requests.",
            "If relying on EESS, ensure the New Zealand manufacturer/importer is listed as responsible or affiliated supplier for the product.",
            "Radio or EMC aspects may also require RSM compliance documentation and labelling."
          ],
          sources: [
            ["WorkSafe electrical safety compliance", "https://www.worksafe.govt.nz/topic-and-industry/electricity/appliances-and-fittings/core-requirements/"],
            ["WorkSafe SDoC", "https://www.worksafe.govt.nz/topic-and-industry/electricity/appliances-and-fittings/high-and-medium-risk-products/medium-risk-product-list/supplier-declaration-of-conformity/"],
            ["WorkSafe high and medium risk products", "https://www.worksafe.govt.nz/topic-and-industry/electricity/appliances-and-fittings/high-and-medium-risk-products/"]
          ]
        }
      }
    },
    {
      id: "radio-emc",
      title: "Wireless, radio, EMC or telecommunications equipment",
      summary: "Products that intentionally transmit radio signals, connect to telecom networks, or may create electromagnetic interference.",
      keywords: ["wireless", "wifi", "wi-fi", "bluetooth", "radio", "transmitter", "router", "modem", "phone", "mobile", "cellular", "lte", "5g", "4g", "baby monitor", "remote control", "telecommunications", "antenna", "gps", "rfid", "nfc", "emc"],
      flags: { wireless: 40, electrical: 12 },
      warning:
        "Wireless products usually need radio, EMC and EME checks, plus electrical safety if powered from mains or supplied with a charger.",
      markets: {
        AU: {
          testing: [
            "Identify applicable ACMA rules: EMC, radiocommunications, EME and telecommunications where relevant.",
            "Use test reports or documents allowed by the applicable compliance level. Some equipment requires accredited testing.",
            "Check Australian frequency permissions and prohibited devices. Overseas settings may be illegal in Australia."
          ],
          certification: [
            "Complete and keep an ACMA Declaration of Conformity before labelling where required.",
            "Keep product description, test report, DoC, customer guide and change records in English.",
            "Do not rely on CE, FCC or other overseas marks as a substitute for Australian compliance."
          ],
          registration: [
            "Register as a responsible supplier on the national database where ACMA labelling rules require it.",
            "Apply the RCM or allowed electronic/QR compliance label only after compliance steps are complete.",
            "EESS registration may also be required for the electrical safety side of the same product."
          ],
          sources: [
            ["ACMA supplier obligations", "https://www.acma.gov.au/know-what-you-must-do"],
            ["ACMA show compliance", "https://www.acma.gov.au/step-2-show-your-product-complies"],
            ["ACMA label product", "https://www.acma.gov.au/step-5-label-your-product"]
          ]
        },
        NZ: {
          testing: [
            "Assign the product to the relevant RSM level of conformity for radio and EMC.",
            "Keep test reports or other documented evidence for the applicable standard.",
            "Check frequency use, prohibited equipment and product-specific radio standards before supply."
          ],
          certification: [
            "Complete a Supplier Declaration of Conformity for radio products and higher-level EMC products.",
            "The person signing must have seen evidence supporting compliance.",
            "Electrical safety SDoC or approval may also apply if the product is mains powered."
          ],
          registration: [
            "Keep compliance documentation for every product and for five years after stopping supply.",
            "Apply the recognised New Zealand compliance mark, commonly R-NZ for radio products or RCM where recognised.",
            "Keep supplier and product documents available for RSM audits."
          ],
          sources: [
            ["RSM SDoC", "https://www.rsm.govt.nz/business-individuals/supplier-compliance/steps/step-4"],
            ["RSM product documentation", "https://www.rsm.govt.nz/business-individuals/supplier-compliance/steps/step-5-product-documentation"],
            ["RSM buying compliant products", "https://www.rsm.govt.nz/business-individuals/buying-electrical-and-electronic-products-in-new-zealand/what-to-look-for-when-youre-buying-a-product"]
          ]
        }
      }
    },
    {
      id: "button-battery",
      title: "Button or coin battery product",
      summary: "Button batteries, coin batteries, and consumer products that contain them.",
      keywords: ["button battery", "coin battery", "cr2032", "lr44", "battery compartment", "watch battery", "remote", "key finder", "tea light", "hearing aid battery"],
      flags: { buttonBattery: 45, childProduct: 12 },
      warning:
        "Button battery rules can apply even when the battery is supplied inside another product or accessory.",
      markets: {
        AU: {
          testing: [
            "Check the four Australian mandatory safety and information standards for button/coin batteries and products containing them.",
            "Test secure battery compartments, packaging and warning information according to the applicable standard.",
            "For toys for children up to and including 36 months, also check the toy battery-compartment requirements."
          ],
          certification: [
            "No single product registration replaces compliance with the mandatory standards.",
            "Keep technical evidence showing compartment security, battery packaging and warnings comply.",
            "Confirm whether other regimes also apply, such as electrical safety, toys or cosmetics."
          ],
          registration: [
            "Registration is not generally the core obligation for button battery standards; compliance evidence and warnings are.",
            "Maintain supplier and batch traceability for recall readiness.",
            "Do not supply non-compliant consumer goods containing button or coin batteries."
          ],
          sources: [
            ["ACCC button battery standards", "https://www.productsafety.gov.au/business/search-mandatory-standards/button-and-coin-batteries-mandatory-standards"],
            ["ACCC toys with batteries", "https://www.productsafety.gov.au/business/search-mandatory-standards/toys-for-children-up-to-and-including-36-months-of-age-mandatory-standard"]
          ]
        },
        NZ: {
          testing: [
            "Check whether the product is covered by a mandatory product safety standard or an unsafe goods notice.",
            "Assess battery access, choking, ingestion and child appeal risks under general product safety duties.",
            "If the item is electrical or radio equipment, apply WorkSafe or RSM compliance steps as well."
          ],
          certification: [
            "No general button battery registration regime was identified in the New Zealand baseline sources.",
            "Use product-specific certificates or lab testing where the product class has a mandatory standard.",
            "Keep safety evidence from the supplier and your own risk assessment."
          ],
          registration: [
            "Check unsafe goods notices before sale and maintain recall-ready traceability.",
            "If the product is a toy, child product, electrical device or wireless device, follow those category registration/documentation rules.",
            "Keep documentation available for Commerce Commission or relevant regulator enquiries."
          ],
          sources: [
            ["Product Safety NZ requirements", "https://www.productsafety.govt.nz/for-business/requirements-for-all-businesses/"],
            ["Commerce Commission product safety standards", "https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/"]
          ]
        }
      }
    },
    {
      id: "toy-child",
      title: "Toy or child-use product",
      summary: "Toys and products marketed to infants or children, especially toys for children up to and including 36 months.",
      keywords: ["toy", "rattle", "teether", "doll", "plush", "blocks", "stacking", "baby", "infant", "toddler", "child", "children", "kids", "cot", "walker", "dummy", "pacifier", "pram", "stroller", "puzzle"],
      flags: { childProduct: 38, buttonBattery: 10 },
      warning:
        "Age grading and marketing matter. A toy labelled for older children may still be treated as suitable for under 36 months if commonly recognised that way.",
      markets: {
        AU: {
          testing: [
            "For toys for children up to and including 36 months, test design, construction and small parts under the mandatory standard.",
            "Check whether the product also triggers button battery, baby product, cot, pram, stroller, dummy or other mandatory standards.",
            "Use specialist testing laboratories and keep reports covering the precise model and variants supplied."
          ],
          certification: [
            "Mandatory toy compliance is based on meeting specified parts of recognised standards, not pre-approval by ACCC.",
            "Electric toys must also address the referenced electric toy safety requirements.",
            "Children's products with electronics, wireless or chargers may also need EESS and ACMA evidence."
          ],
          registration: [
            "No general ACCC toy registration is required, but non-compliant supply can lead to penalties and recalls.",
            "Keep supplier declarations, test reports, age grading rationale, labels and warnings.",
            "Register only where another regime applies, such as EESS, ACMA or therapeutic goods."
          ],
          sources: [
            ["ACCC toys under 36 months", "https://www.productsafety.gov.au/business/search-mandatory-standards/toys-for-children-up-to-and-including-36-months-of-age-mandatory-standard"],
            ["ACCC product standards", "https://www.productsafety.gov.au/business/understand-product-safety-rules/product-safety-standards-and-how-to-comply"]
          ]
        },
        NZ: {
          testing: [
            "Check New Zealand product safety standards for children's toys, baby walkers, cots, nightwear, lighters and other child-accessible goods.",
            "Ask for certificates or test evidence and consider carrying out your own testing where risk is significant.",
            "Check unsafe goods notices, including lead in children's toys and small high-powered magnets."
          ],
          certification: [
            "Mandatory product safety standards are enforced under the Fair Trading Act; compliance evidence is the key control.",
            "Use recognised standards and testing specified in the relevant regulation or Commerce Commission guidance.",
            "Products that are electrical, radio or chemical may trigger additional certification."
          ],
          registration: [
            "No single toy registration regime applies. Keep evidence and traceability for Commerce Commission, Customs and recall purposes.",
            "Do not import or sell goods covered by an unsafe goods notice.",
            "Maintain supplier details and product batch/version records."
          ],
          sources: [
            ["Commerce Commission product safety standards", "https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/"],
            ["Product Safety NZ unsafe goods", "https://www.productsafety.govt.nz/for-consumers/using-products-safely/high-powered-magnets-product-safety"],
            ["Product Safety NZ mandatory standards", "https://www.productsafety.govt.nz/for-businesses/making-sure-products-are-safe/mandatory-product-safety-standards/"]
          ]
        }
      }
    },
    {
      id: "cosmetic-chemical",
      title: "Cosmetic, soap, skincare or formulated chemical product",
      summary: "Cosmetics, toiletries, soaps, skincare, perfumes, hair dye, deodorants, bath products and similar chemical formulations.",
      keywords: ["cosmetic", "soap", "shampoo", "conditioner", "moisturiser", "moisturizer", "lotion", "cream", "perfume", "fragrance", "makeup", "make-up", "lipstick", "mascara", "deodorant", "toothpaste", "hand sanitiser", "sanitizer", "hair dye", "bath bomb", "chemical", "cleaner", "paint", "glue", "resin"],
      flags: { cosmetic: 38, hazardous: 20 },
      warning:
        "Cosmetic, therapeutic and hazardous substance boundaries depend on ingredients, claims and intended use.",
      markets: {
        AU: {
          testing: [
            "Check whether ingredients are industrial chemicals and authorised under AICIS categories.",
            "Check cosmetic ingredient labelling requirements and any product-specific mandatory standards.",
            "If therapeutic claims are made, or the product is a medicine, medical device or therapeutic sunscreen, assess TGA requirements."
          ],
          certification: [
            "AICIS registers the business introducing industrial chemicals, not each finished cosmetic product.",
            "If an ingredient requires assessment, obtain the relevant AICIS assessment authorisation before introduction.",
            "For alcohol hand sanitiser or therapeutic products, additional labelling and TGA rules may apply."
          ],
          registration: [
            "Importers or manufacturers introducing industrial chemicals for commercial purposes must register with AICIS before introduction.",
            "Submit annual declarations and keep introduction records for five years.",
            "Cosmetics must provide ingredient information at point of sale according to the ACCC information standard."
          ],
          sources: [
            ["AICIS cosmetics", "https://www.industrialchemicals.gov.au/cosmetics-and-soap/personal-care-skincare-make-and-other-cosmetic-products"],
            ["AICIS registration", "https://www.industrialchemicals.gov.au/business/registration-hub/how-register"],
            ["ACCC cosmetics labelling", "https://www.productsafety.gov.au/standards/cosmetics-ingredients-labelling"]
          ]
        },
        NZ: {
          testing: [
            "Check whether the product contains hazardous substances and fits the Cosmetic Products Group Standard.",
            "Screen ingredients against prohibited and restricted ingredient schedules and relevant EPA notices.",
            "Keep Safety Data Sheets, hazard classifications and batch/product evidence."
          ],
          certification: [
            "Assign hazardous substances to the correct group standard or obtain an approval where required.",
            "Follow EPA labelling, packaging and SDS notices, plus Cosmetic Products Group Standard labelling rules.",
            "Therapeutic or medical claims may move the product into Medsafe or other health regulation."
          ],
          registration: [
            "Keep records of group standard assignment and product compliance.",
            "From 1 January 2026, updated cosmetics rules apply, with further staged changes through 2029.",
            "Maintain New Zealand importer/manufacturer contact details and batch code information on labels."
          ],
          sources: [
            ["EPA cosmetics", "https://www.epa.govt.nz/hazardous-substances/rules-notices-and-how-to-comply/specific-substance-guidance/cosmetics/"],
            ["EPA updated cosmetics rules", "https://www.epa.govt.nz/hazardous-substances/rules-notices-and-how-to-comply/specific-substance-guidance/cosmetics/updated-rules-for-cosmetics/"],
            ["EPA group standards", "https://www.epa.govt.nz/industry-areas/hazardous-substances/group-standards/assign-your-product-to-a-group-standard"]
          ]
        }
      }
    },
    {
      id: "sunscreen",
      title: "Sunscreen or SPF product",
      summary: "Primary sunscreens, SPF skincare, SPF insect repellent and similar sun protection products.",
      keywords: ["sunscreen", "sun screen", "spf", "sunblock", "uv protection", "broad spectrum", "sun protection", "zinc cream", "insect repellent spf"],
      flags: { cosmetic: 22, therapeutic: 22 },
      warning:
        "In Australia, sunscreen status depends on primary purpose, SPF, claims, ingredients and pack presentation. In New Zealand, sunscreen has a mandatory product safety standard.",
      markets: {
        AU: {
          testing: [
            "Classify as therapeutic sunscreen or excluded cosmetic secondary sunscreen.",
            "Therapeutic sunscreens must meet TGA testing, labelling, permitted ingredient and manufacturing requirements.",
            "Excluded cosmetic sunscreens still need to meet applicable sunscreen testing and labelling requirements, plus AICIS and cosmetics labelling obligations."
          ],
          certification: [
            "Therapeutic sunscreens are generally listed medicines and need ARTG inclusion with an AUST L number before supply.",
            "Products using non-permitted ingredients or indications may need ARTG registration and TGA evaluation.",
            "The sponsor must certify compliance with safety, quality and efficacy requirements."
          ],
          registration: [
            "Therapeutic sunscreens must be included in the ARTG before legal supply unless an exemption applies.",
            "Applications are made through TGA Business Services. AICIS business registration may also apply for ingredients.",
            "Keep SPF evidence and claims substantiation at the time of ARTG inclusion and supply."
          ],
          sources: [
            ["TGA sunscreen regulation", "https://www.tga.gov.au/products/medicines/sunscreens/sunscreen-regulation-australia"],
            ["TGA therapeutic sunscreens", "https://www.tga.gov.au/products/medicines/therapeutic-sunscreens"],
            ["TGA sunscreen labels", "https://www.tga.gov.au/products/medicines/sunscreens/interpreting-sunscreen-labels"]
          ]
        },
        NZ: {
          testing: [
            "Independently test sunscreen products to AS/NZS 2604:2012 before supply.",
            "Confirm labelled SPF, use instructions and any sunscreen product type-specific marking requirements.",
            "Check EPA cosmetics rules for ingredients and hazardous substance requirements."
          ],
          certification: [
            "Compliance is required under the Sunscreen (Product Safety Standard) Act 2022 and Fair Trading Act enforcement.",
            "Keep independent test evidence and label review evidence for each product and claim.",
            "Therapeutic or medical claims may also require health regulatory advice."
          ],
          registration: [
            "No general pre-market sunscreen register is identified in the baseline sources, but suppliers must comply before supply.",
            "Keep supplier, batch, test report and label records.",
            "Ensure importer/manufacturer details and any EPA cosmetics obligations are met."
          ],
          sources: [
            ["Commerce Commission sunscreen", "https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/sunscreen"],
            ["Product Safety NZ sunscreen standard", "https://www.productsafety.govt.nz/for-businesses/making-sure-products-are-safe/mandatory-product-safety-standards/sunscreen-standard"],
            ["EPA cosmetics", "https://www.epa.govt.nz/hazardous-substances/rules-notices-and-how-to-comply/specific-substance-guidance/cosmetics/"]
          ]
        }
      }
    },
    {
      id: "medical-therapeutic",
      title: "Medical device, medicine or therapeutic good",
      summary: "Products with therapeutic purpose or health claims, including medical devices, diagnostic tests, medicines, supplements and health software.",
      keywords: ["medical", "therapeutic", "medicine", "tablet", "capsule", "supplement", "vitamin", "bandage", "glove", "syringe", "blood pressure", "thermometer", "pregnancy test", "diagnostic", "ivd", "x-ray", "treatment", "prevention", "monitoring", "health claim", "cure", "disease"],
      flags: { therapeutic: 42 },
      warning:
        "Regulatory status turns on intended purpose, claims, ingredients, software function and risk classification.",
      markets: {
        AU: {
          testing: [
            "Determine if the product is a therapeutic good, medicine, biological, medical device or IVD.",
            "Medical devices must meet Essential Principles and appropriate conformity assessment for their risk class.",
            "Medicines must meet quality, safety and efficacy requirements for listed or registered pathways."
          ],
          certification: [
            "Medical devices generally need ARTG inclusion unless exempt, excluded or otherwise authorised.",
            "Listed medicines are self-certified within permitted ingredients and indications; registered medicines are evaluated.",
            "Sponsors are responsible for maintaining evidence, post-market obligations, advertising compliance and manufacturer requirements."
          ],
          registration: [
            "Therapeutic goods generally must be entered in the ARTG before supply, import or export in Australia unless exempt.",
            "Each ARTG entry belongs to a sponsor; another sponsor's ARTG entry does not automatically authorise your supply.",
            "Check special access, clinical trial, personal importation and exemption pathways only where relevant."
          ],
          sources: [
            ["TGA supplying therapeutic goods", "https://www.tga.gov.au/overview-supplying-therapeutic-goods-australia"],
            ["TGA medical devices", "https://www.tga.gov.au/products/medical-devices"],
            ["TGA ARTG", "https://www.tga.gov.au/products/regulations-all-products/about-australian-register-therapeutic-goods-artg"]
          ]
        },
        NZ: {
          testing: [
            "Determine if the product is a medicine, medical device, therapeutic product or other health-related good.",
            "For medical devices, keep safety, performance, intended purpose and manufacturer evidence.",
            "Check whether electrical, radio, hazardous substance or consumer product rules also apply."
          ],
          certification: [
            "New Zealand WAND notification is not an approval of quality, safety, efficacy or performance.",
            "Sponsors/importers/manufacturers remain responsible for compliance and post-market safety.",
            "Medicines and controlled therapeutic claims may require separate Medsafe pathways and legal advice."
          ],
          registration: [
            "Importers, exporters and New Zealand manufacturers must notify medical devices to the WAND database.",
            "Maintain sponsor and product records so Medsafe can identify suppliers if a safety issue arises.",
            "Check current medicine and therapeutic product requirements before supply."
          ],
          sources: [
            ["Medsafe WAND database", "https://www.medsafe.govt.nz/regulatory/devicesnew/3-2Explanation.asp"],
            ["Product Safety NZ business requirements", "https://www.productsafety.govt.nz/for-business/requirements-for-all-businesses/"]
          ]
        }
      }
    },
    {
      id: "food",
      title: "Food or drink",
      summary: "Packaged food, beverages, ingredients, supplements sold as foods and food for special medical purposes.",
      keywords: ["food", "drink", "beverage", "snack", "chocolate", "sauce", "meal", "ingredient", "nutrition", "allergen", "protein powder", "tea", "coffee", "honey", "jam", "baby food"],
      flags: { food: 40 },
      warning:
        "Food requirements can include local food business licensing, food safety plans, import controls, labelling, claims and recalls.",
      markets: {
        AU: {
          testing: [
            "Apply the Australia New Zealand Food Standards Code for composition, additives, contaminants, labelling and claims.",
            "Check allergen declarations, nutrition information, ingredient lists, date marks, warning statements and country of origin where relevant.",
            "If making therapeutic claims or supplying food for special medical purposes, check TGA and FSANZ boundary requirements."
          ],
          certification: [
            "FSANZ sets the Code; state and territory food agencies enforce many food safety and labelling requirements.",
            "Use laboratory testing where needed to substantiate nutrition, allergen, contaminant, microbiological or claim information.",
            "Food importers may need to meet Australian border and inspection requirements."
          ],
          registration: [
            "Food business licensing or notification is generally handled by state, territory or local authorities.",
            "Keep supplier and batch traceability and a recall system if manufacturing, importing or wholesaling food.",
            "Therapeutic goods or novel foods may need separate authorisation."
          ],
          sources: [
            ["FSANZ labelling", "https://www.foodstandards.gov.au/business/labelling"],
            ["FSANZ allergens", "https://www.foodstandards.gov.au/consumer/foodallergies"],
            ["FSANZ traceability", "https://www.foodstandards.gov.au/business/food-safety/food-traceability"]
          ]
        },
        NZ: {
          testing: [
            "Apply the Australia New Zealand Food Standards Code for food labelling and composition.",
            "Check allergen declarations, claims, nutrition panels and warning/advisory statements.",
            "Substantiate food safety controls and traceability through the relevant New Zealand food business regime."
          ],
          certification: [
            "MPI and local authorities enforce New Zealand food requirements alongside the FSANZ Code.",
            "Use lab testing where needed for nutrition, allergens, microbiology, contaminants and claims.",
            "Health or therapeutic claims may trigger medicines or therapeutic goods advice."
          ],
          registration: [
            "Food businesses may need registration under New Zealand food laws depending on activity and risk.",
            "Keep recall-ready traceability and supplier records.",
            "Novel foods, imported foods and special-purpose foods may require additional checks."
          ],
          sources: [
            ["FSANZ labelling", "https://www.foodstandards.gov.au/business/labelling"],
            ["FSANZ traceability", "https://www.foodstandards.gov.au/business/food-safety/food-traceability"],
            ["FSANZ food for special medical purposes", "https://www.foodstandards.gov.au/consumer/nutrition/foodspecial"]
          ]
        }
      }
    },
    {
      id: "gas-appliance",
      title: "Gas appliance or fitting",
      summary: "Gas heaters, cookers, barbecues, burners, LPG appliances and other gas appliances or specified fittings.",
      keywords: ["gas", "lpg", "propane", "butane", "heater", "barbecue", "bbq", "cooker", "burner", "gasmate", "camping stove", "portable stove", "water heater", "boiler"],
      flags: { gas: 45 },
      warning:
        "Gas appliances must be safe, certified and suitable for the target gas type, pressure, electrical supply and market.",
      markets: {
        AU: {
          testing: [
            "Test gas appliance safety through competent laboratories to the required standards.",
            "Confirm the appliance is certified for use in Australia before advertising or supply.",
            "Check data plate, certification number, gas type, model, serial/date and gas consumption."
          ],
          certification: [
            "Domestic and light commercial gas appliance acceptance is generally through certification by recognised certification bodies.",
            "Second-hand gas appliances must have been previously certified and be in proper repair before resale.",
            "Some jurisdictions may directly accept individual appliances after application and testing."
          ],
          registration: [
            "Check certification details in the GTRC National Database of Certified Gas Appliances and Components where available.",
            "Follow state and territory gas technical regulator requirements.",
            "Keep certification body records and supplier traceability."
          ],
          sources: [
            ["GTRC gas appliance certification", "https://www.gtrc.gov.au/"],
            ["GTRC gas industry", "https://gtrc.gov.au/gas-industry/"],
            ["GTRC links", "https://www.gtrc.gov.au/gtrc-links/"]
          ]
        },
        NZ: {
          testing: [
            "Gas appliances and specified fittings must be certified by a recognised certification body or regime before sale.",
            "Check current Gas (Safety and Measurement) Regulations, including transition dates for amended rules.",
            "Confirm gas group, electrical supply, marking and safety requirements for New Zealand."
          ],
          certification: [
            "Importer or New Zealand manufacturer must make a Supplier Declaration of Compliance before supply where required.",
            "SDoC is a supplier statement, not WorkSafe approval. Sellers and installers still need to ensure the appliance is safe.",
            "Appliances imported after transition dates may need to comply with amended certification requirements."
          ],
          registration: [
            "Suppliers must register on the Gas Appliance Supplier Declaration database before supplying or offering appliances covered by GASD requirements.",
            "Lodge SDoC with full certification details and copy of certification where required.",
            "Keep records available for WorkSafe and installer checks."
          ],
          sources: [
            ["WorkSafe gas certification", "https://www.worksafe.govt.nz/topic-and-industry/gas/gas-appliances-and-fittings/certification-regime/"],
            ["WorkSafe GASD database", "https://www.worksafe.govt.nz/topic-and-industry/gas/gas-appliances-and-fittings/supplier-declaration-compliance-database/"],
            ["GASD portal", "https://portal.worksafe.govt.nz/gasd/"]
          ]
        }
      }
    },
    {
      id: "water-wels",
      title: "Water fixture or water-using appliance",
      summary: "Showers, taps, flow controllers, toilets, urinals, dishwashers, clothes washers and water-drying washer-dryers.",
      keywords: ["shower", "tap", "faucet", "flow controller", "toilet", "lavatory", "urinal", "dishwasher", "washing machine", "washer dryer", "water rating", "wels"],
      flags: { water: 42, electrical: 8 },
      warning:
        "WELS can overlap with WaterMark plumbing certification, electrical safety, energy labelling and product safety requirements.",
      markets: {
        AU: {
          testing: [
            "Test regulated products for water efficiency and performance before registration.",
            "Testing must be at an accredited laboratory and meet the relevant Australian Standard requirements.",
            "For plumbing products, obtain WaterMark certification where applicable."
          ],
          certification: [
            "WaterMark certification is required for some showers, toilets, taps, urinals and flow controllers before WELS registration.",
            "Keep WELS test reports, product photos and manufacturer permission if you are not the manufacturer.",
            "Electrical appliances such as dishwashers and washing machines may also need EESS, ACMA and energy obligations."
          ],
          registration: [
            "Regulated products must be registered under WELS before they are sold or offered for supply in Australia.",
            "Everyone in the supply chain must ensure regulated products are registered and labelled correctly.",
            "Display correct water efficiency information in stores, online, packaging and marketing material."
          ],
          sources: [
            ["WELS register products", "https://www.waterrating.gov.au/industry/register"],
            ["WELS how to register", "https://www.waterrating.gov.au/industry/register/how"],
            ["WELS testing", "https://www.waterrating.gov.au/industry/test"]
          ]
        },
        NZ: {
          testing: [
            "Check whether the product must meet plumbing, building, electrical or water efficiency requirements in New Zealand.",
            "For electrical water appliances, apply WorkSafe electrical requirements and any relevant AS/NZS product standard.",
            "Keep performance, installation and safety evidence for the target use."
          ],
          certification: [
            "No New Zealand WELS registration equivalent was identified in the baseline sources.",
            "Use product-specific plumbing, building, electrical or safety certifications where applicable.",
            "Confirm local building product and plumbing requirements before supply."
          ],
          registration: [
            "Maintain supplier and product traceability and any local approval evidence.",
            "If the product is an electrical appliance, high/medium risk WorkSafe requirements may apply.",
            "If the product includes wireless controls, RSM compliance may apply."
          ],
          sources: [
            ["WorkSafe electrical safety compliance", "https://www.worksafe.govt.nz/topic-and-industry/electricity/appliances-and-fittings/core-requirements/"],
            ["Product Safety NZ requirements", "https://www.productsafety.govt.nz/for-business/requirements-for-all-businesses/"]
          ]
        }
      }
    },
    {
      id: "bicycle-helmet",
      title: "Bicycle, helmet or wheeled recreation item",
      summary: "Pedal bicycles, bicycle helmets and related wheeled recreational protective equipment.",
      keywords: ["bicycle", "bike", "pedal bike", "helmet", "cycle helmet", "scooter helmet", "skateboard helmet", "wheelbase", "reflector", "brake"],
      flags: {},
      warning:
        "E-bikes, powered scooters and competition equipment may sit outside some bicycle standards and trigger separate transport/electrical rules.",
      markets: {
        AU: {
          testing: [
            "Pedal bicycles with wheelbase 640 mm or more must meet mandatory design, construction, performance, testing and labelling requirements unless excluded.",
            "Bicycle helmets must meet mandatory design, construction, performance, testing and safety marking requirements.",
            "Partially assembled bicycles must be fully assembled before testing and supplied with adequate assembly instructions."
          ],
          certification: [
            "Compliance is by meeting the mandatory standard, not ACCC pre-approval.",
            "Keep test reports and markings evidence for each model and variant.",
            "Check whether powered or electric features trigger electrical, battery, transport or radio obligations."
          ],
          registration: [
            "No general bicycle registration for suppliers is identified in the mandatory standard baseline.",
            "Bicycles must have permanent supplier and identification markings where required.",
            "Keep supplier, batch and recall records."
          ],
          sources: [
            ["ACCC bicycles", "https://www.productsafety.gov.au/standards/bicycles"],
            ["ACCC bicycle helmets", "https://www.productsafety.gov.au/node/523"]
          ]
        },
        NZ: {
          testing: [
            "Most new pedal bicycles with wheelbase 640 mm or greater must meet AS/NZS 1927:1998 as modified by New Zealand regulations.",
            "Check warning labels, design and performance requirements before supply.",
            "Powered variants may trigger transport, electrical or battery rules."
          ],
          certification: [
            "Compliance is required under New Zealand product safety regulations enforced by Commerce Commission.",
            "Keep test certificates or other evidence that the product meets the standard.",
            "Do not assume supplier availability equals compliance."
          ],
          registration: [
            "No general supplier registration is identified for pedal bicycles in the baseline sources.",
            "Keep product, supplier and batch traceability.",
            "Check unsafe goods and recall information before import or sale."
          ],
          sources: [
            ["Commerce Commission pedal bicycles", "https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/pedal-bicycles/"],
            ["Commerce Commission product safety standards", "https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/"]
          ]
        }
      }
    },
    {
      id: "childrens-nightwear",
      title: "Children's nightwear or textile labelling",
      summary: "Children's sleepwear and textile products where fire hazard, fibre content or care labelling may apply.",
      keywords: ["nightwear", "pyjama", "pajama", "sleepwear", "nightdress", "bathrobe", "dressing gown", "infant sleep bag", "children clothing", "kids clothing", "textile", "garment", "fabric"],
      flags: { childProduct: 15 },
      warning:
        "Children's nightwear is safety-critical because fabric type, garment style and size determine the fire hazard category.",
      markets: {
        AU: {
          testing: [
            "Children's nightwear in sizes 00 to 14 must undergo fabric-type and fabric-trim testing where covered.",
            "Classify the garment into the applicable fire hazard category.",
            "Check if consumer information standards for care labelling or fibre content also apply."
          ],
          certification: [
            "Compliance is by meeting the mandatory standard and correct warning labelling, not ACCC pre-approval.",
            "Keep test reports and category decisions for each fabric and garment design.",
            "Paper sewing patterns for children's nightwear have warning requirements."
          ],
          registration: [
            "No general registration is identified for children's nightwear in the baseline sources.",
            "Maintain supplier, batch, label and recall-ready records.",
            "Do not supply non-compliant garments or patterns."
          ],
          sources: [
            ["ACCC children's nightwear", "https://www.productsafety.gov.au/node/347"],
            ["ACCC product safety standards", "https://www.productsafety.gov.au/business/understand-product-safety-rules/product-safety-standards-and-how-to-comply"]
          ]
        },
        NZ: {
          testing: [
            "Check New Zealand children's nightwear product safety standard and textile consumer information standards.",
            "Use appropriate fabric and garment testing for fire hazard labels.",
            "Keep supplier certificates and label evidence."
          ],
          certification: [
            "Compliance is required under Fair Trading Act product safety and consumer information regulations.",
            "Standards may cover tests, markings, warnings and instructions.",
            "Do not assume products comply because another supplier offers them."
          ],
          registration: [
            "No general registration is identified for children's nightwear in the baseline sources.",
            "Keep records for Commerce Commission and Customs checks.",
            "Check unsafe goods notices and recalls before supply."
          ],
          sources: [
            ["Commerce Commission product safety standards", "https://www.comcom.govt.nz/business/your-obligations-as-a-business/product-safety-standards/"],
            ["Commerce Commission consumer information standards", "https://www.comcom.govt.nz/business/your-obligations-as-a-business/consumer-information-standards/what-are-consumer-information-regulations-and-standards/"]
          ]
        }
      }
    }
  ]
};
