/* More curated chapter maps (textbook topics and subtopics only), added into VA_CHAPTER_MAPS. */
(function(M){Object.assign(M.DATA.ix,{
ch1:{
  num:1,title:"Chemical Reactions and Equations",short:"Reactions",shortHi:"अभिक्रिया",pages:"pp. 1–16",
  book:[
    {id:"ch1_1",n:"Chemical reaction and its signs",s:"1 · Reaction",h:"रासायनिक अभिक्रिया",kind:"section",topic:"balancing",kids:[
      {id:"ch1_1a",n:"New substance forms",h:"नया पदार्थ",kind:"point",d:"Nature and identity of the starting substance change."},
      {id:"ch1_1b",n:"Reactants and products",h:"अभिकारक व उत्पाद",kind:"point",d:"Reactants change; new substances formed are products."},
      {id:"ch1_1c",n:"Signs of a reaction",h:"संकेत",kind:"section",kids:[
        {id:"ch1_1ca",n:"Change in state",h:"अवस्था परिवर्तन",kind:"point",d:"For example, solids or liquids giving a gas."},
        {id:"ch1_1cb",n:"Change in colour",h:"रंग परिवर्तन",kind:"point",d:"The colour of the mixture or solid changes."},
        {id:"ch1_1cc",n:"Evolution of a gas",h:"गैस निकलना",kind:"point",d:"Zinc with dilute acid gives hydrogen."},
        {id:"ch1_1cd",n:"Change in temperature",h:"ताप परिवर्तन",kind:"point",d:"The vessel becomes warmer or colder."}]}]},
    {id:"ch1_2",n:"Chemical equations",s:"2 · Equations",h:"रासायनिक समीकरण",kind:"section",topic:"balancing",kids:[
      {id:"ch1_2a",n:"Word equation",h:"शब्द समीकरण",kind:"point",d:"Magnesium + Oxygen → Magnesium oxide."},
      {id:"ch1_2b",n:"Skeletal equation",h:"कंकाली समीकरण",kind:"point",d:"Formulae written but atoms not yet equal: Mg + O₂ → MgO."},
      {id:"ch1_2c",n:"Balanced equation",h:"संतुलित समीकरण",kind:"section",kids:[
        {id:"ch1_2ca",n:"Why balance",h:"द्रव्यमान संरक्षण",kind:"point",d:"Mass is neither created nor destroyed, so atoms of each element are equal on both sides."},
        {id:"ch1_2cb",n:"Hit-and-trial method",h:"अनुमान विधि",kind:"point",d:"Change only coefficients, never formulae, until every element balances."},
        {id:"ch1_2cc",n:"Example",h:"उदाहरण",kind:"point",d:"3Fe + 4H₂O → Fe₃O₄ + 4H₂."}]},
      {id:"ch1_2d",n:"More informative equation",h:"अधिक जानकारी",kind:"section",kids:[
        {id:"ch1_2da",n:"State symbols",h:"भौतिक अवस्था",kind:"point",d:"(s) solid, (l) liquid, (g) gas, (aq) solution in water."},
        {id:"ch1_2db",n:"Reaction conditions",h:"अभिक्रिया की शर्तें",kind:"point",d:"Heat, pressure, catalyst or sunlight written over or under the arrow."}]}]},
    {id:"ch1_3",n:"Combination and energy changes",s:"3 · Combination",h:"संयोजन",kind:"section",topic:"combination",kids:[
      {id:"ch1_3a",n:"Combination reaction",h:"संयोजन अभिक्रिया",kind:"section",kids:[
        {id:"ch1_3aa",n:"Definition",h:"परिभाषा",kind:"point",d:"Two or more substances form a single product."},
        {id:"ch1_3ab",n:"Quick lime and water",h:"बुझा चूना",kind:"point",d:"CaO + H₂O → Ca(OH)₂ + heat."},
        {id:"ch1_3ac",n:"Whitewash shines",h:"सफेदी की चमक",kind:"point",d:"Ca(OH)₂ + CO₂ → CaCO₃ + H₂O over two to three days."},
        {id:"ch1_3ad",n:"Coal and hydrogen burning",h:"दहन",kind:"point",d:"C + O₂ → CO₂; 2H₂ + O₂ → 2H₂O."}]},
      {id:"ch1_3b",n:"Exothermic reactions",h:"ऊष्माक्षेपी",kind:"section",topic:"energy",kids:[
        {id:"ch1_3ba",n:"Heat is released",h:"ऊष्मा मुक्त",kind:"point",d:"Heat comes out along with the products."},
        {id:"ch1_3bb",n:"Burning natural gas",h:"प्राकृतिक गैस",kind:"point",d:"CH₄ + 2O₂ → CO₂ + 2H₂O."},
        {id:"ch1_3bc",n:"Respiration",h:"श्वसन",kind:"point",d:"Glucose + oxygen → CO₂ + water + energy."},
        {id:"ch1_3bd",n:"Composting",h:"कम्पोस्ट",kind:"point",d:"Decomposition of vegetable matter gives out heat."}]}]},
    {id:"ch1_4",n:"Decomposition reactions",s:"4 · Decomposition",h:"वियोजन",kind:"section",topic:"energy",kids:[
      {id:"ch1_4a",n:"Definition",h:"परिभाषा",kind:"point",d:"One reactant breaks into simpler products; opposite of combination."},
      {id:"ch1_4b",n:"By heat (thermal)",h:"ऊष्मीय वियोजन",kind:"section",kids:[
        {id:"ch1_4ba",n:"Ferrous sulphate",h:"फेरस सल्फेट",kind:"point",d:"2FeSO₄ → Fe₂O₃ + SO₂ + SO₃; green colour changes."},
        {id:"ch1_4bb",n:"Limestone",h:"चूना पत्थर",kind:"point",d:"CaCO₃ → CaO + CO₂; used in making cement."},
        {id:"ch1_4bc",n:"Lead nitrate",h:"लेड नाइट्रेट",kind:"point",d:"2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂; brown fumes of NO₂."}]},
      {id:"ch1_4c",n:"By electricity",h:"विद्युत अपघटन",kind:"point",d:"Water gives hydrogen and oxygen; hydrogen volume is double."},
      {id:"ch1_4d",n:"By light",h:"प्रकाश द्वारा",kind:"section",kids:[
        {id:"ch1_4da",n:"Silver chloride",h:"सिल्वर क्लोराइड",kind:"point",d:"2AgCl → 2Ag + Cl₂; white turns grey in sunlight."},
        {id:"ch1_4db",n:"Silver bromide",h:"सिल्वर ब्रोमाइड",kind:"point",d:"2AgBr → 2Ag + Br₂; used in black and white photography."}]},
      {id:"ch1_4e",n:"Endothermic reactions",h:"ऊष्माशोषी",kind:"point",d:"Energy (heat, light or electricity) is absorbed."}]},
    {id:"ch1_5",n:"Displacement and double displacement",s:"5 · Displacement",h:"विस्थापन",kind:"section",topic:"displacement",kids:[
      {id:"ch1_5a",n:"Displacement",h:"विस्थापन अभिक्रिया",kind:"section",kids:[
        {id:"ch1_5aa",n:"More reactive wins",h:"अधिक क्रियाशील",kind:"point",d:"A more reactive element removes a less reactive one from its compound."},
        {id:"ch1_5ab",n:"Iron in copper sulphate",h:"लोहा व कॉपर सल्फेट",kind:"point",d:"Fe + CuSO₄ → FeSO₄ + Cu; blue fades, nail turns brown."},
        {id:"ch1_5ac",n:"Zinc and lead",h:"जिंक व लेड",kind:"point",d:"Both displace copper from its compounds."}]},
      {id:"ch1_5b",n:"Double displacement",h:"द्विविस्थापन",kind:"section",topic:"precip",kids:[
        {id:"ch1_5ba",n:"Exchange of ions",h:"आयनों का विनिमय",kind:"point",d:"Two compounds swap ions."},
        {id:"ch1_5bb",n:"Precipitation",h:"अवक्षेपण",kind:"point",d:"Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl; insoluble white solid."}]}]},
    {id:"ch1_6",n:"Oxidation and reduction",s:"6 · Redox",h:"उपचयन-अपचयन",kind:"section",topic:"redox",kids:[
      {id:"ch1_6a",n:"Oxidation",h:"उपचयन",kind:"point",d:"Gain of oxygen or loss of hydrogen."},
      {id:"ch1_6b",n:"Reduction",h:"अपचयन",kind:"point",d:"Loss of oxygen or gain of hydrogen."},
      {id:"ch1_6c",n:"Redox reaction",h:"रेडॉक्स",kind:"section",kids:[
        {id:"ch1_6ca",n:"Both together",h:"साथ-साथ",kind:"point",d:"One reactant is oxidised while another is reduced."},
        {id:"ch1_6cb",n:"CuO and hydrogen",h:"कॉपर ऑक्साइड",kind:"point",d:"CuO + H₂ → Cu + H₂O; CuO reduced, H₂ oxidised."},
        {id:"ch1_6cc",n:"Other examples",h:"अन्य उदाहरण",kind:"point",d:"ZnO + C → Zn + CO; MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂."}]},
      {id:"ch1_6d",n:"Heating copper",h:"ताँबे को गर्म करना",kind:"point",d:"2Cu + O₂ → 2CuO, a black coating."}]},
    {id:"ch1_7",n:"Effects of oxidation in daily life",s:"7 · Daily life",h:"दैनिक जीवन में उपचयन",kind:"section",topic:"corrosion",kids:[
      {id:"ch1_7a",n:"Corrosion",h:"संक्षारण",kind:"section",kids:[
        {id:"ch1_7aa",n:"What it is",h:"अर्थ",kind:"point",d:"A metal is attacked by moisture, acids and other substances around it."},
        {id:"ch1_7ab",n:"Examples",h:"उदाहरण",kind:"point",d:"Brown rust on iron, black coating on silver, green coating on copper."},
        {id:"ch1_7ac",n:"Damage",h:"हानि",kind:"point",d:"Car bodies, bridges, railings and ships are spoiled."}]},
      {id:"ch1_7b",n:"Rancidity",h:"विकृतगंधिता",kind:"section",kids:[
        {id:"ch1_7ba",n:"What it is",h:"अर्थ",kind:"point",d:"Oxidised fats and oils change smell and taste."},
        {id:"ch1_7bb",n:"Antioxidants",h:"प्रतिऑक्सीकारक",kind:"point",d:"Added to fatty foods to prevent oxidation."},
        {id:"ch1_7bc",n:"Storage",h:"भंडारण",kind:"point",d:"Air-tight containers; chip packets flushed with nitrogen."}]}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch2:{
  num:2,title:"Acids, Bases and Salts",short:"Acids & Bases",shortHi:"अम्ल-क्षारक",pages:"pp. 17–36",
  book:[
    {id:"ch2_1",n:"Acids, bases and indicators",s:"1 · Indicators",h:"सूचक",kind:"section",topic:"indicators",kids:[
      {id:"ch2_1a",n:"Acids",h:"अम्ल",kind:"point",d:"Sour; turn blue litmus red."},
      {id:"ch2_1b",n:"Bases",h:"क्षारक",kind:"point",d:"Bitter; turn red litmus blue."},
      {id:"ch2_1c",n:"Indicators",h:"सूचक",kind:"section",kids:[
        {id:"ch2_1ca",n:"Natural",h:"प्राकृतिक",kind:"point",d:"Litmus (from lichen), turmeric, red cabbage, some flower petals."},
        {id:"ch2_1cb",n:"Synthetic",h:"संश्लेषित",kind:"point",d:"Methyl orange and phenolphthalein."},
        {id:"ch2_1cc",n:"Olfactory",h:"गंधीय",kind:"point",d:"Smell changes in acid or base: onion, vanilla, clove oil."}]}]},
    {id:"ch2_2",n:"Chemical properties",s:"2 · Reactions",h:"रासायनिक गुण",kind:"section",topic:"acidrx",kids:[
      {id:"ch2_2a",n:"Acid + metal",h:"अम्ल + धातु",kind:"point",d:"Salt + hydrogen gas; hydrogen burns with a pop."},
      {id:"ch2_2b",n:"Base + metal",h:"क्षारक + धातु",kind:"point",d:"2NaOH + Zn → Na₂ZnO₂ + H₂; not with all metals."},
      {id:"ch2_2c",n:"Carbonates and hydrogencarbonates",h:"कार्बोनेट",kind:"section",kids:[
        {id:"ch2_2ca",n:"With acids",h:"अम्ल के साथ",kind:"point",d:"Salt + CO₂ + water."},
        {id:"ch2_2cb",n:"Lime water test",h:"चूना पानी परीक्षण",kind:"point",d:"CO₂ gives white CaCO₃; excess CO₂ forms soluble Ca(HCO₃)₂."},
        {id:"ch2_2cc",n:"Forms of CaCO₃",h:"रूप",kind:"point",d:"Limestone, chalk and marble."}]},
      {id:"ch2_2d",n:"Oxides",h:"ऑक्साइड",kind:"section",kids:[
        {id:"ch2_2da",n:"Metal oxide + acid",h:"धातु ऑक्साइड",kind:"point",d:"Salt + water, so metal oxides are basic; CuO gives blue-green CuCl₂."},
        {id:"ch2_2db",n:"Non-metal oxide + base",h:"अधातु ऑक्साइड",kind:"point",d:"CO₂ with Ca(OH)₂ gives salt and water, so non-metal oxides are acidic."}]},
      {id:"ch2_2e",n:"Neutralisation",h:"उदासीनीकरण",kind:"point",topic:"neutralisation",d:"Acid + base → salt + water; H⁺ + OH⁻ → H₂O."}]},
    {id:"ch2_3",n:"Acids and bases in water",s:"3 · In water",h:"जलीय विलयन",kind:"section",topic:"acidrx",kids:[
      {id:"ch2_3a",n:"Ions",h:"आयन",kind:"section",kids:[
        {id:"ch2_3aa",n:"Acids give H⁺",h:"हाइड्रोनियम",kind:"point",d:"H⁺ exists only as H₃O⁺, formed in water; dry HCl gas does not act as an acid."},
        {id:"ch2_3ab",n:"Bases give OH⁻",h:"हाइड्रॉक्साइड",kind:"point",d:"NaOH → Na⁺ + OH⁻ in water."},
        {id:"ch2_3ac",n:"Conduction",h:"चालकता",kind:"point",d:"Acid solutions conduct electricity; glucose and alcohol solutions do not."}]},
      {id:"ch2_3b",n:"Alkali",h:"क्षार",kind:"point",d:"A base that dissolves in water."},
      {id:"ch2_3c",n:"Dilution",h:"तनुकरण",kind:"section",kids:[
        {id:"ch2_3ca",n:"Exothermic",h:"ऊष्माक्षेपी",kind:"point",d:"Dissolving an acid or base in water releases much heat."},
        {id:"ch2_3cb",n:"Safe way",h:"सही तरीका",kind:"point",d:"Add acid slowly to water with stirring, never water to concentrated acid."},
        {id:"ch2_3cc",n:"Effect",h:"प्रभाव",kind:"point",d:"H₃O⁺ or OH⁻ per unit volume falls."}]}]},
    {id:"ch2_4",n:"Strength and the pH scale",s:"4 · pH",h:"pH पैमाना",kind:"section",topic:"ph",kids:[
      {id:"ch2_4a",n:"Universal indicator",h:"सार्वत्रिक सूचक",kind:"point",d:"Mixture of indicators; colour shows H⁺ concentration."},
      {id:"ch2_4b",n:"pH scale",h:"पैमाना",kind:"section",kids:[
        {id:"ch2_4ba",n:"0 to 14",h:"परिसर",kind:"point",d:"7 neutral; below 7 acidic; above 7 basic."},
        {id:"ch2_4bb",n:"Meaning",h:"अर्थ",kind:"point",d:"More H₃O⁺ means lower pH."}]},
      {id:"ch2_4c",n:"Strong and weak",h:"प्रबल व दुर्बल",kind:"point",d:"Strong acids give more H⁺ than weak ones of the same concentration; same idea for bases."}]},
    {id:"ch2_5",n:"Importance of pH in daily life",s:"5 · pH in life",h:"दैनिक जीवन में pH",kind:"section",topic:"phlife",kids:[
      {id:"ch2_5a",n:"Living body",h:"सजीव",kind:"point",d:"Body works within pH 7.0 to 7.8."},
      {id:"ch2_5b",n:"Acid rain",h:"अम्ल वर्षा",kind:"point",d:"Rain water below pH 5.6 harms aquatic life in rivers."},
      {id:"ch2_5c",n:"Soil",h:"मिट्टी",kind:"point",d:"Plants need a particular pH range."},
      {id:"ch2_5d",n:"Digestion",h:"पाचन",kind:"point",d:"Stomach HCl digests food; excess is neutralised by antacids such as milk of magnesia."},
      {id:"ch2_5e",n:"Tooth decay",h:"दंत क्षय",kind:"point",d:"Enamel corrodes below pH 5.5; basic toothpaste neutralises mouth acids."},
      {id:"ch2_5f",n:"Stings",h:"डंक",kind:"section",kids:[
        {id:"ch2_5fa",n:"Bee sting",h:"मधुमक्खी",kind:"point",d:"Acid; baking soda gives relief."},
        {id:"ch2_5fb",n:"Nettle sting",h:"नेटल",kind:"point",d:"Methanoic acid; dock plant leaf soothes."}]},
      {id:"ch2_5g",n:"Natural acids",h:"प्राकृतिक अम्ल",kind:"point",d:"Vinegar acetic, curd lactic, lemon citric, tamarind tartaric, tomato oxalic, ant sting methanoic."}]},
    {id:"ch2_6",n:"Family and pH of salts",s:"6 · Salts",h:"लवण",kind:"section",topic:"salts",kids:[
      {id:"ch2_6a",n:"Families",h:"कुल",kind:"point",d:"Salts with the same positive or negative radical, e.g. sodium salts, chloride salts."},
      {id:"ch2_6b",n:"pH of salts",h:"लवण का pH",kind:"section",kids:[
        {id:"ch2_6ba",n:"Strong acid + strong base",h:"उदासीन",kind:"point",d:"Neutral, pH 7."},
        {id:"ch2_6bb",n:"Strong acid + weak base",h:"अम्लीय",kind:"point",d:"pH below 7."},
        {id:"ch2_6bc",n:"Weak acid + strong base",h:"क्षारीय",kind:"point",d:"pH above 7."}]},
      {id:"ch2_6c",n:"Common salt",h:"साधारण नमक",kind:"point",d:"From sea water or rock salt; raw material for many chemicals."}]},
    {id:"ch2_7",n:"Chemicals from common salt",s:"7 · From salt",h:"नमक से रसायन",kind:"section",topic:"chemsalt",kids:[
      {id:"ch2_7a",n:"Sodium hydroxide",h:"सोडियम हाइड्रॉक्साइड",kind:"section",kids:[
        {id:"ch2_7aa",n:"Chlor-alkali process",h:"क्लोर-क्षार प्रक्रिया",kind:"point",d:"2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂ by electrolysis of brine."},
        {id:"ch2_7ab",n:"Where products form",h:"उत्पाद स्थान",kind:"point",d:"Cl₂ at anode, H₂ at cathode, NaOH near cathode."}]},
      {id:"ch2_7b",n:"Bleaching powder",h:"विरंजक चूर्ण",kind:"section",kids:[
        {id:"ch2_7ba",n:"Making",h:"निर्माण",kind:"point",d:"Chlorine on dry slaked lime."},
        {id:"ch2_7bb",n:"Uses",h:"उपयोग",kind:"point",d:"Bleaching cloth and wood pulp, oxidising agent, disinfecting drinking water."}]},
      {id:"ch2_7c",n:"Baking soda",h:"बेकिंग सोडा",kind:"section",kids:[
        {id:"ch2_7ca",n:"Making",h:"निर्माण",kind:"point",d:"NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃."},
        {id:"ch2_7cb",n:"On heating",h:"गर्म करने पर",kind:"point",d:"2NaHCO₃ → Na₂CO₃ + H₂O + CO₂."},
        {id:"ch2_7cc",n:"Uses",h:"उपयोग",kind:"point",d:"Baking powder (with tartaric acid), antacids, soda-acid fire extinguisher."}]},
      {id:"ch2_7d",n:"Washing soda",h:"धावन सोडा",kind:"section",kids:[
        {id:"ch2_7da",n:"Making",h:"निर्माण",kind:"point",d:"Heat baking soda, then recrystallise: Na₂CO₃·10H₂O."},
        {id:"ch2_7db",n:"Uses",h:"उपयोग",kind:"point",d:"Glass, soap and paper industries, borax, cleaning, removing permanent hardness."}]}]},
    {id:"ch2_8",n:"Water of crystallisation",s:"8 · Crystals",h:"क्रिस्टलन जल",kind:"section",topic:"salts",kids:[
      {id:"ch2_8a",n:"Meaning",h:"अर्थ",kind:"point",d:"Fixed number of water molecules in one formula unit of a salt."},
      {id:"ch2_8b",n:"Copper sulphate",h:"कॉपर सल्फेट",kind:"point",d:"CuSO₄·5H₂O turns white on heating; blue returns with water."},
      {id:"ch2_8c",n:"Gypsum",h:"जिप्सम",kind:"point",d:"CaSO₄·2H₂O."},
      {id:"ch2_8d",n:"Plaster of Paris",h:"प्लास्टर ऑफ पेरिस",kind:"section",kids:[
        {id:"ch2_8da",n:"Making",h:"निर्माण",kind:"point",d:"Heat gypsum at 373 K to get CaSO₄·½H₂O."},
        {id:"ch2_8db",n:"Setting",h:"जमना",kind:"point",d:"With water it becomes hard gypsum again, so keep it moisture-proof."},
        {id:"ch2_8dc",n:"Uses",h:"उपयोग",kind:"point",d:"Setting fractured bones, toys, decoration, smoothing surfaces."}]}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch3:{
  num:3,title:"Metals and Non-metals",short:"Metals",shortHi:"धातु-अधातु",pages:"pp. 37–57",
  book:[
    {id:"ch3_1",n:"Physical properties",s:"1 · Physical",h:"भौतिक गुण",kind:"section",topic:"physical",kids:[
      {id:"ch3_1a",n:"Metals",h:"धातुएँ",kind:"section",kids:[
        {id:"ch3_1aa",n:"Lustre",h:"धात्विक चमक",kind:"point",d:"Pure metals shine."},
        {id:"ch3_1ab",n:"Hardness",h:"कठोरता",kind:"point",d:"Generally hard; Li, Na, K can be cut with a knife."},
        {id:"ch3_1ac",n:"Malleable",h:"आघातवर्ध्य",kind:"point",d:"Beaten into sheets; gold and silver are the best."},
        {id:"ch3_1ad",n:"Ductile",h:"तन्य",kind:"point",d:"Drawn into wires; 1 g of gold gives about 2 km."},
        {id:"ch3_1ae",n:"Conductors",h:"चालक",kind:"point",d:"Heat and electricity; silver and copper best in heat, lead and mercury poor."},
        {id:"ch3_1af",n:"Sonorous",h:"ध्वानिक",kind:"point",d:"Ring when struck, so used for bells."}]},
      {id:"ch3_1b",n:"Non-metals",h:"अधातुएँ",kind:"point",d:"Solids or gases, bromine liquid; mostly brittle and poor conductors."},
      {id:"ch3_1c",n:"Exceptions",h:"अपवाद",kind:"section",kids:[
        {id:"ch3_1ca",n:"Mercury",h:"पारा",kind:"point",d:"Liquid metal; gallium and caesium melt on the palm."},
        {id:"ch3_1cb",n:"Iodine",h:"आयोडीन",kind:"point",d:"Lustrous non-metal."},
        {id:"ch3_1cc",n:"Carbon",h:"कार्बन",kind:"point",d:"Diamond is hardest; graphite conducts electricity."}]},
      {id:"ch3_1d",n:"Oxide nature",h:"ऑक्साइड की प्रकृति",kind:"point",d:"Metal oxides mostly basic, non-metal oxides acidic."}]},
    {id:"ch3_2",n:"Reaction with oxygen and water",s:"2 · Oxygen & water",h:"ऑक्सीजन व जल",kind:"section",topic:"reactivity",kids:[
      {id:"ch3_2a",n:"With oxygen",h:"ऑक्सीजन से",kind:"section",kids:[
        {id:"ch3_2aa",n:"Metal oxide",h:"धातु ऑक्साइड",kind:"point",d:"2Cu + O₂ → 2CuO; 4Al + 3O₂ → 2Al₂O₃."},
        {id:"ch3_2ab",n:"Amphoteric oxides",h:"उभयधर्मी",kind:"point",d:"Al₂O₃ and ZnO react with both acids and bases."},
        {id:"ch3_2ac",n:"Alkaline oxides",h:"क्षारीय",kind:"point",d:"Na₂O and K₂O dissolve to give NaOH and KOH."},
        {id:"ch3_2ad",n:"Different speeds",h:"क्रियाशीलता",kind:"point",d:"Na, K kept in kerosene; Mg, Al, Zn, Pb get a protective layer; Ag, Au do not react."},
        {id:"ch3_2ae",n:"Anodising",h:"ऐनोडीकरण",kind:"point",d:"Electrolysis thickens the oxide layer on aluminium; it can be dyed."}]},
      {id:"ch3_2b",n:"With water",h:"जल से",kind:"section",kids:[
        {id:"ch3_2ba",n:"Cold water",h:"ठंडा जल",kind:"point",d:"K, Na violently (H₂ catches fire); Ca less violently and floats."},
        {id:"ch3_2bb",n:"Hot water",h:"गर्म जल",kind:"point",d:"Magnesium reacts."},
        {id:"ch3_2bc",n:"Steam",h:"भाप",kind:"point",d:"Al, Fe, Zn: 3Fe + 4H₂O → Fe₃O₄ + 4H₂."},
        {id:"ch3_2bd",n:"No reaction",h:"कोई अभिक्रिया नहीं",kind:"point",d:"Pb, Cu, Ag, Au."}]}]},
    {id:"ch3_3",n:"Acids, salt solutions and reactivity series",s:"3 · Acids & salts",h:"सक्रियता श्रेणी",kind:"section",topic:"reactivity",kids:[
      {id:"ch3_3a",n:"With dilute acids",h:"तनु अम्ल से",kind:"section",kids:[
        {id:"ch3_3aa",n:"Salt + hydrogen",h:"लवण व हाइड्रोजन",kind:"point",d:"Rate: Mg > Al > Zn > Fe; copper does not react."},
        {id:"ch3_3ab",n:"Nitric acid",h:"नाइट्रिक अम्ल",kind:"point",d:"Oxidises H₂ to water, so H₂ is usually not released; Mg and Mn are exceptions."},
        {id:"ch3_3ac",n:"Aqua regia",h:"अम्लराज",kind:"point",d:"3:1 conc. HCl and conc. HNO₃; dissolves gold and platinum."}]},
      {id:"ch3_3b",n:"With salt solutions",h:"लवण विलयन से",kind:"point",d:"A more reactive metal displaces a less reactive one."},
      {id:"ch3_3c",n:"Activity series",h:"सक्रियता श्रेणी",kind:"point",d:"K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au."}]},
    {id:"ch3_4",n:"How metals and non-metals react",s:"4 · Ionic bond",h:"आयनिक आबंध",kind:"section",topic:"ionic",kids:[
      {id:"ch3_4a",n:"Why they react",h:"क्यों",kind:"point",d:"To attain a filled outer shell (octet)."},
      {id:"ch3_4b",n:"Electron transfer",h:"इलेक्ट्रॉन स्थानांतरण",kind:"section",kids:[
        {id:"ch3_4ba",n:"Sodium chloride",h:"NaCl",kind:"point",d:"Na gives one electron to Cl; Na⁺ and Cl⁻ attract."},
        {id:"ch3_4bb",n:"Magnesium chloride",h:"MgCl₂",kind:"point",d:"Mg gives two electrons, one to each Cl atom."},
        {id:"ch3_4bc",n:"Ionic compounds",h:"आयनिक यौगिक",kind:"point",d:"Formed by transfer from metal to non-metal; aggregates of ions, not molecules."}]},
      {id:"ch3_4c",n:"Properties",h:"गुण",kind:"section",kids:[
        {id:"ch3_4ca",n:"Physical nature",h:"भौतिक प्रकृति",kind:"point",d:"Hard, brittle solids."},
        {id:"ch3_4cb",n:"Melting and boiling",h:"गलनांक",kind:"point",d:"High, due to strong inter-ionic attraction."},
        {id:"ch3_4cc",n:"Solubility",h:"विलेयता",kind:"point",d:"Soluble in water, not in kerosene or petrol."},
        {id:"ch3_4cd",n:"Conduction",h:"चालकता",kind:"point",d:"In solution and molten state, not as solid."}]}]},
    {id:"ch3_5",n:"Occurrence and extraction",s:"5 · Extraction",h:"निष्कर्षण",kind:"section",topic:"extraction",kids:[
      {id:"ch3_5a",n:"Sources",h:"स्रोत",kind:"section",kids:[
        {id:"ch3_5aa",n:"Mineral and ore",h:"खनिज व अयस्क",kind:"point",d:"A mineral rich enough for profitable extraction is an ore."},
        {id:"ch3_5ab",n:"Free metals",h:"मुक्त अवस्था",kind:"point",d:"Gold, silver, platinum, copper."},
        {id:"ch3_5ac",n:"Gangue removal",h:"अयस्क समृद्धीकरण",kind:"point",d:"Sand and soil removed using physical or chemical differences."}]},
      {id:"ch3_5b",n:"Low reactivity",h:"कम क्रियाशील",kind:"point",d:"Heating alone: HgS → HgO → Hg; Cu₂S → Cu."},
      {id:"ch3_5c",n:"Medium reactivity",h:"मध्यम क्रियाशील",kind:"section",kids:[
        {id:"ch3_5ca",n:"Roasting",h:"भर्जन",kind:"point",d:"Sulphide ore heated in excess air: 2ZnS + 3O₂ → 2ZnO + 2SO₂."},
        {id:"ch3_5cb",n:"Calcination",h:"निस्तापन",kind:"point",d:"Carbonate ore heated in limited air: ZnCO₃ → ZnO + CO₂."},
        {id:"ch3_5cc",n:"Reduction",h:"अपचयन",kind:"point",d:"ZnO + C → Zn + CO."},
        {id:"ch3_5cd",n:"By displacement",h:"विस्थापन से",kind:"point",d:"3MnO₂ + 4Al → 3Mn + 2Al₂O₃ + heat."},
        {id:"ch3_5ce",n:"Thermit reaction",h:"थर्मिट",kind:"point",d:"Fe₂O₃ + 2Al → 2Fe(l) + Al₂O₃; joins rail tracks."}]},
      {id:"ch3_5d",n:"High reactivity",h:"अधिक क्रियाशील",kind:"point",d:"Electrolysis of molten chlorides or oxide; metal at cathode, Cl₂ at anode."},
      {id:"ch3_5e",n:"Electrolytic refining",h:"विद्युत अपघटनी परिष्करण",kind:"section",kids:[
        {id:"ch3_5ea",n:"Set-up",h:"व्यवस्था",kind:"point",d:"Impure metal anode, pure strip cathode, metal salt solution."},
        {id:"ch3_5eb",n:"Anode mud",h:"ऐनोड पंक",kind:"point",d:"Insoluble impurities settle below the anode."}]}]},
    {id:"ch3_6",n:"Corrosion and alloys",s:"6 · Corrosion",h:"संक्षारण व मिश्रातु",kind:"section",topic:"prevent",kids:[
      {id:"ch3_6a",n:"Examples",h:"उदाहरण",kind:"section",kids:[
        {id:"ch3_6aa",n:"Silver",h:"चाँदी",kind:"point",d:"Black silver sulphide."},
        {id:"ch3_6ab",n:"Copper",h:"ताँबा",kind:"point",d:"Green basic copper carbonate."},
        {id:"ch3_6ac",n:"Iron",h:"लोहा",kind:"point",d:"Brown rust; needs both air and water."}]},
      {id:"ch3_6b",n:"Prevention",h:"रोकथाम",kind:"section",kids:[
        {id:"ch3_6ba",n:"Coatings",h:"परत",kind:"point",d:"Paint, oil, grease, chrome plating, anodising."},
        {id:"ch3_6bb",n:"Galvanisation",h:"यशदलेपन",kind:"point",d:"Zinc coat protects even when scratched."}]},
      {id:"ch3_6c",n:"Alloys",h:"मिश्रातु",kind:"section",kids:[
        {id:"ch3_6ca",n:"Meaning",h:"अर्थ",kind:"point",d:"Homogeneous mixture of metals, or a metal and a non-metal."},
        {id:"ch3_6cb",n:"Steel",h:"इस्पात",kind:"point",d:"Iron with a little carbon; with Ni and Cr gives stainless steel."},
        {id:"ch3_6cc",n:"Gold",h:"सोना",kind:"point",d:"24 carat is soft; 22 carat has copper or silver."},
        {id:"ch3_6cd",n:"Amalgam",h:"अमलगम",kind:"point",d:"Alloy containing mercury."},
        {id:"ch3_6ce",n:"Brass, bronze, solder",h:"पीतल, काँसा, सोल्डर",kind:"point",d:"Cu+Zn, Cu+Sn, Pb+Sn."},
        {id:"ch3_6cf",n:"Delhi iron pillar",h:"लौह स्तंभ",kind:"point",d:"Over 1600 years old and rust-resistant."}]}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch4:{
  num:4,title:"Carbon and its Compounds",short:"Carbon",shortHi:"कार्बन",pages:"pp. 58–78",
  book:[
    {id:"ch4_1",n:"Covalent bonding in carbon",s:"1 · Covalent",h:"सहसंयोजी आबंध",kind:"section",topic:"covalent",kids:[
      {id:"ch4_1a",n:"Why share",h:"साझेदारी क्यों",kind:"point",d:"Carbon has 4 valence electrons; gaining or losing 4 is too difficult."},
      {id:"ch4_1b",n:"Bond types",h:"आबंध प्रकार",kind:"section",kids:[
        {id:"ch4_1ba",n:"Single",h:"एकल",kind:"point",d:"One shared pair, as in H₂ and Cl₂."},
        {id:"ch4_1bb",n:"Double",h:"द्वि",kind:"point",d:"Two shared pairs, as in O₂."},
        {id:"ch4_1bc",n:"Triple",h:"त्रि",kind:"point",d:"Three shared pairs, as in N₂."},
        {id:"ch4_1bd",n:"Methane",h:"मेथेन",kind:"point",d:"CH₄; four C–H bonds; fuel in biogas and CNG."}]},
      {id:"ch4_1c",n:"Properties",h:"गुण",kind:"point",d:"Low melting and boiling points; poor conductors (weak forces, no ions)."}]},
    {id:"ch4_2",n:"Allotropes of carbon",s:"2 · Allotropes",h:"अपररूप",kind:"section",topic:"allotropes",kids:[
      {id:"ch4_2a",n:"Diamond",h:"हीरा",kind:"point",d:"Each C bonded to four in a rigid 3D network; hardest."},
      {id:"ch4_2b",n:"Graphite",h:"ग्रेफाइट",kind:"point",d:"Each C bonded to three in layers; slippery and conducts."},
      {id:"ch4_2c",n:"Fullerene",h:"फुलेरीन",kind:"point",d:"C-60 is shaped like a football."}]},
    {id:"ch4_3",n:"Versatile nature of carbon",s:"3 · Versatile",h:"बहुमुखी प्रकृति",kind:"section",topic:"covalent",kids:[
      {id:"ch4_3a",n:"Catenation",h:"शृंखलन",kind:"point",d:"Carbon bonds with carbon in long, branched and ring chains; C–C bond is strong."},
      {id:"ch4_3b",n:"Tetravalency",h:"चतुःसंयोजकता",kind:"point",d:"Bonds with four atoms; small size gives strong stable bonds."},
      {id:"ch4_3c",n:"Organic compounds",h:"कार्बनिक यौगिक",kind:"point",d:"Wöhler made urea in 1828, disproving vital force."}]},
    {id:"ch4_4",n:"Saturated, unsaturated and structures",s:"4 · Hydrocarbons",h:"हाइड्रोकार्बन",kind:"section",topic:"molecules",kids:[
      {id:"ch4_4a",n:"Saturated",h:"संतृप्त",kind:"point",d:"Only single bonds; alkanes such as methane, ethane, propane; less reactive."},
      {id:"ch4_4b",n:"Unsaturated",h:"असंतृप्त",kind:"section",kids:[
        {id:"ch4_4ba",n:"Alkenes",h:"एल्कीन",kind:"point",d:"Double bond; ethene C₂H₄."},
        {id:"ch4_4bb",n:"Alkynes",h:"एल्काइन",kind:"point",d:"Triple bond; ethyne C₂H₂."}]},
      {id:"ch4_4c",n:"Shapes",h:"आकार",kind:"section",kids:[
        {id:"ch4_4ca",n:"Straight and branched",h:"सीधी व शाखित",kind:"point",d:"Butane has both forms."},
        {id:"ch4_4cb",n:"Structural isomers",h:"संरचनात्मक समावयव",kind:"point",d:"Same formula C₄H₁₀, different structure."},
        {id:"ch4_4cc",n:"Rings",h:"वलय",kind:"point",d:"Cyclohexane C₆H₁₂; benzene C₆H₆."}]}]},
    {id:"ch4_5",n:"Functional groups and homologous series",s:"5 · Series",h:"समजातीय श्रेणी",kind:"section",topic:"homologous",kids:[
      {id:"ch4_5a",n:"Heteroatom",h:"विषम परमाणु",kind:"point",d:"Atom such as Cl, O, N or S replacing hydrogen."},
      {id:"ch4_5b",n:"Functional groups",h:"प्रकार्यात्मक समूह",kind:"point",d:"Halogen, alcohol, aldehyde, ketone, carboxylic acid; decide properties."},
      {id:"ch4_5c",n:"Homologous series",h:"समजातीय श्रेणी",kind:"section",kids:[
        {id:"ch4_5ca",n:"Difference",h:"अंतर",kind:"point",d:"Neighbours differ by –CH₂– (14 u)."},
        {id:"ch4_5cb",n:"Gradation",h:"क्रमिक परिवर्तन",kind:"point",d:"Melting and boiling points rise with molecular mass; chemical properties stay similar."}]},
      {id:"ch4_5d",n:"Naming",h:"नामकरण",kind:"section",kids:[
        {id:"ch4_5da",n:"Carbon chain",h:"कार्बन शृंखला",kind:"point",d:"Count carbons for the root name."},
        {id:"ch4_5db",n:"Suffixes",h:"प्रत्यय",kind:"point",d:"-ol, -al, -one, -oic acid; prefix chloro or bromo."},
        {id:"ch4_5dc",n:"Unsaturation",h:"असंतृप्तता",kind:"point",d:"-ane becomes -ene or -yne."}]}]},
    {id:"ch4_6",n:"Chemical properties",s:"6 · Reactions",h:"रासायनिक गुण",kind:"section",topic:"reactions",kids:[
      {id:"ch4_6a",n:"Combustion",h:"दहन",kind:"section",kids:[
        {id:"ch4_6aa",n:"Products",h:"उत्पाद",kind:"point",d:"CO₂, water, heat and light."},
        {id:"ch4_6ab",n:"Flame",h:"ज्वाला",kind:"point",d:"Saturated give clean blue flame; unsaturated or less air give sooty yellow flame."},
        {id:"ch4_6ac",n:"Pollution",h:"प्रदूषण",kind:"point",d:"Coal and petroleum release oxides of S and N."},
        {id:"ch4_6ad",n:"Coal and petroleum",h:"जीवाश्म ईंधन",kind:"point",d:"Formed from ancient plants and sea life under heat and pressure."}]},
      {id:"ch4_6b",n:"Oxidation",h:"ऑक्सीकरण",kind:"point",d:"Alkaline KMnO₄ or acidified K₂Cr₂O₇ oxidise alcohol to acid."},
      {id:"ch4_6c",n:"Addition",h:"योगात्मक",kind:"point",d:"Unsaturated + H₂ (Ni or Pd) → saturated; hydrogenation of vegetable oils."},
      {id:"ch4_6d",n:"Substitution",h:"प्रतिस्थापन",kind:"point",d:"CH₄ + Cl₂ → CH₃Cl + HCl in sunlight."}]},
    {id:"ch4_7",n:"Ethanol and ethanoic acid",s:"7 · Ethanol",h:"एथेनॉल व एथेनोइक अम्ल",kind:"section",topic:"ethanol",kids:[
      {id:"ch4_7a",n:"Ethanol",h:"एथेनॉल",kind:"section",kids:[
        {id:"ch4_7aa",n:"Nature and use",h:"गुण व उपयोग",kind:"point",d:"Liquid, mixes with water; solvent in tinctures and syrups."},
        {id:"ch4_7ab",n:"With sodium",h:"सोडियम से",kind:"point",d:"Gives sodium ethoxide and H₂."},
        {id:"ch4_7ac",n:"Dehydration",h:"निर्जलीकरण",kind:"point",d:"Conc. H₂SO₄ at 443 K gives ethene."},
        {id:"ch4_7ad",n:"Harm",h:"हानि",kind:"point",d:"Depresses the nervous system; denatured alcohol has added poison and dye."},
        {id:"ch4_7ae",n:"Fuel",h:"ईंधन",kind:"point",d:"From sugarcane molasses; added to petrol."}]},
      {id:"ch4_7b",n:"Ethanoic acid",h:"एथेनोइक अम्ल",kind:"section",kids:[
        {id:"ch4_7ba",n:"Nature",h:"प्रकृति",kind:"point",d:"Weak acid; 5–8% solution is vinegar; freezes at 290 K (glacial)."},
        {id:"ch4_7bb",n:"Esterification",h:"एस्टरीकरण",kind:"point",d:"With ethanol and acid catalyst gives sweet-smelling ester."},
        {id:"ch4_7bc",n:"Saponification",h:"साबुनीकरण",kind:"point",d:"Ester + NaOH → alcohol + salt of the acid."},
        {id:"ch4_7bd",n:"With base",h:"क्षारक से",kind:"point",d:"Sodium ethanoate and water."},
        {id:"ch4_7be",n:"With carbonates",h:"कार्बोनेट से",kind:"point",d:"Salt, CO₂ and water."}]}]},
    {id:"ch4_8",n:"Soaps and detergents",s:"8 · Soaps",h:"साबुन व अपमार्जक",kind:"section",topic:"micelle",kids:[
      {id:"ch4_8a",n:"Soap",h:"साबुन",kind:"point",d:"Sodium or potassium salts of long-chain carboxylic acids."},
      {id:"ch4_8b",n:"Micelle",h:"मिसेल",kind:"section",kids:[
        {id:"ch4_8ba",n:"Two ends",h:"दो सिरे",kind:"point",d:"Ionic end likes water; carbon tail likes oil."},
        {id:"ch4_8bb",n:"Cleaning",h:"सफ़ाई",kind:"point",d:"Tails trap oily dirt in the centre; the micelle rinses away."},
        {id:"ch4_8bc",n:"Cloudiness",h:"धुंधलापन",kind:"point",d:"Micelles are a colloid that scatters light."}]},
      {id:"ch4_8c",n:"Hard water",h:"कठोर जल",kind:"point",d:"Ca and Mg salts form scum with soap."},
      {id:"ch4_8d",n:"Detergents",h:"अपमार्जक",kind:"point",d:"Sulphonate or ammonium salts; no precipitate in hard water."}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch5:{
  num:5,title:"Life Processes",short:"Life Processes",shortHi:"जैव प्रक्रम",pages:"pp. 79–99",
  book:[
    {id:"ch5_1",n:"What are life processes",s:"1 · Life",h:"जैव प्रक्रम क्या हैं",kind:"section",topic:"life",kids:[
      {id:"ch5_1a",n:"Maintenance",h:"अनुरक्षण",kind:"point",d:"Ordered structures break down, so repair must go on even at rest."},
      {id:"ch5_1b",n:"Processes needed",h:"आवश्यक प्रक्रम",kind:"point",d:"Nutrition, respiration, transportation and excretion."},
      {id:"ch5_1c",n:"Why special systems",h:"विशेष तंत्र क्यों",kind:"point",d:"In large bodies diffusion cannot reach every cell."}]},
    {id:"ch5_2",n:"Autotrophic nutrition",s:"2 · Autotrophs",h:"स्वपोषी पोषण",kind:"section",topic:"photo",kids:[
      {id:"ch5_2a",n:"Modes",h:"प्रकार",kind:"point",d:"Autotrophs make food from CO₂ and water; heterotrophs depend on them."},
      {id:"ch5_2b",n:"Photosynthesis",h:"प्रकाश संश्लेषण",kind:"section",kids:[
        {id:"ch5_2ba",n:"Equation",h:"समीकरण",kind:"point",d:"6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O, with sunlight and chlorophyll."},
        {id:"ch5_2bb",n:"Three events",h:"तीन चरण",kind:"point",d:"Light absorbed; light to chemical energy and water split; CO₂ reduced to carbohydrate."},
        {id:"ch5_2bc",n:"Storage",h:"भंडारण",kind:"point",d:"Extra carbohydrate stored as starch (glycogen in us)."}]},
      {id:"ch5_2c",n:"Leaf",h:"पत्ती",kind:"section",kids:[
        {id:"ch5_2ca",n:"Chloroplast",h:"क्लोरोप्लास्ट",kind:"point",d:"Green organelle with chlorophyll."},
        {id:"ch5_2cb",n:"Stomata",h:"रंध्र",kind:"point",d:"Gas exchange; guard cells swell to open and shrink to close."}]},
      {id:"ch5_2d",n:"Raw materials",h:"कच्ची सामग्री",kind:"point",d:"Water and minerals from soil; nitrogen as nitrates, nitrites or organic compounds."}]},
    {id:"ch5_3",n:"Heterotrophic nutrition",s:"3 · Heterotrophs",h:"विषमपोषी पोषण",kind:"section",topic:"hetero",kids:[
      {id:"ch5_3a",n:"Outside digestion",h:"बाह्य पाचन",kind:"point",d:"Fungi such as bread mould, yeast, mushroom."},
      {id:"ch5_3b",n:"Holozoic intake",h:"अंतर्ग्रहण",kind:"point",d:"Whole food taken in and digested inside."},
      {id:"ch5_3c",n:"Parasites",h:"परजीवी",kind:"point",d:"Cuscuta, ticks, lice, leeches, tapeworm."},
      {id:"ch5_3d",n:"Single cells",h:"एककोशिकीय",kind:"section",kids:[
        {id:"ch5_3da",n:"Amoeba",h:"अमीबा",kind:"point",d:"Pseudopodia form a food vacuole."},
        {id:"ch5_3db",n:"Paramecium",h:"पैरामीशियम",kind:"point",d:"Cilia move food to a fixed spot."}]}]},
    {id:"ch5_4",n:"Nutrition in human beings",s:"4 · Digestion",h:"मानव पाचन",kind:"section",topic:"digestion",kids:[
      {id:"ch5_4a",n:"Mouth",h:"मुख",kind:"section",kids:[
        {id:"ch5_4aa",n:"Saliva",h:"लार",kind:"point",d:"Salivary amylase turns starch into sugar."},
        {id:"ch5_4ab",n:"Teeth and tongue",h:"दाँत व जीभ",kind:"point",d:"Crush and mix food."},
        {id:"ch5_4ac",n:"Peristalsis",h:"क्रमाकुंचन",kind:"point",d:"Rhythmic muscle movement pushes food along the gut."}]},
      {id:"ch5_4b",n:"Stomach",h:"आमाशय",kind:"section",kids:[
        {id:"ch5_4ba",n:"HCl",h:"हाइड्रोक्लोरिक अम्ल",kind:"point",d:"Acidic medium for pepsin."},
        {id:"ch5_4bb",n:"Pepsin",h:"पेप्सिन",kind:"point",d:"Digests protein."},
        {id:"ch5_4bc",n:"Mucus",h:"श्लेष्मा",kind:"point",d:"Protects the lining."},
        {id:"ch5_4bd",n:"Sphincter",h:"अवरोधिनी",kind:"point",d:"Releases food in small amounts."}]},
      {id:"ch5_4c",n:"Small intestine",h:"क्षुद्रांत्र",kind:"section",kids:[
        {id:"ch5_4ca",n:"Length",h:"लंबाई",kind:"point",d:"Longest part; longer in grass eaters than in meat eaters."},
        {id:"ch5_4cb",n:"Bile",h:"पित्त",kind:"point",d:"From liver; makes food alkaline and emulsifies fat."},
        {id:"ch5_4cc",n:"Pancreatic juice",h:"अग्न्याशय रस",kind:"point",d:"Trypsin for protein, lipase for fat."},
        {id:"ch5_4cd",n:"Intestinal juice",h:"आंत्र रस",kind:"point",d:"Gives amino acids, glucose, fatty acids and glycerol."},
        {id:"ch5_4ce",n:"Villi",h:"दीर्घरोम",kind:"point",d:"Large surface with blood vessels to absorb food."}]},
      {id:"ch5_4d",n:"Large intestine",h:"बृहदांत्र",kind:"point",d:"Absorbs water; waste leaves through the anus."},
      {id:"ch5_4e",n:"Dental caries",h:"दंत क्षरण",kind:"point",d:"Bacterial acids soften enamel; plaque stops saliva reaching the tooth."}]},
    {id:"ch5_5",n:"Respiration",s:"5 · Respiration",h:"श्वसन",kind:"section",topic:"respire",kids:[
      {id:"ch5_5a",n:"Glucose breakdown",h:"ग्लूकोज़ विघटन",kind:"section",kids:[
        {id:"ch5_5aa",n:"First step",h:"पहला चरण",kind:"point",d:"Glucose (6C) → pyruvate (3C) in cytoplasm."},
        {id:"ch5_5ab",n:"Aerobic",h:"वायवीय",kind:"point",d:"In mitochondria: CO₂ + water + much energy."},
        {id:"ch5_5ac",n:"Fermentation",h:"किण्वन",kind:"point",d:"Yeast without oxygen: ethanol + CO₂."},
        {id:"ch5_5ad",n:"Muscles",h:"पेशियाँ",kind:"point",d:"Lack of oxygen gives lactic acid and cramps."}]},
      {id:"ch5_5b",n:"ATP",h:"ए.टी.पी.",kind:"point",d:"Energy currency; 30.5 kJ/mol released when the terminal bond breaks."},
      {id:"ch5_5c",n:"Gas exchange in plants",h:"पादपों में",kind:"point",d:"By diffusion; CO₂ released at night, O₂ released in day."},
      {id:"ch5_5d",n:"Aquatic animals",h:"जलीय जीव",kind:"point",d:"Little dissolved oxygen, so fish breathe faster using gills."}]},
    {id:"ch5_6",n:"Human respiratory system",s:"6 · Breathing",h:"मानव श्वसन तंत्र",kind:"section",topic:"alveoli",kids:[
      {id:"ch5_6a",n:"Air passage",h:"वायु मार्ग",kind:"point",d:"Nostrils (hair, mucus) → throat with cartilage rings → lungs."},
      {id:"ch5_6b",n:"Alveoli",h:"कूपिका",kind:"point",d:"Balloon-like, rich in blood vessels; about 80 m² surface."},
      {id:"ch5_6c",n:"Breathing",h:"श्वासोच्छ्वास",kind:"point",d:"Ribs rise and diaphragm flattens to draw air in; residual volume remains."},
      {id:"ch5_6d",n:"Transport of gases",h:"गैसों का परिवहन",kind:"point",d:"Haemoglobin carries O₂; CO₂ mostly dissolved in blood."},
      {id:"ch5_6e",n:"Tobacco",h:"तंबाकू",kind:"point",d:"Damages cilia and lungs; causes cancer and heart disease."}]},
    {id:"ch5_7",n:"Transport in human beings",s:"7 · Circulation",h:"मानव परिवहन",kind:"section",topic:"heart",kids:[
      {id:"ch5_7a",n:"Blood",h:"रक्त",kind:"point",d:"Plasma carries food, CO₂ and wastes; red cells carry oxygen."},
      {id:"ch5_7b",n:"Heart",h:"हृदय",kind:"section",kids:[
        {id:"ch5_7ba",n:"Chambers",h:"कक्ष",kind:"point",d:"Two atria and two thick-walled ventricles; valves stop backflow."},
        {id:"ch5_7bb",n:"Left side",h:"बायाँ भाग",kind:"point",d:"Oxygen-rich blood from lungs pumped to the body."},
        {id:"ch5_7bc",n:"Right side",h:"दायाँ भाग",kind:"point",d:"Deoxygenated blood from body pumped to lungs."},
        {id:"ch5_7bd",n:"Double circulation",h:"दोहरा परिसंचरण",kind:"point",d:"Blood passes twice through the heart per cycle."},
        {id:"ch5_7be",n:"Other animals",h:"अन्य जीव",kind:"point",d:"Three chambers in amphibians and many reptiles; two in fish."}]},
      {id:"ch5_7c",n:"Blood vessels",h:"रक्त वाहिकाएँ",kind:"section",kids:[
        {id:"ch5_7ca",n:"Arteries",h:"धमनी",kind:"point",d:"Carry blood away; thick elastic walls."},
        {id:"ch5_7cb",n:"Veins",h:"शिरा",kind:"point",d:"Bring blood back; have valves."},
        {id:"ch5_7cc",n:"Capillaries",h:"केशिका",kind:"point",d:"One cell thick; exchange takes place."}]},
      {id:"ch5_7d",n:"Blood pressure",h:"रक्तचाप",kind:"point",d:"Normal 120/80 mm Hg; measured by sphygmomanometer."},
      {id:"ch5_7e",n:"Platelets",h:"प्लेटलेट",kind:"point",d:"Clot blood at injuries."},
      {id:"ch5_7f",n:"Lymph",h:"लसीका",kind:"point",d:"Colourless tissue fluid; carries fat and returns excess fluid."}]},
    {id:"ch5_8",n:"Transport in plants",s:"8 · Plant transport",h:"पादप परिवहन",kind:"section",topic:"xylem",kids:[
      {id:"ch5_8a",n:"Xylem",h:"ज़ाइलम",kind:"section",kids:[
        {id:"ch5_8aa",n:"Path",h:"मार्ग",kind:"point",d:"Vessels and tracheids carry water and minerals upward."},
        {id:"ch5_8ab",n:"Root pressure",h:"मूल दाब",kind:"point",d:"Ion uptake draws water in; more important at night."},
        {id:"ch5_8ac",n:"Transpiration pull",h:"वाष्पोत्सर्जन कर्षण",kind:"point",d:"Evaporation from leaves pulls water up; main force by day."}]},
      {id:"ch5_8b",n:"Phloem",h:"फ्लोएम",kind:"section",kids:[
        {id:"ch5_8ba",n:"Translocation",h:"स्थानांतरण",kind:"point",d:"Sucrose and amino acids move through sieve tubes with companion cells."},
        {id:"ch5_8bb",n:"Uses energy",h:"ऊर्जा",kind:"point",d:"ATP loads sucrose; pressure pushes material where needed."}]}]},
    {id:"ch5_9",n:"Excretion",s:"9 · Excretion",h:"उत्सर्जन",kind:"section",topic:"nephron",kids:[
      {id:"ch5_9a",n:"Human system",h:"मानव तंत्र",kind:"point",d:"Two kidneys, two ureters, urinary bladder, urethra."},
      {id:"ch5_9b",n:"Nephron",h:"वृक्काणु",kind:"section",kids:[
        {id:"ch5_9ba",n:"Filtration",h:"निस्यंदन",kind:"point",d:"Capillary cluster in Bowman’s capsule filters blood."},
        {id:"ch5_9bb",n:"Reabsorption",h:"पुनरवशोषण",kind:"point",d:"Glucose, amino acids, salts and water taken back."},
        {id:"ch5_9bc",n:"Volume",h:"आयतन",kind:"point",d:"180 L filtrate daily, only 1–2 L urine."}]},
      {id:"ch5_9c",n:"Artificial kidney",h:"कृत्रिम वृक्क",kind:"point",d:"Dialysis removes wastes by diffusion, without reabsorption."},
      {id:"ch5_9d",n:"Organ donation",h:"अंग दान",kind:"point",d:"Kidney, part of liver or lung can be given while alive; others after death."},
      {id:"ch5_9e",n:"Plant excretion",h:"पादप उत्सर्जन",kind:"point",d:"O₂ and water vapour released; wastes stored in vacuoles, fallen leaves, resins, gums or passed to soil."}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch6:{
  num:6,title:"Control and Coordination",short:"Control",shortHi:"नियंत्रण",pages:"pp. 100–112",
  book:[
    {id:"ch6_1",n:"Nervous system and neurons",s:"1 · Neuron",h:"तंत्रिका कोशिका",kind:"section",topic:"neuron",kids:[
      {id:"ch6_1a",n:"Receptors",h:"ग्राही",kind:"point",d:"Nerve tips in sense organs; gustatory for taste, olfactory for smell."},
      {id:"ch6_1b",n:"Parts",h:"भाग",kind:"section",kids:[
        {id:"ch6_1ba",n:"Dendrite",h:"द्रुमिका",kind:"point",d:"Receives information."},
        {id:"ch6_1bb",n:"Cell body and axon",h:"कोशिका काय व एक्सॉन",kind:"point",d:"Carry the electrical impulse."},
        {id:"ch6_1bc",n:"Synapse",h:"सिनेप्स",kind:"point",topic:"synapse",d:"Chemicals cross the gap and start a new impulse."}]},
      {id:"ch6_1c",n:"Muscle action",h:"पेशी क्रिया",kind:"point",d:"Muscle proteins change shape and arrangement, so the cell shortens."}]},
    {id:"ch6_2",n:"Reflex action",s:"2 · Reflex",h:"प्रतिवर्ती क्रिया",kind:"section",topic:"reflex",kids:[
      {id:"ch6_2a",n:"Meaning",h:"अर्थ",kind:"point",d:"Sudden response without thinking."},
      {id:"ch6_2b",n:"Reflex arc",h:"प्रतिवर्ती चाप",kind:"point",d:"Receptor → sensory nerve → spinal cord → motor nerve → muscle."},
      {id:"ch6_2c",n:"Why useful",h:"महत्व",kind:"point",d:"Faster than thought; information still reaches the brain."}]},
    {id:"ch6_3",n:"Human brain",s:"3 · Brain",h:"मानव मस्तिष्क",kind:"section",topic:"brain",kids:[
      {id:"ch6_3a",n:"Nervous system",h:"तंत्र",kind:"section",kids:[
        {id:"ch6_3aa",n:"Central",h:"केंद्रीय",kind:"point",d:"Brain and spinal cord."},
        {id:"ch6_3ab",n:"Peripheral",h:"परिधीय",kind:"point",d:"Cranial and spinal nerves."}]},
      {id:"ch6_3b",n:"Fore-brain",h:"अग्र मस्तिष्क",kind:"section",kids:[
        {id:"ch6_3ba",n:"Thinking",h:"सोच",kind:"point",d:"Main thinking part; areas for hearing, smell, sight."},
        {id:"ch6_3bb",n:"Association and motor",h:"साहचर्य व प्रेरक",kind:"point",d:"Interprets information and directs voluntary muscles."},
        {id:"ch6_3bc",n:"Hunger centre",h:"भूख केंद्र",kind:"point",d:"Gives the feeling of being full."}]},
      {id:"ch6_3c",n:"Mid and hind brain",h:"मध्य व पश्च",kind:"section",kids:[
        {id:"ch6_3ca",n:"Involuntary actions",h:"अनैच्छिक क्रिया",kind:"point",d:"Controlled by mid-brain and hind-brain."},
        {id:"ch6_3cb",n:"Medulla",h:"मेडुला",kind:"point",d:"Blood pressure, salivation, vomiting."},
        {id:"ch6_3cc",n:"Cerebellum",h:"अनुमस्तिष्क",kind:"point",d:"Precision, posture and balance."}]},
      {id:"ch6_3d",n:"Protection",h:"सुरक्षा",kind:"point",d:"Skull and fluid for the brain; vertebral column for the spinal cord."}]},
    {id:"ch6_4",n:"Coordination in plants",s:"4 · Plant movement",h:"पादपों में समन्वय",kind:"section",topic:"plants",kids:[
      {id:"ch6_4a",n:"Without growth",h:"वृद्धि से स्वतंत्र",kind:"section",kids:[
        {id:"ch6_4aa",n:"Touch-me-not",h:"छुई-मुई",kind:"point",d:"Leaves fold on touch."},
        {id:"ch6_4ab",n:"How",h:"कैसे",kind:"point",d:"Electrical-chemical signal; cells swell or shrink by water."}]},
      {id:"ch6_4b",n:"With growth",h:"वृद्धि आधारित",kind:"section",kids:[
        {id:"ch6_4ba",n:"Tendrils",h:"प्रतान",kind:"point",d:"Slower growth on the touching side makes it coil."},
        {id:"ch6_4bb",n:"Phototropism",h:"प्रकाशानुवर्तन",kind:"point",d:"Shoot towards light, root away."},
        {id:"ch6_4bc",n:"Geotropism",h:"गुरुत्वानुवर्तन",kind:"point",d:"Root down, shoot up."},
        {id:"ch6_4bd",n:"Hydro and chemotropism",h:"जल व रसायन",kind:"point",d:"Growth towards water; pollen tube towards ovule."}]}]},
    {id:"ch6_5",n:"Chemical coordination in plants",s:"5 · Plant hormones",h:"पादप हार्मोन",kind:"section",topic:"plants",kids:[
      {id:"ch6_5a",n:"Why chemicals",h:"रसायन क्यों",kind:"point",d:"Reach all cells and act steadily; nerve impulses cannot."},
      {id:"ch6_5b",n:"Auxin",h:"ऑक्सिन",kind:"point",d:"Made at shoot tip; collects on shady side so the shoot bends to light."},
      {id:"ch6_5c",n:"Gibberellin",h:"जिबरेलिन",kind:"point",d:"Helps stem growth."},
      {id:"ch6_5d",n:"Cytokinin",h:"साइटोकाइनिन",kind:"point",d:"Promotes cell division; high in fruits and seeds."},
      {id:"ch6_5e",n:"Abscisic acid",h:"एब्सिसिक अम्ल",kind:"point",d:"Inhibits growth; causes wilting."}]},
    {id:"ch6_6",n:"Hormones in animals",s:"6 · Animal hormones",h:"जंतु हार्मोन",kind:"section",topic:"hormones",kids:[
      {id:"ch6_6a",n:"Adrenaline",h:"एड्रीनलीन",kind:"point",d:"From adrenal glands; faster heartbeat and breathing for fight or flight."},
      {id:"ch6_6b",n:"Thyroxin",h:"थायरॉक्सिन",kind:"point",d:"Thyroid; needs iodine; regulates metabolism; shortage causes goitre."},
      {id:"ch6_6c",n:"Growth hormone",h:"वृद्धि हार्मोन",kind:"point",d:"Pituitary; shortage in childhood causes dwarfism."},
      {id:"ch6_6d",n:"Sex hormones",h:"लिंग हार्मोन",kind:"point",d:"Testosterone and oestrogen bring puberty changes."},
      {id:"ch6_6e",n:"Insulin",h:"इंसुलिन",kind:"point",d:"Pancreas; controls blood sugar; shortage causes diabetes."},
      {id:"ch6_6f",n:"Hypothalamus",h:"हाइपोथैलेमस",kind:"point",d:"Releasing hormones direct the pituitary."},
      {id:"ch6_6g",n:"Feedback",h:"पुनर्भरण",kind:"point",d:"Hormone amount and timing adjust to the body’s level."}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch7:{
  num:7,title:"How do Organisms Reproduce?",short:"Reproduction",shortHi:"जनन",pages:"pp. 113–127",
  book:[
    {id:"ch7_1",n:"DNA copying and variation",s:"1 · DNA",h:"DNA प्रतिकृति",kind:"section",topic:"copy",kids:[
      {id:"ch7_1a",n:"DNA copy",h:"DNA प्रति",kind:"point",d:"Basic event; DNA holds information for making proteins."},
      {id:"ch7_1b",n:"Cell apparatus",h:"कोशिकीय संरचना",kind:"point",d:"Built along with the copy, then the cell divides."},
      {id:"ch7_1c",n:"Variation",h:"विभिन्नता",kind:"section",kids:[
        {id:"ch7_1ca",n:"Source",h:"स्रोत",kind:"point",d:"Copying is never perfectly exact."},
        {id:"ch7_1cb",n:"Value",h:"महत्व",kind:"point",d:"Helps a species survive changed conditions, e.g. heat-resistant bacteria."}]}]},
    {id:"ch7_2",n:"Fission and fragmentation",s:"2 · Fission",h:"विखंडन",kind:"section",topic:"fission",kids:[
      {id:"ch7_2a",n:"Binary fission",h:"द्विखंडन",kind:"point",d:"Amoeba in any plane; Leishmania in a fixed orientation."},
      {id:"ch7_2b",n:"Multiple fission",h:"बहुखंडन",kind:"point",d:"Plasmodium forms many daughter cells."},
      {id:"ch7_2c",n:"Fragmentation",h:"खंडन",kind:"point",d:"Spirogyra breaks into pieces that grow."}]},
    {id:"ch7_3",n:"Regeneration and budding",s:"3 · Regeneration",h:"पुनर्जनन व मुकुलन",kind:"section",topic:"regen",kids:[
      {id:"ch7_3a",n:"Regeneration",h:"पुनर्जनन",kind:"point",d:"Hydra and Planaria pieces grow whole; not their usual way of reproducing."},
      {id:"ch7_3b",n:"Budding",h:"मुकुलन",kind:"point",topic:"budding",d:"Yeast and Hydra: a bud grows and separates."}]},
    {id:"ch7_4",n:"Vegetative propagation",s:"4 · Vegetative",h:"कायिक प्रवर्धन",kind:"section",topic:"vegetative",kids:[
      {id:"ch7_4a",n:"Natural",h:"प्राकृतिक",kind:"point",d:"Buds on Bryophyllum leaf margin form new plants."},
      {id:"ch7_4b",n:"Artificial",h:"कृत्रिम",kind:"point",d:"Layering and grafting: sugarcane, rose, grapes."},
      {id:"ch7_4c",n:"Advantages",h:"लाभ",kind:"point",d:"Earlier flowering; seedless plants like banana multiply; copies of parent."},
      {id:"ch7_4d",n:"Tissue culture",h:"ऊतक संवर्धन",kind:"point",d:"Cells → callus → plantlets; disease-free ornamentals."}]},
    {id:"ch7_5",n:"Spore formation",s:"5 · Spores",h:"बीजाणु",kind:"section",topic:"spore",kids:[
      {id:"ch7_5a",n:"Rhizopus",h:"राइज़ोपस",kind:"point",d:"Sporangia hold spores; hyphae are not reproductive."},
      {id:"ch7_5b",n:"Thick wall",h:"मोटी भित्ति",kind:"point",d:"Protects spores till a moist surface."},
      {id:"ch7_5c",n:"Asexual",h:"अलैंगिक",kind:"point",d:"All these need only one parent."}]},
    {id:"ch7_6",n:"Why sexual reproduction",s:"6 · Sexual",h:"लैंगिक जनन",kind:"section",topic:"flower",kids:[
      {id:"ch7_6a",n:"Two parents",h:"दो जनक",kind:"point",d:"Combining DNA gives more variation."},
      {id:"ch7_6b",n:"Germ cells",h:"जनन कोशिका",kind:"section",kids:[
        {id:"ch7_6ba",n:"Meiosis",h:"अर्धसूत्री विभाजन",kind:"point",d:"Halves chromosomes so the zygote has the normal number."},
        {id:"ch7_6bb",n:"Male and female gametes",h:"युग्मक",kind:"point",d:"Small motile male; large female with food store."}]}]},
    {id:"ch7_7",n:"Reproduction in flowering plants",s:"7 · Flower",h:"पुष्पी पादप जनन",kind:"section",topic:"flower",kids:[
      {id:"ch7_7a",n:"Parts",h:"भाग",kind:"section",kids:[
        {id:"ch7_7aa",n:"Stamen",h:"पुंकेसर",kind:"point",d:"Male part; makes pollen."},
        {id:"ch7_7ab",n:"Pistil",h:"स्त्रीकेसर",kind:"point",d:"Ovary, style and sticky stigma; ovules hold egg cells."},
        {id:"ch7_7ac",n:"Unisexual or bisexual",h:"एकलिंगी / उभयलिंगी",kind:"point",d:"Papaya, watermelon; Hibiscus, mustard."}]},
      {id:"ch7_7b",n:"Pollination",h:"परागण",kind:"point",d:"Self or cross; by wind, water or animals."},
      {id:"ch7_7c",n:"Fertilisation",h:"निषेचन",kind:"point",d:"Pollen tube reaches the ovule; gametes form zygote."},
      {id:"ch7_7d",n:"After fertilisation",h:"निषेचन के बाद",kind:"section",kids:[
        {id:"ch7_7da",n:"Seed",h:"बीज",kind:"point",d:"Ovule becomes seed with embryo."},
        {id:"ch7_7db",n:"Fruit",h:"फल",kind:"point",d:"Ovary ripens into fruit."},
        {id:"ch7_7dc",n:"Germination",h:"अंकुरण",kind:"point",d:"Embryo grows into seedling."}]}]},
    {id:"ch7_8",n:"Sexual maturation in humans",s:"8 · Puberty",h:"किशोरावस्था",kind:"section",topic:"human",kids:[
      {id:"ch7_8a",n:"Common changes",h:"समान परिवर्तन",kind:"point",d:"Hair in armpits and genital area, oily skin, pimples."},
      {id:"ch7_8b",n:"Girls",h:"लड़कियाँ",kind:"point",d:"Breasts enlarge; menstruation begins."},
      {id:"ch7_8c",n:"Boys",h:"लड़के",kind:"point",d:"Facial hair, voice cracks."},
      {id:"ch7_8d",n:"Why then",h:"क्यों",kind:"point",d:"Body growth slows and reproductive tissues mature."}]},
    {id:"ch7_9",n:"Male reproductive system",s:"9 · Male system",h:"नर जनन तंत्र",kind:"section",topic:"human",kids:[
      {id:"ch7_9a",n:"Testes",h:"वृषण",kind:"point",d:"In scrotum (cooler); make sperm and testosterone."},
      {id:"ch7_9b",n:"Vas deferens and urethra",h:"शुक्रवाहिका व मूत्रमार्ग",kind:"point",d:"Carry sperm; urethra also carries urine."},
      {id:"ch7_9c",n:"Glands",h:"ग्रंथियाँ",kind:"point",d:"Prostate and seminal vesicles give fluid with nutrition."},
      {id:"ch7_9d",n:"Sperm",h:"शुक्राणु",kind:"point",d:"Genetic material and a tail."}]},
    {id:"ch7_10",n:"Female reproductive system",s:"10 · Female system",h:"मादा जनन तंत्र",kind:"section",topic:"human",kids:[
      {id:"ch7_10a",n:"Ovaries",h:"अंडाशय",kind:"point",d:"One egg matures monthly; also make hormones."},
      {id:"ch7_10b",n:"Oviduct",h:"अंडवाहिनी",kind:"point",d:"Carries the egg; fertilisation happens here."},
      {id:"ch7_10c",n:"Uterus",h:"गर्भाशय",kind:"point",d:"Embryo implants in its thick lining."},
      {id:"ch7_10d",n:"Placenta",h:"प्लेसेंटा",kind:"point",d:"Passes glucose and oxygen to embryo and removes wastes."},
      {id:"ch7_10e",n:"Birth",h:"जन्म",kind:"point",d:"After about nine months by uterine contractions."},
      {id:"ch7_10f",n:"Menstruation",h:"ऋतुस्राव",kind:"point",d:"Unused lining sheds monthly, for 2 to 8 days."}]},
    {id:"ch7_11",n:"Reproductive health",s:"11 · Health",h:"जनन स्वास्थ्य",kind:"section",topic:"human",kids:[
      {id:"ch7_11a",n:"STDs",h:"यौन संचारित रोग",kind:"point",d:"Gonorrhoea, syphilis (bacteria); warts, HIV-AIDS (virus); condom lowers risk."},
      {id:"ch7_11b",n:"Contraception",h:"गर्भनिरोधन",kind:"section",kids:[
        {id:"ch7_11ba",n:"Barrier",h:"अवरोधक",kind:"point",d:"Condoms."},
        {id:"ch7_11bb",n:"Hormonal",h:"हार्मोनल",kind:"point",d:"Pills stop egg release; may have side effects."},
        {id:"ch7_11bc",n:"Devices",h:"युक्तियाँ",kind:"point",d:"Loop or copper-T in the uterus."},
        {id:"ch7_11bd",n:"Surgical",h:"शल्य",kind:"point",d:"Blocking vas deferens or fallopian tube."}]},
      {id:"ch7_11c",n:"Sex ratio",h:"लिंग अनुपात",kind:"point",d:"Sex-selective abortion is illegal; prenatal sex determination is banned."},
      {id:"ch7_11d",n:"Population",h:"जनसंख्या",kind:"point",d:"Birth and death rates decide its size."}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch8:{
  num:8,title:"Heredity",short:"Heredity",shortHi:"आनुवंशिकता",pages:"pp. 128–133",
  book:[
    {id:"ch8_1",n:"Variation during reproduction",s:"1 · Variation",h:"विभिन्नता",kind:"section",topic:"variation",kids:[
      {id:"ch8_1a",n:"Two sources",h:"दो स्रोत",kind:"point",d:"Variations inherited from parents plus newly created ones."},
      {id:"ch8_1b",n:"Asexual",h:"अलैंगिक",kind:"point",d:"Only minor differences from DNA copying errors."},
      {id:"ch8_1c",n:"Sexual",h:"लैंगिक",kind:"point",d:"Much greater diversity."},
      {id:"ch8_1d",n:"Survival",h:"उत्तरजीविता",kind:"point",d:"Useful variants survive better, e.g. heat-resistant bacteria; the basis of evolution."}]},
    {id:"ch8_2",n:"Mendel’s experiments",s:"2 · Mendel",h:"मेंडल के प्रयोग",kind:"section",topic:"mendel",kids:[
      {id:"ch8_2a",n:"Why peas",h:"मटर",kind:"point",d:"Clear contrasting characters: tall/short, round/wrinkled, white/violet."},
      {id:"ch8_2b",n:"One trait",h:"एकसंकर",kind:"section",kids:[
        {id:"ch8_2ba",n:"F1 generation",h:"F1 पीढ़ी",kind:"point",d:"All tall; no medium plants."},
        {id:"ch8_2bb",n:"F2 generation",h:"F2 पीढ़ी",kind:"point",d:"Three tall : one short; genotypes 1 TT : 2 Tt : 1 tt."}]},
      {id:"ch8_2c",n:"Dominant and recessive",h:"प्रभावी व अप्रभावी",kind:"point",d:"One T makes a plant tall; short needs tt."},
      {id:"ch8_2d",n:"Two traits",h:"द्विसंकर",kind:"section",topic:"dihybrid",kids:[
        {id:"ch8_2da",n:"F1",h:"F1",kind:"point",d:"All tall with round seeds."},
        {id:"ch8_2db",n:"F2",h:"F2",kind:"point",d:"New combinations appear, 9:3:3:1."},
        {id:"ch8_2dc",n:"Independent inheritance",h:"स्वतंत्र वंशागति",kind:"point",d:"Each trait is inherited separately."}]}]},
    {id:"ch8_3",n:"How traits get expressed",s:"3 · Genes",h:"जीन व लक्षण",kind:"section",topic:"mendel",kids:[
      {id:"ch8_3a",n:"Gene",h:"जीन",kind:"point",d:"A section of DNA that gives information for one protein."},
      {id:"ch8_3b",n:"Gene to trait",h:"जीन से लक्षण",kind:"point",d:"Efficient enzyme → more growth hormone → tall plant."},
      {id:"ch8_3c",n:"Two copies",h:"दो प्रतियाँ",kind:"point",d:"One from each parent; a germ cell carries one."},
      {id:"ch8_3d",n:"Chromosomes",h:"गुणसूत्र",kind:"point",d:"Separate DNA pieces; germ cells take one from each pair and fertilisation restores the number."}]},
    {id:"ch8_4",n:"Sex determination",s:"4 · Sex",h:"लिंग निर्धारण",kind:"section",topic:"sex",kids:[
      {id:"ch8_4a",n:"Varies by species",h:"प्रजाति अनुसार",kind:"section",kids:[
        {id:"ch8_4aa",n:"Temperature",h:"तापमान",kind:"point",d:"Some reptiles."},
        {id:"ch8_4ab",n:"Sex change",h:"लिंग परिवर्तन",kind:"point",d:"Snails."}]},
      {id:"ch8_4b",n:"Humans",h:"मनुष्य",kind:"section",kids:[
        {id:"ch8_4ba",n:"Chromosomes",h:"गुणसूत्र",kind:"point",d:"22 matched pairs and one pair of sex chromosomes."},
        {id:"ch8_4bb",n:"XX and XY",h:"XX व XY",kind:"point",d:"Women XX, men XY."},
        {id:"ch8_4bc",n:"Father decides",h:"पिता से निर्धारण",kind:"point",d:"X from father gives a girl, Y gives a boy; chance is half each."}]}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch9:{
  num:9,title:"Light – Reflection and Refraction",short:"Light",shortHi:"प्रकाश",pages:"pp. 134–160",
  book:[
    {id:"ch9_1",n:"Reflection of light",s:"1 · Reflection",h:"परावर्तन",kind:"section",topic:"reflection",kids:[
      {id:"ch9_1a",n:"Straight path",h:"सीधी रेखा",kind:"point",d:"Light appears to travel as rays; diffraction shows its wave side."},
      {id:"ch9_1b",n:"Laws",h:"नियम",kind:"section",kids:[
        {id:"ch9_1ba",n:"Angles",h:"कोण",kind:"point",d:"Angle of incidence equals angle of reflection."},
        {id:"ch9_1bb",n:"Same plane",h:"एक तल",kind:"point",d:"Incident ray, normal and reflected ray lie in one plane."}]},
      {id:"ch9_1c",n:"Plane mirror image",h:"समतल दर्पण",kind:"point",d:"Virtual, erect, same size, same distance behind, laterally inverted."}]},
    {id:"ch9_2",n:"Spherical mirrors",s:"2 · Mirrors",h:"गोलीय दर्पण",kind:"section",topic:"reflection",kids:[
      {id:"ch9_2a",n:"Types",h:"प्रकार",kind:"section",kids:[
        {id:"ch9_2aa",n:"Concave",h:"अवतल",kind:"point",d:"Reflects from the inner side; converges."},
        {id:"ch9_2ab",n:"Convex",h:"उत्तल",kind:"point",d:"Reflects from the outer side; diverges."}]},
      {id:"ch9_2b",n:"Terms",h:"पद",kind:"section",kids:[
        {id:"ch9_2ba",n:"Pole and centre",h:"ध्रुव व वक्रता केंद्र",kind:"point",d:"P is the mirror’s centre; C is the sphere’s centre."},
        {id:"ch9_2bb",n:"Principal axis",h:"मुख्य अक्ष",kind:"point",d:"Line through P and C."},
        {id:"ch9_2bc",n:"Principal focus",h:"मुख्य फोकस",kind:"point",d:"Parallel rays meet (concave) or appear to come from (convex) F."},
        {id:"ch9_2bd",n:"R and f",h:"वक्रता त्रिज्या",kind:"point",d:"R = 2f."},
        {id:"ch9_2be",n:"Aperture",h:"द्वारक",kind:"point",d:"Diameter of the reflecting surface."}]}]},
    {id:"ch9_3",n:"Image formation by mirrors",s:"3 · Mirror images",h:"दर्पण से प्रतिबिंब",kind:"section",topic:"reflection",kids:[
      {id:"ch9_3a",n:"Ray rules",h:"किरण नियम",kind:"section",kids:[
        {id:"ch9_3aa",n:"Parallel ray",h:"समांतर किरण",kind:"point",d:"Reflects through (or from) the focus."},
        {id:"ch9_3ab",n:"Through focus",h:"फोकस से",kind:"point",d:"Reflects parallel to the axis."},
        {id:"ch9_3ac",n:"Through C",h:"केंद्र से",kind:"point",d:"Returns along the same path."},
        {id:"ch9_3ad",n:"At pole",h:"ध्रुव पर",kind:"point",d:"Reflects at an equal angle with the axis."}]},
      {id:"ch9_3b",n:"Concave mirror",h:"अवतल दर्पण",kind:"section",kids:[
        {id:"ch9_3ba",n:"At infinity",h:"अनंत पर",kind:"point",d:"At F: point-sized, real, inverted."},
        {id:"ch9_3bb",n:"Beyond C",h:"C से परे",kind:"point",d:"Between F and C: smaller, real, inverted."},
        {id:"ch9_3bc",n:"At C",h:"C पर",kind:"point",d:"At C: same size, real, inverted."},
        {id:"ch9_3bd",n:"Between C and F",h:"C व F के बीच",kind:"point",d:"Beyond C: enlarged, real, inverted."},
        {id:"ch9_3be",n:"At F",h:"F पर",kind:"point",d:"Image at infinity."},
        {id:"ch9_3bf",n:"Between P and F",h:"P व F के बीच",kind:"point",d:"Behind mirror: enlarged, virtual, erect."}]},
      {id:"ch9_3c",n:"Convex mirror",h:"उत्तल दर्पण",kind:"point",d:"Always virtual, erect, diminished, between P and F behind the mirror."},
      {id:"ch9_3d",n:"Uses",h:"उपयोग",kind:"section",kids:[
        {id:"ch9_3da",n:"Concave",h:"अवतल",kind:"point",d:"Torches, headlights, shaving, dentist’s mirror, solar furnace."},
        {id:"ch9_3db",n:"Convex",h:"उत्तल",kind:"point",d:"Rear-view mirror: erect image and wide view."}]}]},
    {id:"ch9_4",n:"Sign convention and formula",s:"4 · Mirror formula",h:"दर्पण सूत्र",kind:"section",topic:"reflection",kids:[
      {id:"ch9_4a",n:"New Cartesian signs",h:"चिह्न परिपाटी",kind:"point",d:"Object on the left; distances from P; right and up positive, left and down negative."},
      {id:"ch9_4b",n:"Formula",h:"सूत्र",kind:"point",d:"1/v + 1/u = 1/f."},
      {id:"ch9_4c",n:"Magnification",h:"आवर्धन",kind:"point",d:"m = h′/h = −v/u; negative means real, positive virtual."}]},
    {id:"ch9_5",n:"Refraction of light",s:"5 · Refraction",h:"अपवर्तन",kind:"section",topic:"slab",kids:[
      {id:"ch9_5a",n:"Meaning",h:"अर्थ",kind:"point",d:"Direction changes on entering another medium because speed changes."},
      {id:"ch9_5b",n:"Everyday effects",h:"उदाहरण",kind:"point",d:"Raised coin and pond bottom, bent pencil."},
      {id:"ch9_5c",n:"Glass slab",h:"काँच की पट्टी",kind:"point",d:"Bends towards normal, then away; emergent ray parallel but shifted."},
      {id:"ch9_5d",n:"Laws",h:"नियम",kind:"section",kids:[
        {id:"ch9_5da",n:"Same plane",h:"एक तल",kind:"point",d:"Incident ray, refracted ray and normal."},
        {id:"ch9_5db",n:"Snell’s law",h:"स्नेल नियम",kind:"point",d:"sin i / sin r is constant."}]},
      {id:"ch9_5e",n:"Refractive index",h:"अपवर्तनांक",kind:"section",kids:[
        {id:"ch9_5ea",n:"Speeds",h:"चाल",kind:"point",d:"n₂₁ = v₁/v₂; absolute n = c/v."},
        {id:"ch9_5eb",n:"Optical density",h:"प्रकाशिक घनत्व",kind:"point",d:"Higher n is optically denser; not the same as mass density."},
        {id:"ch9_5ec",n:"Bending",h:"मुड़ना",kind:"point",d:"Rarer to denser: towards normal; denser to rarer: away."}]}]},
    {id:"ch9_6",n:"Spherical lenses",s:"6 · Lenses",h:"गोलीय लेंस",kind:"section",topic:"optics",kids:[
      {id:"ch9_6a",n:"Convex",h:"उत्तल",kind:"point",d:"Thicker in middle; converging."},
      {id:"ch9_6b",n:"Concave",h:"अवतल",kind:"point",d:"Thicker at edges; diverging."},
      {id:"ch9_6c",n:"Terms",h:"पद",kind:"point",d:"Optical centre, principal axis, two foci, focal length, aperture."},
      {id:"ch9_6d",n:"Ray rules",h:"किरण नियम",kind:"section",kids:[
        {id:"ch9_6da",n:"Parallel ray",h:"समांतर किरण",kind:"point",d:"Goes through (or appears from) a focus."},
        {id:"ch9_6db",n:"Through focus",h:"फोकस से",kind:"point",d:"Emerges parallel."},
        {id:"ch9_6dc",n:"Through optical centre",h:"प्रकाशिक केंद्र से",kind:"point",d:"Passes undeviated."}]}]},
    {id:"ch9_7",n:"Image formation by lenses",s:"7 · Lens images",h:"लेंस से प्रतिबिंब",kind:"section",topic:"optics",kids:[
      {id:"ch9_7a",n:"Convex lens",h:"उत्तल लेंस",kind:"section",kids:[
        {id:"ch9_7aa",n:"At infinity",h:"अनंत पर",kind:"point",d:"At F₂: point-sized, real, inverted."},
        {id:"ch9_7ab",n:"Beyond 2F₁",h:"2F₁ से परे",kind:"point",d:"Between F₂ and 2F₂: smaller, real, inverted."},
        {id:"ch9_7ac",n:"At 2F₁",h:"2F₁ पर",kind:"point",d:"At 2F₂: same size, real, inverted."},
        {id:"ch9_7ad",n:"Between F₁ and 2F₁",h:"F₁ व 2F₁ के बीच",kind:"point",d:"Beyond 2F₂: enlarged, real, inverted."},
        {id:"ch9_7ae",n:"At F₁",h:"F₁ पर",kind:"point",d:"Image at infinity."},
        {id:"ch9_7af",n:"Inside F₁",h:"F₁ के भीतर",kind:"point",d:"Same side: enlarged, virtual, erect."}]},
      {id:"ch9_7b",n:"Concave lens",h:"अवतल लेंस",kind:"point",d:"Always virtual, erect, diminished."}]},
    {id:"ch9_8",n:"Lens formula and power",s:"8 · Lens formula",h:"लेंस सूत्र व क्षमता",kind:"section",topic:"power",kids:[
      {id:"ch9_8a",n:"Formula",h:"सूत्र",kind:"point",d:"1/v − 1/u = 1/f."},
      {id:"ch9_8b",n:"Magnification",h:"आवर्धन",kind:"point",d:"m = h′/h = v/u."},
      {id:"ch9_8c",n:"Signs",h:"चिह्न",kind:"point",d:"f positive for convex, negative for concave."},
      {id:"ch9_8d",n:"Power",h:"क्षमता",kind:"section",kids:[
        {id:"ch9_8da",n:"Definition",h:"परिभाषा",kind:"point",d:"P = 1/f in metres; unit dioptre (D)."},
        {id:"ch9_8db",n:"Sign",h:"चिह्न",kind:"point",d:"Convex positive, concave negative."},
        {id:"ch9_8dc",n:"Combination",h:"संयोजन",kind:"point",d:"Powers of lenses in contact add; used in instruments and eye testing."}]}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch10:{
  num:10,title:"The Human Eye and the Colourful World",short:"Human Eye",shortHi:"मानव नेत्र",pages:"pp. 161–170",
  book:[
    {id:"ch10_1",n:"Structure of the human eye",s:"1 · Eye",h:"नेत्र की संरचना",kind:"section",topic:"eyeparts",kids:[
      {id:"ch10_1a",n:"Cornea",h:"कॉर्निया",kind:"point",d:"Transparent front bulge; most refraction happens here."},
      {id:"ch10_1b",n:"Iris and pupil",h:"परितारिका व पुतली",kind:"point",d:"Iris changes pupil size to control light."},
      {id:"ch10_1c",n:"Lens",h:"अभिनेत्र लेंस",kind:"point",d:"Fine focusing."},
      {id:"ch10_1d",n:"Retina",h:"रेटिना",kind:"point",d:"Real inverted image on light-sensitive cells."},
      {id:"ch10_1e",n:"Optic nerve",h:"दृक् तंत्रिका",kind:"point",d:"Sends signals to the brain."}]},
    {id:"ch10_2",n:"Power of accommodation",s:"2 · Accommodation",h:"समंजन क्षमता",kind:"section",topic:"eye",kids:[
      {id:"ch10_2a",n:"Ciliary muscles",h:"पक्ष्माभी पेशी",kind:"section",kids:[
        {id:"ch10_2aa",n:"Far objects",h:"दूर की वस्तु",kind:"point",d:"Muscles relax, lens thin, focal length long."},
        {id:"ch10_2ab",n:"Near objects",h:"पास की वस्तु",kind:"point",d:"Muscles contract, lens thick, focal length short."}]},
      {id:"ch10_2b",n:"Range",h:"परिसर",kind:"point",d:"Near point 25 cm; far point infinity."},
      {id:"ch10_2c",n:"Cataract",h:"मोतियाबिंद",kind:"point",d:"Cloudy lens in old age; removed by surgery."}]},
    {id:"ch10_3",n:"Defects of vision and correction",s:"3 · Defects",h:"दृष्टि दोष",kind:"section",topic:"eye",kids:[
      {id:"ch10_3a",n:"Myopia",h:"निकट-दृष्टि",kind:"section",kids:[
        {id:"ch10_3aa",n:"Problem",h:"समस्या",kind:"point",d:"Distant objects blurred; image in front of retina."},
        {id:"ch10_3ab",n:"Causes",h:"कारण",kind:"point",d:"Lens too curved or eyeball long."},
        {id:"ch10_3ac",n:"Correction",h:"निवारण",kind:"point",d:"Concave lens."}]},
      {id:"ch10_3b",n:"Hypermetropia",h:"दीर्घ-दृष्टि",kind:"section",kids:[
        {id:"ch10_3ba",n:"Problem",h:"समस्या",kind:"point",d:"Near objects blurred; image behind retina."},
        {id:"ch10_3bb",n:"Causes",h:"कारण",kind:"point",d:"Focal length too long or eyeball small."},
        {id:"ch10_3bc",n:"Correction",h:"निवारण",kind:"point",d:"Convex lens."}]},
      {id:"ch10_3c",n:"Presbyopia",h:"जरा-दूरदृष्टिता",kind:"section",kids:[
        {id:"ch10_3ca",n:"Cause",h:"कारण",kind:"point",d:"Ciliary muscles weaken and lens stiffens with age."},
        {id:"ch10_3cb",n:"Bifocals",h:"द्विफोकसी",kind:"point",d:"Upper concave for distance, lower convex for reading."}]},
      {id:"ch10_3d",n:"Other options",h:"अन्य उपाय",kind:"point",d:"Contact lenses or surgery."},
      {id:"ch10_3e",n:"Eye donation",h:"नेत्रदान",kind:"point",d:"Within 4–6 hours after death; restores sight to corneal blind people."}]},
    {id:"ch10_4",n:"Refraction through a prism",s:"4 · Prism",h:"प्रिज़्म",kind:"section",topic:"prism",kids:[
      {id:"ch10_4a",n:"Angle of prism",h:"प्रिज़्म कोण",kind:"point",d:"Angle between the two refracting faces."},
      {id:"ch10_4b",n:"Two bends",h:"दो अपवर्तन",kind:"point",d:"Towards normal on entry, away on exit."},
      {id:"ch10_4c",n:"Angle of deviation",h:"विचलन कोण",kind:"point",d:"Angle between incident and emergent directions."}]},
    {id:"ch10_5",n:"Dispersion and rainbow",s:"5 · Dispersion",h:"वर्ण-विक्षेपण",kind:"section",topic:"prism",kids:[
      {id:"ch10_5a",n:"Spectrum",h:"स्पेक्ट्रम",kind:"point",d:"VIBGYOR; red bends least, violet most."},
      {id:"ch10_5b",n:"Newton’s experiment",h:"न्यूटन का प्रयोग",kind:"point",d:"A second inverted prism recombines colours into white light."},
      {id:"ch10_5c",n:"Rainbow",h:"इंद्रधनुष",kind:"point",d:"Droplets refract, disperse, reflect internally, refract again; opposite the Sun."}]},
    {id:"ch10_6",n:"Atmospheric refraction",s:"6 · Atmosphere",h:"वायुमंडलीय अपवर्तन",kind:"section",topic:"scatter",kids:[
      {id:"ch10_6a",n:"Hot air wavering",h:"गर्म हवा",kind:"point",d:"Changing refractive index makes objects flicker."},
      {id:"ch10_6b",n:"Twinkling of stars",h:"तारों का टिमटिमाना",kind:"point",d:"Point source; apparent position keeps changing."},
      {id:"ch10_6c",n:"Planets steady",h:"ग्रह",kind:"point",d:"Extended sources; variations average out."},
      {id:"ch10_6d",n:"Early sunrise, late sunset",h:"अग्रिम सूर्योदय",kind:"point",d:"Sun visible about 2 minutes before and after; disc looks flattened."}]},
    {id:"ch10_7",n:"Scattering of light",s:"7 · Scattering",h:"प्रकाश प्रकीर्णन",kind:"section",topic:"scatter",kids:[
      {id:"ch10_7a",n:"Tyndall effect",h:"टिंडल प्रभाव",kind:"point",d:"Beam visible through fine particles: smoky room, forest mist."},
      {id:"ch10_7b",n:"Particle size",h:"कण आकार",kind:"point",d:"Fine particles scatter blue; larger ones longer wavelengths or white."},
      {id:"ch10_7c",n:"Blue sky",h:"नीला आकाश",kind:"point",d:"Air molecules scatter short wavelengths most; sky looks dark very high up."},
      {id:"ch10_7d",n:"Red danger signals",h:"लाल संकेत",kind:"point",d:"Red is scattered least, seen from far."}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch11:{
  num:11,title:"Electricity",short:"Electricity",shortHi:"विद्युत",pages:"pp. 171–194",
  book:[
    {id:"ch11_1",n:"Current and circuit",s:"1 · Current",h:"धारा व परिपथ",kind:"section",topic:"ohm",kids:[
      {id:"ch11_1a",n:"Current",h:"विद्युत धारा",kind:"section",kids:[
        {id:"ch11_1aa",n:"Meaning",h:"अर्थ",kind:"point",d:"Rate of flow of charge, I = Q/t."},
        {id:"ch11_1ab",n:"Unit",h:"मात्रक",kind:"point",d:"Ampere (A) = 1 coulomb per second; mA, µA."},
        {id:"ch11_1ac",n:"Charge",h:"आवेश",kind:"point",d:"Coulomb, about 6 × 10¹⁸ electrons."},
        {id:"ch11_1ad",n:"Direction",h:"दिशा",kind:"point",d:"Opposite to the flow of electrons."}]},
      {id:"ch11_1b",n:"Circuit",h:"परिपथ",kind:"point",d:"Continuous closed path."},
      {id:"ch11_1c",n:"Ammeter",h:"ऐमीटर",kind:"point",d:"Measures current; connected in series."}]},
    {id:"ch11_2",n:"Potential difference",s:"2 · Voltage",h:"विभवांतर",kind:"section",topic:"ohm",kids:[
      {id:"ch11_2a",n:"Meaning",h:"अर्थ",kind:"point",d:"Work done per unit charge, V = W/Q."},
      {id:"ch11_2b",n:"Unit",h:"मात्रक",kind:"point",d:"Volt = 1 joule per coulomb."},
      {id:"ch11_2c",n:"Source",h:"स्रोत",kind:"point",d:"Chemical action in a cell or battery."},
      {id:"ch11_2d",n:"Voltmeter",h:"वोल्टमीटर",kind:"point",d:"Connected in parallel."},
      {id:"ch11_2e",n:"Circuit symbols",h:"प्रतीक",kind:"point",d:"Cell, battery, key, joint, crossing, bulb, resistor, rheostat, ammeter, voltmeter."}]},
    {id:"ch11_3",n:"Ohm’s law and resistance",s:"3 · Ohm’s law",h:"ओम का नियम",kind:"section",topic:"ohm",kids:[
      {id:"ch11_3a",n:"Law",h:"नियम",kind:"point",d:"V ∝ I at constant temperature; V = IR."},
      {id:"ch11_3b",n:"V–I graph",h:"आलेख",kind:"point",d:"Straight line through the origin."},
      {id:"ch11_3c",n:"Resistance",h:"प्रतिरोध",kind:"point",d:"Opposes flow of charge; unit ohm (Ω) = 1 V/A."},
      {id:"ch11_3d",n:"Rheostat",h:"धारा नियंत्रक",kind:"point",d:"Changes resistance to control current."}]},
    {id:"ch11_4",n:"Factors and resistivity",s:"4 · Resistivity",h:"प्रतिरोधकता",kind:"section",topic:"resistance",kids:[
      {id:"ch11_4a",n:"Factors",h:"कारक",kind:"section",kids:[
        {id:"ch11_4aa",n:"Length",h:"लंबाई",kind:"point",d:"R ∝ l."},
        {id:"ch11_4ab",n:"Area",h:"क्षेत्रफल",kind:"point",d:"R ∝ 1/A."},
        {id:"ch11_4ac",n:"Material",h:"पदार्थ",kind:"point",d:"R = ρl/A."}]},
      {id:"ch11_4b",n:"Resistivity",h:"प्रतिरोधकता",kind:"point",d:"Unit Ω m; property of the material, changes with temperature."},
      {id:"ch11_4c",n:"Materials",h:"पदार्थ",kind:"section",kids:[
        {id:"ch11_4ca",n:"Conductors",h:"चालक",kind:"point",d:"Metals, very low ρ; copper and aluminium for transmission."},
        {id:"ch11_4cb",n:"Alloys",h:"मिश्रधातु",kind:"point",d:"Higher ρ, do not oxidise easily: heating elements."},
        {id:"ch11_4cc",n:"Insulators",h:"विद्युतरोधी",kind:"point",d:"Very high ρ: rubber, glass."}]}]},
    {id:"ch11_5",n:"Resistors in series",s:"5 · Series",h:"श्रेणीक्रम",kind:"section",topic:"series",kids:[
      {id:"ch11_5a",n:"Current",h:"धारा",kind:"point",d:"Same through each resistor."},
      {id:"ch11_5b",n:"Voltage",h:"विभवांतर",kind:"point",d:"V = V₁ + V₂ + V₃."},
      {id:"ch11_5c",n:"Equivalent",h:"तुल्य प्रतिरोध",kind:"point",d:"Rs = R₁ + R₂ + R₃; more than any one."},
      {id:"ch11_5d",n:"Drawback",h:"कमी",kind:"point",d:"One break stops all; devices cannot get different currents."}]},
    {id:"ch11_6",n:"Resistors in parallel",s:"6 · Parallel",h:"पार्श्वक्रम",kind:"section",topic:"series",kids:[
      {id:"ch11_6a",n:"Voltage",h:"विभवांतर",kind:"point",d:"Same across each resistor."},
      {id:"ch11_6b",n:"Current",h:"धारा",kind:"point",d:"I = I₁ + I₂ + I₃."},
      {id:"ch11_6c",n:"Equivalent",h:"तुल्य प्रतिरोध",kind:"point",d:"1/Rp = 1/R₁ + 1/R₂ + 1/R₃; less than the smallest."},
      {id:"ch11_6d",n:"Advantage",h:"लाभ",kind:"point",d:"Each appliance works independently at full voltage."}]},
    {id:"ch11_7",n:"Heating effect of current",s:"7 · Heating",h:"तापीय प्रभाव",kind:"section",topic:"heating",kids:[
      {id:"ch11_7a",n:"Joule’s law",h:"जूल का नियम",kind:"point",d:"H = I²Rt (also VIt)."},
      {id:"ch11_7b",n:"Why heat",h:"ऊष्मा क्यों",kind:"point",d:"In a resistive circuit source energy turns into heat."},
      {id:"ch11_7c",n:"Devices",h:"उपकरण",kind:"point",d:"Iron, toaster, oven, kettle, heater."},
      {id:"ch11_7d",n:"Bulb",h:"बल्ब",kind:"point",d:"Tungsten filament (melts at 3380 °C) in nitrogen or argon."},
      {id:"ch11_7e",n:"Fuse",h:"फ्यूज़",kind:"point",d:"In series; melts and breaks the circuit when current is too high."}]},
    {id:"ch11_8",n:"Electric power and energy",s:"8 · Power",h:"विद्युत शक्ति",kind:"section",topic:"heating",kids:[
      {id:"ch11_8a",n:"Power",h:"शक्ति",kind:"point",d:"P = VI = I²R = V²/R."},
      {id:"ch11_8b",n:"Unit",h:"मात्रक",kind:"point",d:"Watt = 1 V × 1 A; kilowatt = 1000 W."},
      {id:"ch11_8c",n:"Energy",h:"ऊर्जा",kind:"point",d:"Power × time."},
      {id:"ch11_8d",n:"Commercial unit",h:"यूनिट",kind:"point",d:"1 kWh = 3.6 × 10⁶ J."}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch12:{
  num:12,title:"Magnetic Effects of Electric Current",short:"Magnetism",shortHi:"चुंबकीय प्रभाव",pages:"pp. 195–207",
  book:[
    {id:"ch12_1",n:"Magnetic field and field lines",s:"1 · Field",h:"चुंबकीय क्षेत्र",kind:"section",topic:"magnet",kids:[
      {id:"ch12_1a",n:"Oersted",h:"ओर्स्टेड",kind:"point",d:"A current deflects a compass: electricity and magnetism are linked."},
      {id:"ch12_1b",n:"Poles",h:"ध्रुव",kind:"point",d:"North and south; like repel, unlike attract."},
      {id:"ch12_1c",n:"Field",h:"क्षेत्र",kind:"point",d:"Region around a magnet where its force is felt; has magnitude and direction."},
      {id:"ch12_1d",n:"Field lines",h:"क्षेत्र रेखाएँ",kind:"section",kids:[
        {id:"ch12_1da",n:"Direction",h:"दिशा",kind:"point",d:"Out of north, into south; south to north inside; closed curves."},
        {id:"ch12_1db",n:"Strength",h:"प्रबलता",kind:"point",d:"Crowded lines mean a stronger field."},
        {id:"ch12_1dc",n:"No crossing",h:"नहीं काटतीं",kind:"point",d:"A point cannot have two directions."}]}]},
    {id:"ch12_2",n:"Field of a straight conductor",s:"2 · Straight wire",h:"सीधे चालक का क्षेत्र",kind:"section",topic:"field",kids:[
      {id:"ch12_2a",n:"Pattern",h:"प्रतिरूप",kind:"point",d:"Concentric circles around the wire."},
      {id:"ch12_2b",n:"Current",h:"धारा",kind:"point",d:"Larger current, stronger field; reversing it reverses the field."},
      {id:"ch12_2c",n:"Distance",h:"दूरी",kind:"point",d:"Field weakens farther away."},
      {id:"ch12_2d",n:"Right-hand thumb rule",h:"दक्षिण-हस्त अंगुष्ठ नियम",kind:"point",d:"Thumb along current, curled fingers give field direction."}]},
    {id:"ch12_3",n:"Circular loop and coil",s:"3 · Loop",h:"वृत्ताकार पाश",kind:"section",topic:"field",kids:[
      {id:"ch12_3a",n:"Loop",h:"पाश",kind:"point",d:"Circles grow away from the wire; nearly straight lines at the centre."},
      {id:"ch12_3b",n:"Turns",h:"फेरे",kind:"point",d:"A coil of n turns gives n times the field."}]},
    {id:"ch12_4",n:"Solenoid and electromagnet",s:"4 · Solenoid",h:"परिनालिका",kind:"section",topic:"solenoid",kids:[
      {id:"ch12_4a",n:"Solenoid",h:"परिनालिका",kind:"point",d:"Many turns of insulated wire in a cylinder."},
      {id:"ch12_4b",n:"Field",h:"क्षेत्र",kind:"point",d:"Like a bar magnet: ends act as N and S poles."},
      {id:"ch12_4c",n:"Inside",h:"भीतर",kind:"point",d:"Parallel lines: uniform field."},
      {id:"ch12_4d",n:"Electromagnet",h:"विद्युत चुंबक",kind:"point",d:"Soft iron magnetised inside the current-carrying coil."}]},
    {id:"ch12_5",n:"Force on a conductor",s:"5 · Force",h:"चालक पर बल",kind:"section",topic:"flhr",kids:[
      {id:"ch12_5a",n:"Effect",h:"प्रभाव",kind:"point",d:"A current-carrying conductor in a magnetic field feels a force."},
      {id:"ch12_5b",n:"Direction",h:"दिशा",kind:"point",d:"Reverses with current or field."},
      {id:"ch12_5c",n:"Maximum",h:"अधिकतम",kind:"point",d:"When current is at right angles to the field."},
      {id:"ch12_5d",n:"Fleming’s left-hand rule",h:"फ्लेमिंग वाम-हस्त नियम",kind:"point",d:"Forefinger field, middle finger current, thumb force."},
      {id:"ch12_5e",n:"Devices",h:"उपकरण",kind:"point",d:"Motor, generator, loudspeaker, microphone, meters."},
      {id:"ch12_5f",n:"In medicine",h:"चिकित्सा",kind:"point",d:"Heart and brain fields; MRI imaging."}]},
    {id:"ch12_6",n:"Domestic electric circuits",s:"6 · Domestic circuits",h:"घरेलू विद्युत परिपथ",kind:"section",topic:"domestic",kids:[
      {id:"ch12_6a",n:"Wires",h:"तार",kind:"section",kids:[
        {id:"ch12_6aa",n:"Live",h:"विद्युन्मय",kind:"point",d:"Red insulation."},
        {id:"ch12_6ab",n:"Neutral",h:"उदासीन",kind:"point",d:"Black insulation; 220 V between live and neutral."},
        {id:"ch12_6ac",n:"Earth",h:"भूसंपर्क",kind:"point",d:"Green; drains leakage from metal bodies, prevents shock."}]},
      {id:"ch12_6b",n:"Layout",h:"विन्यास",kind:"point",d:"Meter, main fuse, main switch; separate 15 A and 5 A circuits."},
      {id:"ch12_6c",n:"Parallel",h:"पार्श्वक्रम",kind:"point",d:"Equal voltage and separate switches."},
      {id:"ch12_6d",n:"Safety",h:"सुरक्षा",kind:"section",kids:[
        {id:"ch12_6da",n:"Short circuit",h:"लघुपथन",kind:"point",d:"Live and neutral touch; current rises sharply."},
        {id:"ch12_6db",n:"Overloading",h:"अतिभारण",kind:"point",d:"Too many appliances on one socket or a voltage surge."},
        {id:"ch12_6dc",n:"Fuse",h:"फ्यूज़",kind:"point",d:"Melts and cuts off excess current."}]}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ch13:{
  num:13,title:"Our Environment",short:"Environment",shortHi:"हमारा पर्यावरण",pages:"pp. 208–217",
  book:[
    {id:"ch13_1",n:"Ecosystem and components",s:"1 · Ecosystem",h:"पारितंत्र",kind:"section",topic:"pyramid",kids:[
      {id:"ch13_1a",n:"Meaning",h:"अर्थ",kind:"point",d:"Living things and their physical surroundings interacting."},
      {id:"ch13_1b",n:"Components",h:"घटक",kind:"section",kids:[
        {id:"ch13_1ba",n:"Biotic",h:"जैव",kind:"point",d:"Plants, animals, microorganisms."},
        {id:"ch13_1bb",n:"Abiotic",h:"अजैव",kind:"point",d:"Temperature, rainfall, wind, soil, minerals."}]},
      {id:"ch13_1c",n:"Types",h:"प्रकार",kind:"section",kids:[
        {id:"ch13_1ca",n:"Natural",h:"प्राकृतिक",kind:"point",d:"Forest, pond, lake."},
        {id:"ch13_1cb",n:"Artificial",h:"कृत्रिम",kind:"point",d:"Garden, crop field, aquarium."}]},
      {id:"ch13_1d",n:"Roles",h:"भूमिका",kind:"section",kids:[
        {id:"ch13_1da",n:"Producers",h:"उत्पादक",kind:"point",d:"Green plants and some bacteria make food by photosynthesis."},
        {id:"ch13_1db",n:"Consumers",h:"उपभोक्ता",kind:"point",d:"Herbivores, carnivores, omnivores, parasites."},
        {id:"ch13_1dc",n:"Decomposers",h:"अपघटक",kind:"point",d:"Bacteria and fungi return simple substances to soil."}]}]},
    {id:"ch13_2",n:"Food chains and webs",s:"2 · Food chains",h:"आहार श्रृंखला",kind:"section",topic:"web",kids:[
      {id:"ch13_2a",n:"Food chain",h:"आहार श्रृंखला",kind:"point",d:"A series of organisms feeding on one another."},
      {id:"ch13_2b",n:"Trophic levels",h:"पोषी स्तर",kind:"section",kids:[
        {id:"ch13_2ba",n:"First",h:"प्रथम",kind:"point",d:"Producers."},
        {id:"ch13_2bb",n:"Second",h:"द्वितीय",kind:"point",d:"Herbivores."},
        {id:"ch13_2bc",n:"Third and fourth",h:"तृतीय व चतुर्थ",kind:"point",d:"Small then larger carnivores."}]},
      {id:"ch13_2c",n:"Food web",h:"आहार जाल",kind:"point",d:"Many interlinked chains."}]},
    {id:"ch13_3",n:"Energy flow",s:"3 · Energy",h:"ऊर्जा प्रवाह",kind:"section",topic:"pyramid",kids:[
      {id:"ch13_3a",n:"Capture",h:"ग्रहण",kind:"point",d:"Green plants convert about 1% of sunlight into food energy."},
      {id:"ch13_3b",n:"10% law",h:"10% नियम",kind:"point",d:"About 10% passes to the next level; the rest is lost."},
      {id:"ch13_3c",n:"One way",h:"एकदिशीय",kind:"point",d:"Energy does not return to an earlier level."},
      {id:"ch13_3d",n:"Short chains",h:"छोटी श्रृंखला",kind:"point",d:"Three or four levels; most individuals are producers."}]},
    {id:"ch13_4",n:"Biological magnification",s:"4 · Magnification",h:"जैव आवर्धन",kind:"section",topic:"web",kids:[
      {id:"ch13_4a",n:"Entry",h:"प्रवेश",kind:"point",d:"Pesticides wash into soil and water and enter plants."},
      {id:"ch13_4b",n:"Build-up",h:"संचय",kind:"point",d:"Non-degradable chemicals concentrate at each level."},
      {id:"ch13_4c",n:"Humans",h:"मनुष्य",kind:"point",d:"At the top, so we collect the most."}]},
    {id:"ch13_5",n:"Ozone layer depletion",s:"5 · Ozone",h:"ओज़ोन परत",kind:"section",topic:"ozone",kids:[
      {id:"ch13_5a",n:"Ozone",h:"ओज़ोन",kind:"point",d:"O₃; poisonous near ground but a shield high up."},
      {id:"ch13_5b",n:"Protection",h:"सुरक्षा",kind:"point",d:"Blocks UV rays that cause skin cancer."},
      {id:"ch13_5c",n:"Formation",h:"निर्माण",kind:"point",d:"UV splits O₂; free O joins O₂."},
      {id:"ch13_5d",n:"Depletion",h:"क्षय",kind:"point",d:"CFCs from refrigerants and fire extinguishers; sharp fall in the 1980s."},
      {id:"ch13_5e",n:"Action",h:"कदम",kind:"point",d:"1987 UNEP agreement froze CFC production at 1986 levels."}]},
    {id:"ch13_6",n:"Managing waste",s:"6 · Waste",h:"कचरा प्रबंधन",kind:"section",topic:"waste",kids:[
      {id:"ch13_6a",n:"Biodegradable",h:"जैव निम्नीकरणीय",kind:"point",d:"Broken down by biological processes."},
      {id:"ch13_6b",n:"Non-biodegradable",h:"अजैव निम्नीकरणीय",kind:"point",d:"Plastics persist or harm; enzymes are specific."},
      {id:"ch13_6c",n:"Why more waste",h:"कारण",kind:"point",d:"Changed lifestyle, disposables and packaging."},
      {id:"ch13_6d",n:"Disposable cups",h:"डिस्पोज़ेबल कप",kind:"point",d:"Plastic cups, then kulhads (lost topsoil), then paper cups."}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
},
ix8:{
  num:13,title:"Earth as a System: Energy, Matter, and Life",short:"Earth System",shortHi:"पृथ्वी तंत्र",pages:"pp. 253–267",
  book:[
    {id:"ix8_1",n:"Earth’s spheres",s:"1 · Spheres",h:"पृथ्वी के मंडल",kind:"section",topic:"spheres",kids:[
      {id:"ix8_1a",n:"Geosphere",h:"स्थलमंडल",kind:"point",d:"Rocks, soil, landforms and interior."},
      {id:"ix8_1b",n:"Hydrosphere",h:"जलमंडल",kind:"point",d:"Oceans, rivers, lakes, groundwater."},
      {id:"ix8_1c",n:"Cryosphere",h:"हिममंडल",kind:"point",d:"Glaciers, snow, polar ice."},
      {id:"ix8_1d",n:"Atmosphere",h:"वायुमंडल",kind:"point",d:"The surrounding air."},
      {id:"ix8_1e",n:"Biosphere",h:"जैवमंडल",kind:"point",d:"Living things and their habitats."},
      {id:"ix8_1f",n:"Interaction",h:"परस्पर क्रिया",kind:"point",d:"A change in one sphere affects others: less snow, less lake water, less grass."}]},
    {id:"ix8_2",n:"Solar radiation",s:"2 · Radiation",h:"सौर विकिरण",kind:"section",topic:"spectrum",kids:[
      {id:"ix8_2a",n:"EM waves",h:"विद्युत चुंबकीय तरंगें",kind:"point",d:"Travel through vacuum at 3 × 10⁸ m/s."},
      {id:"ix8_2b",n:"Spectrum",h:"स्पेक्ट्रम",kind:"point",d:"Gamma, X, UV, visible, IR, microwave, radio."},
      {id:"ix8_2c",n:"Reaching Earth",h:"पृथ्वी पर",kind:"section",kids:[
        {id:"ix8_2ca",n:"UV",h:"पराबैंगनी",kind:"point",d:"Mostly absorbed by ozone."},
        {id:"ix8_2cb",n:"Visible",h:"दृश्य",kind:"point",d:"Powers photosynthesis, warms land and water."},
        {id:"ix8_2cc",n:"Infrared",h:"अवरक्त",kind:"point",d:"Warms the surface; re-radiated heat is partly trapped."}]},
      {id:"ix8_2d",n:"Insolation",h:"सूर्यातप",kind:"point",d:"Radiation reaching the surface, at most about 1 kW/m²."},
      {id:"ix8_2e",n:"Solar constant",h:"सौर स्थिरांक",kind:"point",d:"About 1.4 kW/m² at the top of the atmosphere."}]},
    {id:"ix8_3",n:"Uneven heating",s:"3 · Heating",h:"असमान तापन",kind:"section",topic:"heating",kids:[
      {id:"ix8_3a",n:"Albedo",h:"एल्बिडो",kind:"section",kids:[
        {id:"ix8_3aa",n:"Meaning",h:"अर्थ",kind:"point",d:"Fraction of sunlight reflected."},
        {id:"ix8_3ab",n:"High and low",h:"उच्च व निम्न",kind:"point",d:"Snow and ice stay cool; black soil and ocean warm up."}]},
      {id:"ix8_3b",n:"Re-radiation",h:"पुनर्विकिरण",kind:"point",d:"Concrete gives out heat at night; mud houses stay cooler."},
      {id:"ix8_3c",n:"Urban heat island",h:"नगरीय ऊष्मा द्वीप",kind:"point",d:"Built-up cities are warmer than rural areas."},
      {id:"ix8_3d",n:"Latitude",h:"अक्षांश",kind:"point",d:"Rays concentrate at the equator, spread out at the poles; tilt gives seasons."}]},
    {id:"ix8_4",n:"Role of the atmosphere",s:"4 · Atmosphere",h:"वायुमंडल की भूमिका",kind:"section",topic:"heating",kids:[
      {id:"ix8_4a",n:"Composition",h:"संघटन",kind:"point",d:"78% nitrogen, 21% oxygen, argon, CO₂, water vapour."},
      {id:"ix8_4b",n:"Layers",h:"परतें",kind:"section",kids:[
        {id:"ix8_4ba",n:"Troposphere",h:"क्षोभमंडल",kind:"point",d:"0–12 km; weather; temperature falls with height."},
        {id:"ix8_4bb",n:"Stratosphere",h:"समताप मंडल",kind:"point",d:"12–50 km; ozone; temperature rises with height."},
        {id:"ix8_4bc",n:"Higher layers",h:"ऊपरी परतें",kind:"point",d:"Mesosphere, thermosphere, exosphere."}]},
      {id:"ix8_4c",n:"Greenhouse effect",h:"ग्रीनहाउस प्रभाव",kind:"point",d:"CO₂, methane and water vapour trap heat; excess causes warming."},
      {id:"ix8_4d",n:"Ozone hole",h:"ओज़ोन छिद्र",kind:"point",d:"CFCs thinned it over Antarctica; Montreal Protocol is helping recovery."}]},
    {id:"ix8_5",n:"Winds and ocean currents",s:"5 · Winds",h:"पवन व महासागरीय धाराएँ",kind:"section",topic:"breeze",kids:[
      {id:"ix8_5a",n:"Cause",h:"कारण",kind:"point",d:"Uneven heating creates pressure differences."},
      {id:"ix8_5b",n:"Local winds",h:"स्थानीय पवन",kind:"section",kids:[
        {id:"ix8_5ba",n:"Valley breeze",h:"घाटी समीर",kind:"point",d:"Day: warm slopes, air moves up."},
        {id:"ix8_5bb",n:"Mountain breeze",h:"पर्वत समीर",kind:"point",d:"Night: cool air flows down."}]},
      {id:"ix8_5c",n:"Planetary winds",h:"भूमंडलीय पवन",kind:"section",kids:[
        {id:"ix8_5ca",n:"Pressure belts",h:"वायुदाब पेटियाँ",kind:"point",d:"Low at equator and 60°, high at 30° and poles."},
        {id:"ix8_5cb",n:"Deflection",h:"विक्षेपण",kind:"point",d:"Right in the north, left in the south, due to rotation."}]},
      {id:"ix8_5d",n:"Ocean currents",h:"महासागरीय धाराएँ",kind:"section",kids:[
        {id:"ix8_5da",n:"Drivers",h:"कारण",kind:"point",d:"Winds, temperature, salinity, rotation, land masses."},
        {id:"ix8_5db",n:"Gyres",h:"गायर",kind:"point",d:"Clockwise in the north, anticlockwise in the south."},
        {id:"ix8_5dc",n:"Climate",h:"जलवायु",kind:"point",d:"Carry heat and nutrients; North Atlantic Drift keeps ports ice-free."}]}]},
    {id:"ix8_6",n:"Biogeochemical cycles",s:"6 · Cycles",h:"जैव-भू-रासायनिक चक्र",kind:"section",topic:"cycles",kids:[
      {id:"ix8_6a",n:"Meaning",h:"अर्थ",kind:"point",d:"Matter cycles between living and non-living parts."},
      {id:"ix8_6b",n:"Water",h:"जल चक्र",kind:"section",kids:[
        {id:"ix8_6ba",n:"Steps",h:"चरण",kind:"point",d:"Evaporation, transpiration, condensation, precipitation, infiltration, runoff."},
        {id:"ix8_6bb",n:"Climate change",h:"जलवायु परिवर्तन",kind:"point",d:"Heavier rain in places, drought elsewhere, rising seas."}]},
      {id:"ix8_6c",n:"Carbon",h:"कार्बन चक्र",kind:"section",kids:[
        {id:"ix8_6ca",n:"Fast cycle",h:"तीव्र चक्र",kind:"point",d:"Photosynthesis, respiration, decomposition."},
        {id:"ix8_6cb",n:"Slow cycle",h:"मंद चक्र",kind:"point",d:"Fossil fuels formed over millions of years."},
        {id:"ix8_6cc",n:"Ocean",h:"महासागर",kind:"point",d:"Absorbs CO₂; plankton and shells store it."},
        {id:"ix8_6cd",n:"Human effect",h:"मानव प्रभाव",kind:"point",d:"Burning and deforestation raised CO₂ from 315 to 420 ppm."}]},
      {id:"ix8_6d",n:"Nitrogen",h:"नाइट्रोजन चक्र",kind:"section",kids:[
        {id:"ix8_6da",n:"Fixation",h:"स्थिरीकरण",kind:"point",d:"Rhizobium, Azotobacter and lightning; Haber-Bosch."},
        {id:"ix8_6db",n:"Nitrification",h:"नाइट्रीकरण",kind:"point",d:"Ammonia to nitrite to nitrate."},
        {id:"ix8_6dc",n:"Assimilation",h:"स्वांगीकरण",kind:"point",d:"Plants take it up; animals get it from food."},
        {id:"ix8_6dd",n:"Ammonification",h:"अमोनीकरण",kind:"point",d:"Decomposers return ammonia."},
        {id:"ix8_6de",n:"Denitrification",h:"विनाइट्रीकरण",kind:"point",d:"Pseudomonas release nitrogen gas."}]},
      {id:"ix8_6e",n:"Oxygen",h:"ऑक्सीजन चक्र",kind:"section",kids:[
        {id:"ix8_6ea",n:"Used",h:"उपयोग",kind:"point",d:"Respiration, combustion, oxide formation."},
        {id:"ix8_6eb",n:"Restored",h:"पुनःस्थापन",kind:"point",d:"Photosynthesis."}]}]},
    {id:"ix8_7",n:"Human impact",s:"7 · Human impact",h:"मानव प्रभाव",kind:"section",topic:"cycles",kids:[
      {id:"ix8_7a",n:"Oceans",h:"महासागर",kind:"point",d:"Extra CO₂ makes water acidic; warm water absorbs less."},
      {id:"ix8_7b",n:"Eutrophication",h:"सुपोषण",kind:"point",d:"Fertiliser nitrates cause algal blooms that starve fish of oxygen."},
      {id:"ix8_7c",n:"Deforestation",h:"वनोन्मूलन",kind:"point",d:"Less rain, soil erosion, habitat and biodiversity loss."},
      {id:"ix8_7d",n:"Smog",h:"धूम कोहरा",kind:"point",d:"Vehicle fumes in sunlight make harmful ground-level ozone."},
      {id:"ix8_7e",n:"Restoring balance",h:"संतुलन",kind:"point",d:"Renewables, saving water and energy, trees, reuse; Mission LiFE."}]}
  ],
  xlinks:[],lesson:{},kc:{},images:{},prac:{nodes:[],items:[]}
}
})})(typeof module==="object"&&module.exports?require("./va-chapter-map.js"):globalThis.VA_CHAPTER_MAPS);
