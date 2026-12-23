/* Interactive chapter mind map — the COMPLETE NCERT chapter as a 4-level tree:
   chapter → book sections (3.x) → subsections (3.x.y) → contents (activities, figures, tables,
   boxes, exercises, key points), with cross-links between related nodes and per-node attachments
   (source-grounded lesson sections, 2D images, 3D views, simulators, practicals) read at runtime
   from the registry, window.__va2d.map, window.VA_SIM_CORE.SIMS and the chapter lesson module.
   DATA.ix.ix2.book is the hand-authored inventory of every node in printed Chapter 3
   ("Tissues in Action", pp. 28–47) — see docs/ch2-ncert-inventory.md. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;if(root)root.VA_CHAPTER_MAPS=api})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const DATA={ix:{ix1:{
  num:2,title:"Cell: The Building Block of Life",pages:"pp. 8–27",
  lessonClass:"cell-lesson",sectionsClass:"cell-section",lessonGlobal:"VA_CELL_CONTENT",
  book:[
    {id:"c0",n:"Chapter opener (p.8)",h:"अध्याय परिचय",kind:"box",kids:[
      {id:"c0a",n:"Think It Over · 4 big questions",h:"सोचिए",kind:"box",d:"Where does a cell come from? How did technology open the world beyond the naked eye? How is the cell the structural and functional unit of life? How does a cell multiply?"},
      {id:"c0b",n:"Life's origin: Puga Valley hot springs",h:"जीवन की उत्पत्ति",kind:"point",d:"Ladakh's near-boiling springs resemble early Earth (about 3.5 billion years ago). Heat-loving unicellular bacteria (thermophiles) live there. Birbal Sahni Institute scientists found rapid calcium carbonate deposits that may have protected early molecules and helped form the first membrane."},
      {id:"c0c",n:"Unicellular vs multicellular",h:"एककोशिकीय व बहुकोशिकीय",kind:"point",d:"Bacteria and yeast are one cell. Plants, fish, birds and humans are millions of cells working together."},
      {id:"c0d",n:"Cell → tissue → organ → organ system",h:"संगठन के स्तर",kind:"point",d:"Example: nasal pores, nasal cavity, trachea and lungs form the respiratory system. The cell remains the basic unit."}]},
    {id:"c1",n:"2.1 How to Study Cells? (pp.9–11)",s:"2.1 Studying cells",h:"कोशिका का अध्ययन",kind:"section",topic:"microscope",kids:[
      {id:"c1a",n:"Limit of resolution of eye = 0.1 mm",h:"विभेदन सीमा",kind:"point",topic:"scale",d:"Seen from about 25 cm (near point), two points closer than 0.1 mm look like one."},
      {id:"c1b",n:"Size scale: atom → rocket · Fig 2.1",h:"आकार का पैमाना",kind:"figure",topic:"scale",d:"Atoms ~0.1 nm · ribosomes ~10s of nm · most bacteria ~1 µm · plant and animal cells 10–100 µm · fish egg ~1 mm."},
      {id:"c1c",n:"Robert Hooke, 1665 — cork 'cells'",h:"रॉबर्ट हुक",kind:"point",topic:"discovery",d:"His self-designed microscope (about 200–300×) showed small box-like compartments in cork; he named them cells."},
      {id:"c1d",n:"Light microscope parts · Fig 2.2",h:"प्रकाश सूक्ष्मदर्शी",kind:"figure",d:"Eyepiece, body tube, coarse and fine adjustment knobs, objective lens, stage, mirror, handle, base. Total magnification = eyepiece × objective (10× × 10× = 100×)."},
      {id:"c1e",n:"Electron microscope · Fig 2.3, Fig 2.4",h:"इलेक्ट्रॉन सूक्ष्मदर्शी",kind:"figure",d:"Uses an electron beam instead of light to show nanometre detail. Fig 2.4: Colocasia leaf stomata under a scanning electron microscope."},
      {id:"c1f",n:"Activity 2.1 · estimate cell size",h:"कोशिका का आकार आँकना",kind:"activity",topic:"scale",d:"Cell size = field diameter (µm) ÷ number of cells across it. 1 mm = 1000 µm, so 5000 µm ÷ 25 cells = 200 µm."},
      {id:"c1g",n:"Resolution · contrast · magnification",h:"विभेदन · विपर्यास · आवर्धन",kind:"point",topic:"scale",d:"The three features whose improvement made microscopes powerful. Resolution = clarity; contrast = difference in brightness between parts."}]},
    {id:"c2",n:"2.2 Structure of a Cell (pp.11–14)",s:"2.2 Cell boundary",h:"कोशिका की संरचना",kind:"section",kids:[
      {id:"c21",n:"2.2.1 Cell (plasma) membrane",h:"कोशिका झिल्ली",kind:"section",topic:"osmosis",kids:[
        {id:"c21a",n:"Thin, selectively permeable boundary",h:"वर्णात्मक पारगम्य",kind:"point",d:"Every cell has it. It defines the cell, protects its contents and lets only some substances through."},
        {id:"c21b",n:"Activity 2.2 · potato osmosis · Fig 2.5",h:"आलू परासरण प्रयोग",kind:"activity",d:"In plain water the potato piece swells and gains weight; in 20% salt or sugar solution it shrinks and loses weight."},
        {id:"c21c",n:"Diffusion: high → low concentration",h:"विसरण",kind:"point",d:"Net movement of particles down a concentration gradient; needs no membrane."},
        {id:"c21d",n:"Osmosis: water across a membrane",h:"परासरण",kind:"point",d:"Diffusion of water through a selectively permeable membrane, from dilute to concentrated solution. Roots take in soil water this way."},
        {id:"c21e",n:"Isotonic · hypo · hyper · Fig 2.6",h:"समपरासारी · अल्प · अति",kind:"figure",d:"Isotonic: same outside and inside, no net change. Hypotonic (less solute outside): water enters, cell swells. Hypertonic (more solute outside): water leaves, cell shrinks."},
        {id:"c21f",n:"Fluid-mosaic model · Fig 2.7",h:"तरल-मोज़ेक मॉडल",kind:"figure",d:"7–10 nm thick. Lipid bilayer (water-loving heads out, water-repelling tails in) with embedded gatekeeper proteins. Molecules move (fluid); arrangement is tile-like (mosaic)."}]},
      {id:"c22",n:"2.2.2 Cell wall",h:"कोशिका भित्ति",kind:"section",topic:"osmosis",kids:[
        {id:"c22a",n:"Activity 2.3 · onion & cheek · Fig 2.8",h:"प्याज व गाल कोशिकाएँ",kind:"activity",d:"Safranin for onion / Rhoeo peel, methylene blue for cheek cells. Plant cells are box-shaped and regular; cheek cells irregular."},
        {id:"c22b",n:"20% sugar: plasmolysis · Fig 2.9",h:"जीवद्रव्यकुंचन",kind:"figure",d:"Plant cell keeps its outline while the membrane and contents shrink away from the wall (the term plasmolysis is extra to this text). The cheek cell, with no wall, shrinks."},
        {id:"c22c",n:"Rigid yet permeable; made of cellulose",h:"सेल्युलोज़",kind:"point",d:"Withstands wind and rain, keeps plants upright, lets water and dissolved minerals pass. Dietary cellulose is roughage."},
        {id:"c22d",n:"Also in fungi and bacteria",h:"कवक व जीवाणु",kind:"point",d:"Animal cells have no wall, so they can change shape."},
        {id:"c22e",n:"Pause and Ponder 1–3",h:"रुकिए, सोचिए",kind:"box",d:"Why fixed plants need a wall; a plant cell with a flexible wall; why potato pieces must be equal in size and weighed first."}]}]},
    {id:"c3",n:"2.3 The Cell Interior (p.15)",s:"2.3 Cell interior",h:"कोशिका का भीतरी भाग",kind:"section",topic:"cell",kids:[
      {id:"c3a",n:"3 basics: membrane · cytoplasm · nucleus",h:"तीन मूल भाग",kind:"point",d:"Cytoplasm is the jelly-like substance holding organelles."},
      {id:"c3b",n:"Activity 2.4 · Table 2.1 · Fig 2.10",h:"तीन कोशिकाओं की तुलना",kind:"activity",d:"Compare bacterial, plant and animal cells: membrane, wall, cytoplasm, nucleus or nucleoid, membrane-bound organelles."},
      {id:"c3c",n:"Prokaryotic cell: 1–10 µm, nucleoid",h:"प्रोकैरियोटिक",kind:"point",d:"No membrane-bound nucleus or organelles; usually unicellular. DNA is a single circular molecule in the nucleoid."},
      {id:"c3d",n:"Eukaryotic cell: 10–100 µm · Table 2.2",h:"यूकैरियोटिक",kind:"table",d:"Membrane-bound nucleus and organelles; unicellular or multicellular."},
      {id:"c3e",n:"Cytoskeleton & cell inclusions",h:"कोशिका कंकाल",kind:"box",d:"Fibres give shape, movement and internal transport. Inclusions: starch, calcium oxalate or silica crystals."},
      {id:"c3f",n:"Acellular: virus · viroid · prion",h:"अकोशिकीय",kind:"box",d:"Virus = genetic material + protein coat. Viroid = genetic material, no coat. Prion = misfolded protein, no genetic material."}]},
    {id:"c4",n:"2.3.1 Organelles (pp.16–20)",s:"2.3.1 Organelles",h:"कोशिकांग",kind:"section",topic:"organelles",kids:[
      {id:"c41",n:"Nucleus — coded instructions · Fig 2.11",h:"केन्द्रक",kind:"section",kids:[
        {id:"c41a",n:"Double membrane with nuclear pores",h:"केन्द्रक झिल्ली",kind:"point",d:"Pores allow exchange between nucleus and cytoplasm."},
        {id:"c41b",n:"Nucleolus makes ribosomal subunits",h:"केन्द्रिका",kind:"point",d:"One large and one small subunit join in the cytoplasm to make a ribosome."},
        {id:"c41c",n:"Chromatin → chromosomes → DNA · Fig 2.12",h:"क्रोमैटिन · गुणसूत्र",kind:"figure",d:"Chromatin threads condense into chromosomes before division. Chromosomes = DNA + proteins. Genes are functional segments of DNA."},
        {id:"c41d",n:"Mature RBC has no nucleus",h:"लाल रक्त कोशिका",kind:"box",d:"More room for haemoglobin; cannot repair or divide; lives about 120 days."},
        {id:"c41e",n:"Venter 2010: synthetic DNA cell",h:"कृत्रिम डी.एन.ए.",kind:"box",d:"Lab-made copy of Mycoplasma mycoides DNA ran a related bacterium whose own DNA was removed. DNA controls the cell; only the DNA was synthetic."}]},
      {id:"c42",n:"Ribosomes — protein factories",h:"राइबोसोम",kind:"point",d:"Free in cytoplasm or on the ER; site of protein synthesis. No membrane."},
      {id:"c43",n:"Endoplasmic reticulum · Fig 2.13",h:"अन्तर्द्रव्यी जालिका",kind:"section",d:"Network continuous with the outer nuclear membrane; makes and transports proteins, lipids and some hormones.",kids:[
        {id:"c43a",n:"RER: ribosomes → proteins",h:"खुरदरी ER",kind:"point",d:"Protein synthesis and secretion, e.g. pancreatic cells."},
        {id:"c43b",n:"SER: no ribosomes → fats, hormones",h:"चिकनी ER",kind:"point",d:"Synthesis and storage of fats and hormones."}]},
      {id:"c44",n:"Golgi apparatus — packaging centre",h:"गॉल्जी उपकरण",kind:"point",d:"Stacked flat sacs that modify, sort and pack proteins and lipids into vesicles for transport, secretion or lysosomes. Camillo Golgi saw it in 1898 in barn owl nerve cells."},
      {id:"c45",n:"Lysosomes — clean-up system",h:"लाइसोसोम",kind:"point",d:"Single-membrane sacs of enzymes that digest waste and worn-out parts. Sperm enzymes help break the egg's outer layer."},
      {id:"c46",n:"Mitochondria — powerhouse · Fig 2.14",h:"माइटोकॉन्ड्रिया",kind:"figure",d:"Smooth outer and folded inner membrane (cristae = more area). Cellular respiration releases energy stored as ATP."},
      {id:"c47",n:"Plastids",h:"लवक",kind:"section",kids:[
        {id:"c47a",n:"Chloroplast: stroma, chlorophyll · Fig 2.15",h:"हरितलवक",kind:"figure",d:"Double membrane; disc-shaped membranes hold chlorophyll for photosynthesis; sugars and starch stored in stroma."},
        {id:"c47b",n:"Chromoplast: yellow, orange, red",h:"वर्णीलवक",kind:"point",d:"Colours flowers and fruits; attracts pollinators and seed dispersers."},
        {id:"c47c",n:"Leucoplast: colourless storage",h:"अवर्णीलवक",kind:"point",d:"Stores starch, oils or proteins, e.g. potato and taro."},
        {id:"c47d",n:"Own DNA + ribosomes (like mitochondria)",h:"अपना डी.एन.ए.",kind:"point",d:"Similarity to bacteria suggests a shared evolutionary history."}]},
      {id:"c48",n:"Vacuoles — storage and support",h:"रसधानी",kind:"point",d:"Large central vacuole in mature plant cells holds cell sap and keeps the cell firm; water loss causes wilting. Animal vacuoles are small and temporary."},
      {id:"c49",n:"Pause and Ponder 4–5",h:"रुकिए, सोचिए",kind:"box",d:"Do white flowers have pigment? Draw a plant or animal cell from the clues."}]},
    {id:"c5",n:"2.4 How Cells Grow and Divide (p.21)",s:"2.4 Cell division",h:"कोशिका वृद्धि व विभाजन",kind:"section",topic:"division",kids:[
      {id:"c5a",n:"Cells replace old and damaged cells",h:"मरम्मत व वृद्धि",kind:"point",d:"Growth happens mainly because cells divide, not only because they get bigger."},
      {id:"c5b",n:"Activity 2.5 · onion root tip · Fig 2.16",h:"प्याज मूल शीर्ष",kind:"activity",d:"Aceto-alcohol (1:3) → 70% ethanol → dilute HCl → aceto-carmine → warm → squash → observe. Acids and flame: teacher supervision."},
      {id:"c5c",n:"Stages seen in root tip · Fig 2.17",h:"विभाजन अवस्थाएँ",kind:"figure",d:"Hundreds of billions of body cells are replaced daily. Eukaryotes divide in an orderly cell cycle."},
      {id:"c51",n:"2.4.1 Cell division",h:"कोशिका विभाजन",kind:"section",kids:[
        {id:"c51a",n:"Mitosis: 2 identical cells · Fig 2.18",h:"समसूत्री",kind:"figure",d:"Same DNA and chromosome number as the parent. For growth, repair, maintenance and asexual reproduction."},
        {id:"c51b",n:"Meiosis: 4 gametes, half set · Fig 2.19",h:"अर्धसूत्री",kind:"figure",d:"Two divisions, reproductive organs only (testes, ovaries, anthers). Creates variation; fertilisation restores the number."},
        {id:"c51c",n:"Errors: tumours, genetic disorders",h:"विभाजन में त्रुटि",kind:"point",topic:"cancer",d:"Faulty mitosis: tumours, abnormal chromosome number. Faulty meiosis: genetic disorders, pregnancy loss, reduced fertility."},
        {id:"c51d",n:"Cell culture",h:"कोशिका संवर्धन",kind:"box",d:"Growing cells in a sterile nutrient medium with controlled temperature and pH: research, medicines, vaccines, food."},
        {id:"c51e",n:"Scientist: Arun Kumar Sharma",h:"अरुण कुमार शर्मा",kind:"box",d:"Indian botanist; methods to study plant chromosomes; Shanti Swarup Bhatnagar award and Padma Bhushan."},
        {id:"c51f",n:"Pause and Ponder 6–7",h:"रुकिए, सोचिए",kind:"box",d:"Why many small mitochondria (surface area)? What if skin cells divided by meiosis?"}]}]},
    {id:"c6",n:"2.5 Cell Theory (p.24)",s:"2.5 Cell theory",h:"कोशिका सिद्धान्त",kind:"section",topic:"discovery",kids:[
      {id:"c6a",n:"Schleiden 1838 · Schwann 1839",h:"श्लाइडेन · श्वान",kind:"point",d:"All plants (Schleiden) and all animals (Schwann) are made of cells."},
      {id:"c6b",n:"Virchow 1855: cells from cells",h:"विरचो",kind:"point",d:"New cells form only from pre-existing cells."},
      {id:"c6c",n:"3 postulates of Cell Theory",h:"तीन अभिगृहीत",kind:"point",d:"1) All organisms are made of one or more cells. 2) The cell is the unit of structure and function. 3) All cells arise from pre-existing cells."},
      {id:"c61",n:"2.5.1 Do cells live forever?",h:"कोशिका का जीवनकाल",kind:"section",topic:"cancer",kids:[
        {id:"c61a",n:"Contact inhibition; lost in cancer",h:"संस्पर्श संदमन",kind:"point",d:"Animal cells usually stop dividing on contact. Cancer cells do not. Plant cells, with rigid walls, do not show contact inhibition."},
        {id:"c61b",n:"Programmed cell death (PCD)",h:"नियोजित कोशिका मृत्यु",kind:"box",d:"Controlled self-destruction; separates the fingers in an embryo."},
        {id:"c61c",n:"Benign vs malignant tumours",h:"अर्बुद",kind:"box",d:"Malignant tumours invade tissues and spread to other parts."},
        {id:"c61d",n:"Haberlandt 1902: totipotency",h:"पूर्णशक्तता",kind:"box",d:"A living plant cell can grow into a whole plant: the basis of plant tissue culture."}]}]},
    {id:"c7",n:"At a Glance · 11 takeaways",s:"At a Glance",h:"सारांश",kind:"box",kids:[
      {id:"c7a",n:"Cell = unit of structure and function",h:"मूल इकाई",kind:"point"},
      {id:"c7b",n:"Prokaryote vs eukaryote",h:"दो प्रकार",kind:"point",d:"Nucleoid and no membrane-bound organelles vs true nucleus and organelles."},
      {id:"c7c",n:"Membrane in all; wall in some",h:"झिल्ली व भित्ति",kind:"point",d:"Wall: plants, fungi, bacteria."},
      {id:"c7d",n:"Nucleus, cytoplasm, organelles, plastids",h:"कोशिकांग",kind:"point"},
      {id:"c7e",n:"Mitosis 2 cells · meiosis 4 cells",h:"विभाजन",kind:"point"},
      {id:"c7f",n:"Controlled growth vs cancer",h:"कैंसर",kind:"point"}]},
    {id:"c8",n:"Revise, Reflect, Refine · Q1–Q16",s:"Exercises Q1–16",h:"अभ्यास",kind:"section",kids:[
      {id:"c8a",n:"Q1–Q2 differences · cells X and Y",h:"अन्तर व परासरण",kind:"exercise",d:"Membrane/wall, RER/SER, chloroplast/chromoplast; why one animal cell swells and another shrinks."},
      {id:"c8b",n:"Q3–Q5 · Fig 2.20 · pairs · plastids",h:"चित्र व लवक",kind:"exercise",d:"Fig 2.20 labelling, organelle pairs, Renu vs Rohit on plastids in roots."},
      {id:"c8c",n:"Q6–Q7 organelles that carry DNA",h:"डी.एन.ए. वाले अंग",kind:"exercise",d:"Compare mitochondria and chloroplasts; choose the pair containing DNA."},
      {id:"c8d",n:"Q8 carrot osmosis · Fig 2.21",h:"गाजर प्रयोग",kind:"exercise",d:"Hypothesis, improvement, and why one carrot turns limp."},
      {id:"c8e",n:"Q9–Q10 table · potato cups · Fig 2.22",h:"आलू कप",kind:"exercise",d:"Bacterial vs animal structures; why water collects in raw but not boiled potato cups."},
      {id:"c8f",n:"Q11–Q13 matching · mitochondria · tumours",h:"तर्क प्रश्न",kind:"exercise",d:"Wrong organelle–function pair; cell without mitochondria; can plants get tumours?"},
      {id:"c8g",n:"Q14–Q16 membrane path · gametes · amla",h:"अनुप्रयोग",kind:"exercise",d:"ER → Golgi → membrane pathway; gametes by mitosis; preserving amla and lemon by osmosis."}]},
    {id:"c9",n:"The Journey Beyond · 4 projects",s:"Journey Beyond",h:"आगे की यात्रा",kind:"box",kids:[
      {id:"c9a",n:"Animate cell division digitally",h:"एनिमेशन",kind:"point"},
      {id:"c9b",n:"Low-cost 'synthetic cell' model",h:"कोशिका मॉडल",kind:"point"},
      {id:"c9c",n:"Mitosis / meiosis team model",h:"टीम मॉडल",kind:"point"},
      {id:"c9d",n:"Nukkad natak on organelles",h:"नुक्कड़ नाटक",kind:"point"}]},
    {id:"c10",n:"The Quest Continues…",h:"खोज जारी है",kind:"box",d:"Can a synthetic cell be built from non-living chemicals, and what ethical issues would follow?"},
    {id:"cx",n:"Beyond the book · not for exams",s:"Beyond the book",h:"पुस्तक से आगे",kind:"box",d:"Enrichment from outside the textbook.",kids:[
      {id:"cxa",n:"Aquaporins: water channels (Nobel 2003)",h:"जल चैनल",kind:"point",d:"Peter Agre: special membrane proteins speed up water movement in osmosis. nobelprize.org/prizes/chemistry/2003"},
      {id:"cxb",n:"Ribosome structure (Nobel 2009)",h:"वेंकी रामकृष्णन",kind:"point",d:"India-born Venki Ramakrishnan shared the Chemistry Nobel for mapping the ribosome. nobelprize.org/prizes/chemistry/2009"},
      {id:"cxc",n:"Autophagy: self-cleaning (Nobel 2016)",h:"स्वभक्षण",kind:"point",d:"Yoshinori Ohsumi showed how cells recycle their own parts using the lysosome-like vacuole. nobelprize.org/prizes/medicine/2016"},
      {id:"cxd",n:"Cell-death genes (Nobel 2002)",h:"कोशिका मृत्यु जीन",kind:"point",d:"Brenner, Horvitz and Sulston: genes that control organ development and programmed cell death. nobelprize.org/prizes/medicine/2002"}]}
  ],
  xlinks:[
    ["c21d","c8a","swell or shrink"],["c21d","c8d","carrot"],["c21d","c8e","potato cups"],["c21d","cxa","water channels"],
    ["c22","c8a","membrane vs wall"],["c43","c8g","membrane path"],["c44","c8g","membrane path"],["c46","c47a","both double membrane, own DNA"],
    ["c46","c8f","no mitochondria?"],["c47","c8b","plastids"],["c41c","c51a","chromosomes divide"],["c51b","c8g","gametes"],
    ["c61a","c51c","tumours"],["c45","cxc","recycling"],["c42","cxb","ribosome"],["c61b","cxd","PCD"],["c1c","c6a","cells discovered → theory"]
  ],
  lesson:{0:["c1"],1:["c0","c6"],2:["c3","c3b"],3:["c21","c22"],4:["c4"],5:["c5","c51"],6:["c61"]},
  kc:{0:["c1c"],1:["c3b"],2:["c3c","c3d"],3:["c4","c41","c46","c47a","c43","c48","c21","c22"],4:["c21","c21a"],5:["c51","c51c"],6:["c41e","c51d"]},
  images:{"c6":["class9/biology/cell_discovery"],"c21f":["class9/biology/cell_membrane"],"c21e":["class9/biology/osmosis_tonicity"],"c41":["class9/biology/cell_nucleus"],"c46":["class9/biology/cell_mitochondria"],"c51":["class10/biology/cell_cycle_division"],"c1d":["class9/biology/compound_microscope"]},
  prac:{nodes:["c22a"],items:[{act:"lab",n:4,label:"Practical 4 · stained mounts"},{act:"lab",n:"cell-osmosis",label:"Potato osmosis · record data"},{act:"lab",n:"cell-size",label:"Cell-size inquiry"}]}
},
ix2:{
  num:3,title:"Tissues in Action",pages:"pp. 28–47",lessonGlobal:"VA_TISSUE_CONTENT",
  lessonClass:"tissue-lesson",sectionsClass:"tissue-section",
  book:[
    {id:"b0",n:"Chapter opener · Tissues in Action (p.28)",s:"Chapter opener",h:"अध्याय परिचय",kind:"box",kids:[
      {id:"b0a",n:"Cell → tissue → organ → system → organism",h:"संगठन के स्तर",kind:"point",d:"Similar cells form a tissue, tissues form organs, organs form organ systems, systems form an organism. In amoeba one cell does everything."},
      {id:"b0b",n:"Tissue · division of labour",h:"ऊतक · श्रम विभाजन",kind:"point",d:"A tissue is a group of similar cells working together for a specific function. Sharing the work makes the body more efficient."},
      {id:"b0c",n:"Think It Over · 3 questions",h:"सोचिए",kind:"box",d:"Why study cells and tissues? How and why do plant and animal tissues differ? How does division of labour relate to structure and function?"}]},
    {id:"b1",n:"3.1 Why are Plant and Animal Tissues Different? (p.29)",s:"3.1 Plant vs animal",h:"पादप व जंतु ऊतक",kind:"section",kids:[
      {id:"b1a",n:"Cell wall support vs flexible movement",h:"सहारा बनाम गति",kind:"point",d:"Plants are fixed and need rigid cell walls. Animals mostly move; cells without walls can change shape."},
      {id:"b1b",n:"Nutrition: photosynthesis vs digestion",h:"पोषण",kind:"point",d:"Plants have tissues for using solar energy; animals have tissues for digesting food."},
      {id:"b1c",n:"Different transport and growth",h:"परिवहन व वृद्धि",kind:"point",d:"Transport tissues differ, and so do the tissues responsible for growth."},
      {id:"b21b",n:"Scientist: B. G. L. Swamy",h:"बी. जी. एल. स्वामी",kind:"box",d:"Indian botanist (plant morphology and anatomy). His Kannada book Hasuru Honnu won the Kendra Sahitya Akademi Award in 1978."}]},
    {id:"b2",n:"3.2 Tissues for Growth in Plants (pp.29–33)",s:"3.2 Plant tissues",h:"पादप ऊतक",kind:"section",kids:[
      {id:"b2i",n:"Meristem: length · girth · regrowth",h:"विभज्योतक",kind:"point",d:"Actively dividing cells form meristematic tissue."},
      {id:"b21",n:"3.2.1 Apical meristem — length",h:"शीर्षस्थ विभज्योतक",kind:"section",topic:"meristem",kids:[
        {id:"b21a",n:"Activity 3.1 · Table 3.1 · Fig 3.1–3.2",h:"प्याज जड़ प्रयोग",kind:"activity",d:"Onions in two jars; cut jar B's root tips by 1 cm on day 3. A keeps growing, B stops: roots grow from their tips."},
        {id:"b21c",n:"Root and shoot tips · Fig 3.3",h:"जड़ व तना शीर्ष",kind:"figure",d:"Dividing cells at the tips increase the length of roots and shoots."}]},
      {id:"b22",n:"3.2.2 Lateral meristem — girth",h:"पार्श्व विभज्योतक",kind:"section",topic:"plant-support",kids:[
        {id:"b22a",n:"Annual growth rings · Fig 3.4",h:"वार्षिक वलय",kind:"figure",d:"Counting rings estimates a tree's age; wide and narrow rings show good and poor years."},
        {id:"b22b",n:"Ring of dividing cells widens the stem",h:"मोटाई में वृद्धि",kind:"point",d:"New cells form both inside and outside the ring."}]},
      {id:"b23",n:"3.2.3 Intercalary — regrowth",h:"अंतर्वेशी विभज्योतक",kind:"section",topic:"growth",kids:[
        {id:"b23a",n:"Node, internode, new branches · Fig 3.5",h:"पर्वसंधि व पर्व",kind:"figure",d:"Found at the base of an internode or just above a node. A node is where leaves or branches arise."},
        {id:"b23b",n:"Hedge and lawn regrowth · Fig 3.6",h:"घास का पुनः उगना",kind:"figure",d:"Grass grows back after mowing or grazing."},
        {id:"b23c",n:"Meristem cells: features",h:"कोशिका के लक्षण",kind:"point",d:"Small, thin walls, large nucleus, dense cytoplasm, usually no vacuoles, tightly packed: ready for rapid division."},
        {id:"b23d",n:"Differentiation → permanent tissue",h:"विभेदन",kind:"point",d:"Cells that stop dividing specialise for support, transport or storage."}]},
      {id:"b24",n:"3.2.4 Permanent tissues",h:"स्थायी ऊतक",kind:"section",topic:"plant-support",kids:[
        {id:"b24a",n:"Sunflower stem T.S. · Fig 3.7",h:"सूरजमुखी तना",kind:"figure",d:"Simple tissues have one cell type; complex tissues have more than one."},
        {id:"b24b",n:"Protective: epidermis",h:"रक्षी ऊतक · बाह्यत्वचा",kind:"point",d:"Single flat layer with waxy cuticle. Root hairs absorb water; stomata exchange gases and transpire, creating the pull in xylem."},
        {id:"b24c",n:"Supporting: 3 simple tissues · Fig 3.8",h:"सहायक ऊतक",kind:"figure",d:"Parenchyma: living, thin walls, spaces; stores food, photosynthesises, helps aquatic plants float. Collenchyma: living, pectin-thickened corners; flexible. Sclerenchyma: lignified, mostly dead; hard (coconut husk, walnut shell)."},
        {id:"b24d",n:"Conducting: xylem & phloem · Fig 3.9",h:"संवहन ऊतक",kind:"figure",topic:"xylem",d:"Xylem (water, minerals): tracheids, vessels, parenchyma (only living part), fibres. Phloem (food): sieve tubes, companion cells, parenchyma, fibres."},
        {id:"b24e",n:"Tissue systems · Fig 3.10",h:"ऊतक तंत्र",kind:"figure",d:"Dermal (outer cover), ground (main body: parenchyma, collenchyma, sclerenchyma), vascular (xylem and phloem)."},
        {id:"b31b",n:"Scientists: Guha Mukherjee & Maheshwari",h:"परागकोश संवर्धन",kind:"box",d:"Sipra Guha Mukherjee and S. C. Maheshwari grew a complete plant by anther culture: a breakthrough for crop improvement."},
        {id:"b31c",n:"Cork cambium → bark",h:"कॉर्क कैम्बियम · छाल",kind:"box",d:"Older stems form cork: dead, compact cells impermeable to water and gases."},
        {id:"b24f",n:"Pause and Ponder 1–4",h:"रुकिए, सोचिए",kind:"box",d:"Coconut husk vs coriander stalk; thick cuticle in desert vs water plants; how dead xylem lifts water; no stomata."}]}]},
    {id:"b3",n:"3.3 Animal Tissues (pp.34–38)",s:"3.3 Animal tissues",h:"जंतु ऊतक",kind:"section",kids:[
      {id:"b3i",n:"Try it: blink · fist · breath · touch",h:"करके देखें",kind:"point",d:"Which tissue moves, senses, exchanges oxygen and holds the body together?"},
      {id:"b31",n:"3.3.1 Epithelial tissue",h:"उपकला ऊतक",kind:"section",topic:"epithelial",kids:[
        {id:"b31d",n:"Closely packed cover and lining",h:"आवरण व अस्तर",kind:"point",d:"Covers the body and lines mouth, lungs, blood vessels and intestine; keeps germs out and reduces water loss."},
        {id:"b31a",n:"Table 3.2 · 5 functions · Fig 3.11",h:"पाँच कार्य",kind:"table",d:"Exchange: one thin flat layer (lungs, blood vessels). Protection: many layers (skin). Secretion: glands. Sensory: receptor cells with cilia. Absorption: tall cells (small intestine)."}]},
      {id:"b32",n:"3.3.2 Connective tissue",h:"संयोजी ऊतक",kind:"section",topic:"connective",kids:[
        {id:"b32a",n:"Matrix: blood vs bone · Fig 3.12",h:"आधात्री",kind:"figure",d:"Blood: fluid matrix (plasma 55%, formed elements 45%). Bone: rigid matrix with calcium and phosphorus compounds."},
        {id:"b32b",n:"Activity 3.2 · Table 3.3 · blood",h:"रक्त",kind:"activity",d:"A cut clots; infection swells; exercise speeds breathing and reddens the face."},
        {id:"b32d",n:"RBC · platelets · WBC",h:"रक्त कोशिकाएँ",kind:"point",d:"RBC: haemoglobin, live about 4 months. Platelets: clotting. WBC: fight infection, form pus."},
        {id:"b32c",n:"Activity 3.3 · Table 3.4",h:"हड्डी, उपास्थि, कंडरा, स्नायु",kind:"activity",d:"Bone supports. Cartilage is flexible, cushions. Tendon joins muscle to bone. Ligament joins bone to bone."}]},
      {id:"b33",n:"3.3.3 Muscular tissue · Fig 3.13",h:"पेशी ऊतक",kind:"section",topic:"muscle-nerve",kids:[
        {id:"b33a",n:"Skeletal: voluntary, striated",h:"कंकाल पेशी",kind:"point",d:"Long, cylindrical, unbranched, many nuclei, light and dark bands."},
        {id:"b33b",n:"Smooth: involuntary, spindle-shaped",h:"चिकनी पेशी",kind:"point",d:"One nucleus, no striations; stomach and intestine; slow continuous movement."},
        {id:"b33c",n:"Cardiac: branched, never tires",h:"हृदय पेशी",kind:"point",d:"Only in the heart; cylindrical, one nucleus, faint striations, rhythmic."}]},
      {id:"b34",n:"3.3.4 Nervous tissue",h:"तंत्रिका ऊतक",kind:"section",topic:"muscle-nerve",kids:[
        {id:"b34a",n:"Brain controls; muscles obey",h:"नियंत्रण व समन्वय",kind:"point",d:"Muscles cannot act alone. During exercise the brain signals the heart to beat faster."},
        {id:"b34b",n:"Neuron · Fig 3.14",h:"तंत्रिका कोशिका",kind:"figure",d:"Dendrites receive → cell body (nucleus) → axon carries → axon terminals pass the message on."}]}]},
    {id:"b4",n:"3.4 The Musculoskeletal System (pp.38–39)",s:"3.4 Movement",h:"पेशी-कंकाल तंत्र",kind:"section",topic:"joint",kids:[
      {id:"b4a",n:"Parts and movement · Fig 3.15",h:"भाग व गति",kind:"figure",d:"Bones, muscles, joints, cartilage, tendons, ligaments. A contracting muscle pulls the bone through its tendon."},
      {id:"b4b",n:"Activity 3.4 · bone and muscle mass",h:"अस्थि व पेशी भार",kind:"activity",d:"Skeleton is about 12–15% of body weight. Estimate your bone and muscle mass. Sharing body weight in class is optional."},
      {id:"b4c",n:"3.4.1 In action · Activity 3.5 · Table 3.5",h:"गतियाँ",kind:"activity",d:"Compare rotation, partial rotation and bending at elbow, shoulder, knee, neck, fingers, toes and wrist."},
      {id:"b4d",n:"Joint = junction of bones",h:"संधि",kind:"point",d:"Joints allow movement but cannot move bones on their own; muscles do."}]},
    {id:"b5",n:"3.5 Types of Joints (p.40)",s:"3.5 Joints",h:"संधियों के प्रकार",kind:"section",topic:"joint",kids:[
      {id:"b5a",n:"3.5.1 Ball and socket — shoulder",h:"कंदुक-खल्लिका संधि",kind:"section",d:"Rounded upper-arm bone in a shallow hollow: forward, back, sideways and circular. With the collarbone it forms the shoulder girdle."},
      {id:"b5b",n:"3.5.2 Hinge — elbow, knee",h:"कब्ज़ा संधि",kind:"section",d:"Bends one way like a door; the kneecap protects the knee."},
      {id:"b5c",n:"3.5.3 Pivot — neck",h:"धुराग्र संधि",kind:"section",d:"Skull on backbone: the head turns side to side."},
      {id:"b5d",n:"3.5.4 Fixed — skull · Fig 3.16",h:"अचल संधि",kind:"section",d:"Skull bones cannot move, protecting the brain."},
      {id:"b5e",n:"Pause and Ponder 5 · dances · Fig 3.17",h:"नृत्य मुद्राएँ",kind:"box",d:"Identify joints and movements in classical and folk dance poses."},
      {id:"b5f",n:"Bone-marrow stem cells",h:"अस्थि मज्जा प्रत्यारोपण",kind:"box",d:"Healthy donor stem cells treat blood cancers such as leukaemia and disorders such as thalassaemia."}]},
    {id:"b6",n:"3.6 Skeletal System (p.41)",s:"3.6 Skeleton",h:"कंकाल तंत्र",kind:"section",topic:"joint",kids:[
      {id:"b6a",n:"Skull · vertebral column · rib cage",h:"खोपड़ी · रीढ़ · पसली पिंजर",kind:"point",d:"Vertebrae with cartilage discs between them let us bend while protecting the spinal cord."},
      {id:"b6b",n:"12 pairs of ribs; cage moves to breathe",h:"पसलियाँ",kind:"point",d:"Joined to the spine behind and the sternum in front by flexible cartilage."},
      {id:"b6c",n:"Yoga and posture · Fig 3.18",h:"योग · सूर्य नमस्कार",kind:"box",d:"21 June is International Yoga Day. Posture, nutrition and exercise keep bones, muscles and joints healthy."}]},
    {id:"b7",n:"Think as a Scientist · Totipotency (p.42)",s:"Totipotency",h:"पूर्णशक्तता",kind:"box",topic:"organisation",kids:[
      {id:"b7a",n:"Steward 1958: carrot cells · Fig 3.19",h:"गाजर प्रयोग",kind:"figure",d:"Single phloem cells of carrot grew into complete plants in nutrient medium."},
      {id:"b7b",n:"Dedifferentiation → redifferentiation",h:"निर्विभेदन व पुनर्विभेदन",kind:"point",d:"Cells regain division, form an unspecialised mass, then form roots, shoots and a plant."},
      {id:"b7c",n:"Table 3.6 · light, air, medium",h:"परिणाम तालिका",kind:"table",d:"Compare biomass in solid and liquid media (liquid + nutrients: 20% increase) and answer (a)–(d)."}]},
    {id:"b8",n:"Science and Society · crown gall (p.43)",s:"Crown gall",h:"क्राउन गॉल रोग",kind:"box",kids:[
      {id:"b8a",n:"Agrobacterium as a gene tool · Fig 3.20",h:"आनुवंशिक अभियांत्रिकी",kind:"figure",d:"Agrobacterium tumefaciens causes tumour-like galls. Its gene transfer is now used to improve crops."}]},
    {id:"b9",n:"At a Glance · 14 takeaways (p.43)",s:"At a Glance",h:"सारांश",kind:"box",topic:"tissues",kids:[
      {id:"b9a",n:"Meristematic vs permanent",h:"विभज्योतक व स्थायी",kind:"point",d:"Classified by ability to divide."},
      {id:"b9b",n:"Simple: 3 · complex: xylem, phloem",h:"सरल व जटिल",kind:"point",d:"Parenchyma, collenchyma, sclerenchyma; xylem carries water, phloem food."},
      {id:"b9c",n:"4 animal tissues",h:"चार जंतु ऊतक",kind:"point",d:"Epithelial, connective, muscular, nervous."},
      {id:"b9d",n:"Movement needs muscles, bones, nerves",h:"गति व समन्वय",kind:"point",d:"The musculoskeletal system works under nervous control."}]},
    {id:"b10",n:"Revise, Reflect, Refine · Q1–Q15 (pp.44–46)",s:"Exercises Q1–15",h:"अभ्यास",kind:"section",kids:[
      {id:"b10a",n:"Q1–Q3 MCQs",h:"बहुविकल्पी प्रश्न",kind:"exercise",d:"Meristem property; tissue that carries food to roots; why lining epithelium is thin."},
      {id:"b10b",n:"Q4–Q6 jumps (Fig 3.21) · joint · reasons",h:"अभिकथन-कारण",kind:"exercise",d:"Fig 3.21 jump comparison, knee joint, four assertion–reason items."},
      {id:"b10c",n:"Q7 teak (Table 3.7) · Q8 bark (Fig 3.22)",h:"आलेख व छाल",kind:"exercise",d:"Plot Table 3.7; effects of an elephant stripping bark (Fig 3.22)."},
      {id:"b10d",n:"Q9 mango · Q10 sugarcane (Fig 3.23)",h:"आम व गन्ना",kind:"exercise",d:"Which tissue gives flexibility; why type B cuttings sprout (Fig 3.23)."},
      {id:"b10e",n:"Q11–Q15 reasoning",h:"तर्क प्रश्न",kind:"exercise",d:"Simple vs complex, coconut husk, where meristems are, vacuoles, one function per tissue."}]},
    {id:"b11",n:"The Journey Beyond · 6 investigations (p.47)",s:"Journey Beyond",h:"आगे की यात्रा",kind:"box",kids:[
      {id:"b11a",n:"Ask a doctor: ligament, cartilage, fracture",h:"चोट व बचाव",kind:"point"},
      {id:"b11b",n:"Feel your ankle tendon · Fig 3.24",h:"कंडरा",kind:"figure"},
      {id:"b11c",n:"Yoga, kabaddi and bone health",h:"योग व कबड्डी",kind:"point"},
      {id:"b11d",n:"Gardening and plant tissues",h:"बागवानी",kind:"point",d:"Pruning, grafting, irrigation, crop rotation."},
      {id:"b11e",n:"Nature walk: leaf adaptations",h:"पत्ती अनुकूलन",kind:"point"},
      {id:"b11f",n:"Tribal dances and joints · Fig 3.25",h:"जनजातीय नृत्य",kind:"figure"}]},
    {id:"b12",n:"The Quest Continues… (p.47)",s:"Quest Continues",h:"खोज जारी है",kind:"box",topic:"organisation",d:"Could a whole animal be grown from one animal cell, as plants can? What would be the advantages and challenges?"},
    {id:"bx",n:"Beyond the book · not for exams",s:"Beyond the book",h:"पुस्तक से आगे",kind:"box",d:"Enrichment from outside the textbook.",kids:[
      {id:"bxa",n:"Dolly the sheep, 1996",h:"डॉली भेड़",kind:"point",d:"The first mammal cloned from an adult body cell, at the Roslin Institute. One answer to The Quest Continues."},
      {id:"bxb",n:"Reprogrammed stem cells (Nobel 2012)",h:"यामानाका",kind:"point",d:"Gurdon and Yamanaka showed mature cells can be reprogrammed. nobelprize.org/prizes/medicine/2012"},
      {id:"bxc",n:"Marrow transplant (Nobel 1990)",h:"प्रत्यारोपण",kind:"point",d:"Murray and Thomas: organ and cell transplantation. nobelprize.org/prizes/medicine/1990"},
      {id:"bxd",n:"Nerve signals (Nobel 1963)",h:"तंत्रिका आवेग",kind:"point",d:"Eccles, Hodgkin and Huxley explained how nerve cells signal with ions. nobelprize.org/prizes/medicine/1963"}]}
  ],
  xlinks:[
    ["b22","b10c","annual rings"],
    ["b24d","b10a","xylem & phloem"],
    ["b31","b10a","thin epithelium"],
    ["b33","b10b","cardiac muscle"],
    ["b5","b10b","hinge joint"],
    ["b5","b11f","joints in dance"],
    ["b24c","b10d","collenchyma"],
    ["b23","b10e","meristem locations"],
    ["b7","b12","totipotency"],
    ["b33","b34","muscles follow nerves"],
    ["b7","bxb","reprogramming"],["b12","bxa","cloning"],["b5f","bxc","marrow transplant"],["b34b","bxd","nerve signal"],["b31b","b7","tissue culture"],["b22","b31c","lateral growth"]
  ],
  lesson:{0:["b0","b1"],1:["b21","b23"],2:["b24"],3:["b24d"],4:["b31","b32"],5:["b33","b34"],6:["b4","b5"],7:["b7"]},
  kc:{0:["b0","b9"],1:["b0","b1"],2:["b9"],3:["b24"],4:["b21"],5:["b24"],6:["b3"],7:["b31","b32","b33","b34"],8:["b4"],9:["b6"]},
  images:{"b24c":["class9/biology/plant_tissues_schematic"],"b33":["class9/biology/tissue_muscular","class9/biology/tissue_nervous"],"b4":["class9/biology/musculoskeletal_care"],"b5":["class9/biology/skeleton_joint"]},
  prac:{nodes:["b21"],items:[{act:"lab",n:5,label:"Practical 5 · onion-root slides"},{act:"inquiry",label:"Record root growth & graph"}]}
},ix3:{
  num:11,title:"Reproduction: How Life Continues",pages:"pp. 208–227",curated:true,
  /* Curated concept map: only what is taught and revised. No activity, figure, table or trivia nodes. */
  book:[
    {id:"r1",n:"Asexual vs sexual — the big idea",s:"1 · Basics",h:"मूल बातें",kind:"section",kids:[
      {id:"r1a",n:"Reproduction: why it matters",h:"जनन क्यों ज़रूरी",kind:"point",d:"Living things produce new individuals of their own kind, so the species continues."},
      {id:"r1b",n:"Asexual: 1 parent → clones",h:"अलैंगिक जनन",kind:"point",d:"Works by mitosis. Offspring are genetically identical. Fast, good in favourable conditions, but no variation."},
      {id:"r1c",n:"Sexual: 2 parents → variation",h:"लैंगिक जनन",kind:"point",d:"Gametes fuse to form a zygote. Offspring get a mix from both parents; variation helps a species adapt."},
      {id:"r1d",n:"Meiosis keeps chromosome number",h:"अर्धसूत्री विभाजन",kind:"point",d:"Humans: 46 in body cells (diploid), 23 in each gamete (haploid). Fertilisation restores 46. Random mixing of pairs creates variation."}]},
    {id:"r2",n:"Asexual reproduction",s:"2 · Asexual",h:"अलैंगिक जनन के प्रकार",kind:"section",kids:[
      {id:"r2a",n:"Binary fission — amoeba, bacteria",h:"द्विखंडन",kind:"point",topic:"fission",d:"One cell divides into two daughter cells."},
      {id:"r2b",n:"Budding — yeast, hydra",h:"मुकुलन",kind:"point",topic:"budding",d:"A small outgrowth (bud) grows by repeated cell division, then separates."},
      {id:"r2c",n:"Spore formation — bread mould",h:"बीजाणु निर्माण",kind:"point",topic:"spore",d:"Rhizopus and Aspergillus make millions of light spores that float in air and germinate with warmth and moisture. So cold storage slows spoilage."},
      {id:"r2d",n:"Vegetative propagation",h:"कायिक प्रवर्धन",kind:"section",topic:"vegetative",d:"A new plant from a root, stem or leaf of one parent.",kids:[
        {id:"r2e",n:"Natural: potato, ginger, Bryophyllum",h:"प्राकृतिक",kind:"point",d:"Stems of potato and ginger sprout; Bryophyllum leaves grow tiny plantlets."},
        {id:"r2f",n:"Cutting: sugarcane, money plant",h:"कलम लगाना",kind:"point",d:"A piece of stem with nodes is planted and grows roots."},
        {id:"r2g",n:"Grafting: two plants joined",h:"ग्राफ्टिंग (रोपण)",kind:"point",d:"A stem of the wanted variety is fitted into a slit on a rooted plant."},
        {id:"r2h",n:"Layering: root first, then cut",h:"दाब लगाना",kind:"point",d:"A bent twig (e.g. lemon) is buried; after roots form it is cut from the parent."},
        {id:"r2i",n:"Tissue culture: banana",h:"ऊतक संवर्धन",kind:"point",d:"Many virus-free plantlets from the shoot tip in nutrient medium."}]},
      {id:"r2j",n:"Use and risk in farming",h:"लाभ व हानि",kind:"point",d:"Quickly copies a good variety, but identical plants can all catch the same disease."}]},
    {id:"r3",n:"Sexual reproduction in flowering plants",s:"3 · Plants",h:"पुष्पी पादप में जनन",kind:"section",topic:"flower",kids:[
      {id:"r3a",n:"Flower parts",h:"पुष्प के भाग",kind:"section",topic:"flower",kids:[
        {id:"r3b",n:"Sepals protect · petals attract",h:"बाह्यदल · पंखुड़ी",kind:"point",d:"A complete flower has sepals, petals, stamens and pistil."},
        {id:"r3c",n:"Stamen (male): filament + anther",h:"पुंकेसर",kind:"point",d:"The anther makes pollen grains, which carry the male gametes."},
        {id:"r3d",n:"Pistil (female): stigma, style, ovary",h:"स्त्रीकेसर",kind:"point",d:"The ovary holds ovules; each ovule has an egg cell."}]},
      {id:"r3e",n:"Pollination: anther → stigma",h:"परागण",kind:"section",topic:"flower",kids:[
        {id:"r3f",n:"Self vs cross pollination",h:"स्व व पर परागण",kind:"point",d:"Self: same flower or same plant. Cross: a flower on another plant of the same kind; gives more variation."},
        {id:"r3g",n:"Wind: wheat, maize, rice",h:"वायु परागण",kind:"point",d:"Very many small light pollen grains; long feathery stigma."},
        {id:"r3h",n:"Insect: sunflower, hibiscus, marigold",h:"कीट परागण",kind:"point",d:"Bright, scented, with nectar; sticky or spiny pollen; sticky stigma. Fewer pollen grains, more seeds."},
        {id:"r3i",n:"Water and birds",h:"जल व पक्षी परागण",kind:"point",d:"Water: Vallisneria, Hydrilla. Birds (sunbird, white-eye): coral tree, hibiscus."},
        {id:"r3p",n:"Why pollinators matter",h:"परागणकर्ता क्यों ज़रूरी",kind:"point",d:"Fewer bees and other pollinators means fewer fruits and seeds, e.g. apple yield; beekeeping helps."}]},
      {id:"r3j",n:"Fertilisation → seed and fruit",h:"निषेचन · बीज व फल",kind:"section",topic:"flower",kids:[
        {id:"r3k",n:"Pollen tube carries male gamete",h:"पराग नलिका",kind:"point",d:"It grows down the style into the ovary; male gamete fuses with the egg to form a zygote."},
        {id:"r3l",n:"Ovule → seed · ovary → fruit",h:"बीजांड → बीज · अंडाशय → फल",kind:"point",d:"The zygote becomes the embryo inside the seed."},
        {id:"r3m",n:"Dispersal, then germination",h:"प्रकीर्णन व अंकुरण",kind:"point",topic:"dispersal",d:"Wind, water and animals spread seeds; with water, air and suitable temperature they germinate."}]},
      {id:"r3n",n:"Plant breeding",h:"पादप प्रजनन",kind:"point",d:"Selective breeding; artificial hybridisation (remove stamens, bag the flower, add chosen pollen); genetic engineering."}]},
    {id:"r4",n:"Reproduction in animals",s:"4 · Animals",h:"जंतुओं में जनन",kind:"section",kids:[
      {id:"r4a",n:"External fertilisation: fish, frog",h:"बाह्य निषेचन",kind:"point",d:"Outside the body, in water. Many eggs, because many are eaten or washed away."},
      {id:"r4b",n:"Internal: reptiles, birds, mammals",h:"आंतरिक निषेचन",kind:"point",d:"Inside the female. Fewer eggs, better survival."},
      {id:"r4c",n:"Larva → adult: butterfly, frog",h:"लार्वा व कायांतरण",kind:"point",d:"Small yolk hatches a feeding larva that later transforms into the adult."},
      {id:"r4d",n:"Where the embryo grows",h:"भ्रूण का विकास",kind:"point",d:"Reptiles and birds: in a yolk-rich egg. Mammals: inside the mother, then fed on milk."}]},
    {id:"r5",n:"Reproduction in humans",s:"5 · Humans",h:"मानव जनन",kind:"section",topic:"human",kids:[
      {id:"r5a",n:"Male reproductive system",h:"नर जनन तंत्र",kind:"section",topic:"human",kids:[
        {id:"r5b",n:"Testes in scrotum: sperm + hormone",h:"वृषण",kind:"point",d:"The scrotum keeps testes slightly cooler than body temperature, needed to make sperm."},
        {id:"r5c",n:"Vas deferens → urethra",h:"शुक्रवाहिनी → मूत्रमार्ग",kind:"point",d:"Seminal vesicles and prostate add fluid that nourishes sperm and helps them move."}]},
      {id:"r5d",n:"Female reproductive system",h:"मादा जनन तंत्र",kind:"section",topic:"human",kids:[
        {id:"r5e",n:"Ovaries: eggs + hormones",h:"अंडाशय",kind:"point",d:"From puberty usually one egg is released each month (ovulation)."},
        {id:"r5f",n:"Oviduct → uterus → cervix → vagina",h:"अंडवाहिनी · गर्भाशय",kind:"point",d:"Fertilisation happens in the oviduct; the baby develops in the uterus."}]},
      {id:"r5g",n:"Sperm vs egg",h:"शुक्राणु बनाम अंडाणु",kind:"point",d:"Sperm: tiny, millions, no stored food, motile. Egg: large, few, stored food, non-motile."},
      {id:"r5h",n:"Menstrual cycle (about 28 days)",h:"आर्तव (मासिक) चक्र",kind:"section",kids:[
        {id:"r5i",n:"Days 1–5 bleeding · 6–14 lining builds",h:"रजोस्राव व परत निर्माण",kind:"point",d:"If the egg is not fertilised (it lasts about a day) the thick lining sheds; period lasts 3–7 days."},
        {id:"r5j",n:"Around day 14: ovulation",h:"अंडोत्सर्ग",kind:"point",d:"Cycles range 21–35 days, so ovulation is not always day 14."},
        {id:"r5k",n:"Starts 10–14 yrs, ends about 50",h:"रजोदर्शन · रजोनिवृत्ति",kind:"point",d:"Menstruation is normal and healthy, not a cause for shame. It stops during pregnancy."}]},
      {id:"r5l",n:"Fertilisation to birth",h:"निषेचन से जन्म",kind:"section",kids:[
        {id:"r5m",n:"Zygote → embryo → implants",h:"युग्मनज · रोपण",kind:"point",d:"The zygote divides by mitosis while moving to the uterus; implantation starts pregnancy."},
        {id:"r5n",n:"9 months, 3 trimesters",h:"तीन तिमाही",kind:"point",d:"1st: organs start forming; called foetus from about week 9. 2nd: grows, movements felt. 3rd: rapid growth. Uterine muscles contract at birth."},
        {id:"r5o",n:"Sex of baby: X or Y from father",h:"लिंग निर्धारण",kind:"point",d:"Mother always gives X. Father's X gives a girl (XX), Y gives a boy (XY)."},
        {id:"r5p",n:"IVF: fertilisation outside the body",h:"आई.वी.एफ.",kind:"point",d:"Egg and sperm are combined in a laboratory dish; the early embryo is then placed in the uterus."}]}]},
    {id:"r6",n:"Reproductive health",s:"6 · Health",h:"जनन स्वास्थ्य",kind:"section",topic:"health",kids:[
      {id:"r6a",n:"Menstrual hygiene",h:"मासिक धर्म स्वच्छता",kind:"point",d:"Change pads every 4–6 hours, wash hands before and after, wrap and bin used products, never flush."},
      {id:"r6b",n:"Mother and baby care",h:"माँ व शिशु की देखभाल",kind:"point",d:"Balanced diet, check-ups, rest, no smoking or alcohol; breastfeeding and vaccination. Post-partum depression is treatable."},
      {id:"r6c",n:"STIs: gonorrhoea, syphilis, HIV…",h:"यौन संचारित संक्रमण",kind:"point",d:"Also herpes and genital warts; some are not curable. Condoms reduce spread."},
      {id:"r6d",n:"Contraception: 4 kinds",h:"गर्भनिरोधन",kind:"section",d:"Prevents unplanned pregnancy; matters for health and for population control.",kids:[
        {id:"r6e",n:"Barrier: condom, vaginal cover",h:"अवरोधक विधि",kind:"point",d:"Stops sperm reaching the egg."},
        {id:"r6f",n:"Hormonal: oral pills",h:"गोलियाँ",kind:"point",d:"Change egg release; may have side effects; do not protect against STIs."},
        {id:"r6g",n:"IUD: Copper-T",h:"कॉपर-टी",kind:"point",d:"Placed in the uterus by a health worker; may irritate it."},
        {id:"r6h",n:"Surgical: tubes blocked",h:"शल्य विधि",kind:"point",d:"Vas deferens in males or fallopian tubes in females."}]},
      {id:"r6i",n:"Sex determination is illegal",h:"लिंग जाँच अपराध",kind:"point",d:"Prenatal sex determination is banned in India, to stop sex-selective abortion and protect the sex ratio."},
      {id:"r6j",n:"India's contributions",h:"भारत का योगदान",kind:"point",d:"P. Maheshwari: test-tube fertilisation in flowering plants. Subhash Mukhopadhyay: India's first test-tube baby, 1978. CDRI Lucknow: a once-a-week non-hormonal pill."}]},
    {id:"r7",n:"Exam traps — check yourself",s:"7 · Exam traps",h:"परीक्षा में सावधानी",kind:"section",kids:[
      {id:"r7a",n:"Pollination is not fertilisation",h:"परागण ≠ निषेचन",kind:"point",d:"Pollination moves pollen to the stigma. Fertilisation is fusion of gametes, and comes after."},
      {id:"r7b",n:"Zygote does not implant at once",h:"रोपण तुरंत नहीं",kind:"point",d:"It first divides while travelling from the oviduct to the uterus."},
      {id:"r7c",n:"Next period: count the cycle length",h:"अगली तारीख",kind:"point",d:"28-day cycle, last period 5 March → next about 2 April."},
      {id:"r7d",n:"Who makes male hormone? Testes",h:"पुरुष हार्मोन",kind:"point",d:"The book's summary also names seminal vesicles and prostate, but the male hormone comes from the testes; those glands add fluid."},
      {id:"r7e",n:"Why night flowers are white",h:"रात के फूल सफ़ेद",kind:"point",d:"Pale colour and scent are easier for night pollinators to find."}]}
  ],
  xlinks:[
    ["r1b","r2j","clones"],["r1d","r5g","gametes"],["r3e","r7a","order of events"],["r3k","r7a","fertilisation"],
    ["r5m","r7b","implantation"],["r5j","r5i","cycle"],["r5h","r7c","dates"],["r5b","r7d","hormone"],["r6e","r6c","also stops STIs"],["r4a","r4b","compare"]
  ],
  lesson:{},
  kc:{0:["r1","r1b","r1c"],1:["r2"],2:["r3"],3:["r5"],4:["r6","r6a"],5:["r6d"]},
  images:{"r2a":["class10/biology/binary_fission"],"r2b":["class10/biology/budding_hydra"],"r2c":["class10/biology/spore_formation"],"r2d":["class10/biology/vegetative_propagation"],"r3a":["class9/biology/flower"],"r5":["class10/biology/reproductive_system"],"r6":["class9/biology/reproductive_health"]},
  prac:{nodes:["r2b","r2c","r3a"],items:[{act:"lab",n:6,label:"Practical 6 · budding & spore slides"},{act:"lab",n:7,label:"Practical 7 · parts of a flower"}]}
}}};
const W=w=>typeof window!=="undefined"?window:globalThis;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cut=(s,n)=>{s=String(s||"");return s.length>n?s.slice(0,n-1)+"…":s};
let host=null,model=null,sel=null,zoom=1,folded=new Set(),recall=false,shown=new Set();

function has(kp){return !!(DATA.ix&&DATA.ix[kp])}
function harvest(){
  const w=W();
  return {map2d:(w.__va2d&&w.__va2d.map)||{},sims:(w.VA_SIM_CORE&&w.VA_SIM_CORE.SIMS)||[],
    keys:(w.__atlas&&w.__atlas.keys&&w.__atlas.keys())||null};
}
function flatten(nodes,depth,parent,out){
  out=out||[];
  (nodes||[]).forEach(n=>{n.depth=depth;n.parent=parent;out.push(n);if(n.kids)flatten(n.kids,depth+1,n.id,out)});
  return out;
}
function walkStats(nodes,s,num){
  (nodes||[]).forEach(n=>{
    if(n.kind==="box")s.boxes++;
    const t=String(n.n);
    if(new RegExp("^"+num+"\\.\\d").test(t))s.sections++;
    const grab=(word,set)=>{const re=new RegExp(word+" ?"+num+"\\.(\\d+)(?:[–-]"+num+"\\.(\\d+))?","g");let g;while((g=re.exec(t))){set.add(+g[1]);if(g[2])set.add(+g[2])}};
    grab("Activity",s.activities);grab("Table",s.tables);grab("Fig\\.?",s.figs);
    /* "Fig 2.3, Fig 2.4" lists are matched one by one */
    let m;
    m=t.match(/Q(\d+)(?:[–-](?:Q)?(\d+))?/g);
    if(m)m.forEach(x=>{const g=/Q(\d+)(?:[–-](?:Q)?(\d+))?/.exec(x);if(!g)return;const a=+g[1],b=g[2]?+g[2]:a;for(let q=a;q<=b&&q-a<50;q++)s.exercises.add(q)});
    if(n.kids)walkStats(n.kids,s,num);
  });
  return s;
}
/* Pure structure builder: registry chapter + injected runtime sources → full map model. */
function build(kp,ch,rt){
  const d=DATA.ix&&DATA.ix[kp];
  if(!d||!d.book||!ch)return null;
  rt=rt||harvest();
  const map2d=rt.map2d||{},sims=rt.sims||[],keys=rt.keys;
  const byId={};
  (ch.topics||[]).forEach(t=>{
    const key=kp+"/"+t.id;
    const route=Array.isArray(map2d[key])?map2d[key].slice():[];
    const extra=Array.isArray(d.images&&d.images[t.id])?d.images[t.id]:[];
    const images=route.concat(extra.filter(x=>!route.includes(x)));
    const sim=sims.find(s=>s.key===key)||sims.find(s=>s.key&&s.key.indexOf(key+"/")===0)||null;
    byId[t.id]={id:t.id,key,title:t.title||t.id,hi:t.hi||"",brief:t.brief||t.ref||"",
      has3d:!!(t.build||t.cx)||(Array.isArray(keys)&&keys.indexOf(key)>=0),
      images,sim:sim?sim.id:null,lesson:[],kc:[],prac:[]};
  });
  const topicIds=Object.keys(byId);
  Object.keys(d.lesson||{}).forEach(i=>{
    (d.lesson[i]||[]).forEach(id=>{if(byId[id]&&byId[id].lesson.indexOf(+i)<0)byId[id].lesson.push(+i)});
  });
  // node-level attachments (book nodes carrying lesson/kc/prac/images directly)
  const nodeAtt={};
  const att=(id)=>nodeAtt[id]||(nodeAtt[id]={lesson:[],kc:[],images:[],prac:[],topic:null});
  Object.keys(d.lesson||{}).forEach(i=>(d.lesson[i]||[]).forEach(nid=>{if(!byId[nid]){const a=att(nid);if(a.lesson.indexOf(+i)<0)a.lesson.push(+i)}}));
  Object.keys(d.kc||{}).forEach(i=>(d.kc[i]||[]).forEach(nid=>{if(!byId[nid]){const a=att(nid);if(a.kc.indexOf(+i)<0)a.kc.push(+i)}}));
  ((d.prac&&d.prac.nodes)||[]).forEach(nid=>{if(!byId[nid])att(nid).prac=(d.prac.items)||[]});
  Object.keys(d.images||{}).forEach(nid=>{if(!byId[nid]){const a=att(nid);(d.images[nid]||[]).forEach(x=>{if(a.images.indexOf(x)<0)a.images.push(x)})}});
  // walk book: attach topic-derived attachments onto nodes with topic field
  const decorate=(nodes)=>{
    (nodes||[]).forEach(n=>{
      if(n.topic&&byId[n.topic]){
        const t=byId[n.topic];
        n.att={key:t.key,images:t.images.slice(),lesson:t.lesson.slice(),kc:t.kc.slice(),sim:t.sim,has3d:t.has3d,
          prac:(d.prac&&d.prac.nodes&&d.prac.nodes.indexOf(n.id)>=0)?(d.prac.items||[]):[]};
      }
      const a=nodeAtt[n.id];
      if(a){
        n.att=n.att||{key:null,images:[],lesson:[],kc:[],sim:null,has3d:false,prac:[]};
        a.lesson.forEach(x=>{if(n.att.lesson.indexOf(x)<0)n.att.lesson.push(x)});
        a.kc.forEach(x=>{if(n.att.kc.indexOf(x)<0)n.att.kc.push(x)});
        a.images.forEach(x=>{if(n.att.images.indexOf(x)<0)n.att.images.push(x)});
        if(a.prac.length)n.att.prac=a.prac;
      }
      if(n.kids)decorate(n.kids);
    });
  };
  decorate(d.book);
  const s={sections:0,activities:new Set(),tables:new Set(),exercises:new Set(),boxes:0,figs:new Set()};
  walkStats(d.book,s,d.num);
  const flat=flatten(d.book,0,null,[]);
  const xlinks=(d.xlinks||[]).filter(l=>flat.some(n=>n.id===l[0])&&flat.some(n=>n.id===l[1]));
  const mod=rt.lesson||W()[d.lessonGlobal];
  const lesson=((mod&&mod.sections)||[]).map((x,i)=>({i,title:x.title||"",hi:x.hi||"",pages:x.pages||""}));
  const imageSet=new Set();let simsN=0;
  flat.forEach(n=>{if(n.att){n.att.images.forEach(x=>imageSet.add(x));if(n.att.sim)simsN++}});
  return {kp,ch,d,root:d.book,flat,byId,xlinks,lesson,
    stats:{sections:s.sections,activities:s.activities.size,tables:s.tables.size,exercises:s.exercises.size,boxes:s.boxes,
      figs:s.figs.size,nodes:flat.length,images:imageSet.size,sims:simsN,lessons:lesson.length,
      prac:((d.prac&&d.prac.items)||[]).length}};
}
function branchColor(i){return ["#2f7d6d","#a95132","#4a67a8","#8a5a9e","#b08a1f","#2c8aa0","#a14d6c","#5f7f2c","#7a6a52","#c0622d","#54877e","#8a6d3b","#6b5b95","#3e7cb1"][i%14]}
const COLX=[190,410,700,1030],COLW=[176,252,300,300];
function layout(root){
  let y=16;const pos={},order=[];
  const rowH=d=>d===1?60:d===2?56:44;
  const place=(nodes,depth,branchIdx)=>{
    nodes.forEach((n,i)=>{
      const bi=depth===0?0:depth===1?i:branchIdx;
      const visible=!folded.has(n.id);
      const kids=visible&&n.kids&&n.kids.length?n.kids:null;
      let cy;
      if(kids){
        const start=y;
        place(kids,depth+1,bi);
        const ys=kids.map(k=>pos[k.id].y);
        cy=(Math.min(...ys)+Math.max(...ys))/2;
        void start;
      }else{
        cy=y+rowH(depth)/2;y+=rowH(depth)+(depth===3?6:10);
      }
      pos[n.id]={id:n.id,node:n,depth,x:COLX[Math.min(depth,3)],w:COLW[Math.min(depth,3)],y:cy,
        h:rowH(depth),color:depth===0?"#233e34":branchColor(bi),hasKids:!!(n.kids&&n.kids.length),hidden:!kids&&!!(n.kids&&n.kids.length)&&!visible};
      order.push(pos[n.id]);
      if(depth===0&&n.kids&&visible){y+=18}
      else if(depth===1&&kids&&i<nodes.length-1){y+=14}
    });
  };
  place(root,0,0);
  const H=Math.max(y+20,160);
  /* canvas only as wide as the deepest open column */
  const Wd=Math.max(...order.map(p=>p.x+p.w))+30;
  return {pos,order,H,W:Wd};
}
function edgePath(x1,y1,x2,y2,bend){const mx=(x1+x2)/2;return `M${x1} ${y1} C ${mx+(bend||0)} ${y1}, ${mx+(bend||0)} ${y2}, ${x2} ${y2}`}
function svgNode(p,extra){
  const n=p.node,att=n.att;
  const badges=[];
  if(att){if(att.lesson.length)badges.push("📖"+att.lesson.length);if(att.images.length)badges.push("📷"+att.images.length);
    if(att.has3d)badges.push("🎲");if(att.sim)badges.push("⚗");if(att.prac&&att.prac.length)badges.push("🧪")}
  const kidsHidden=n.kids&&n.kids.length&&folded.has(n.id);
  const kidsShown=n.kids&&n.kids.length&&!folded.has(n.id);
  const meta=n.kids&&n.kids.length?`${n.kids.length} ${kidsHidden?"▸":"▾"}`:"";
  const sub=n.h||(p.depth<=1?(n.kind==="section"||n.kind==="box"?kindTag(n.kind):""):"");
  return `<g class="cm-nd cm-d${p.depth}${shown.has(n.id)?" shown":""}${sel===n.id?" sel":""}${extra&&extra.near?" near":""}${extra&&extra.dim?" dim":""}" data-cm-node="${esc(n.id)}" tabindex="0" role="button" aria-label="${recall&&p.depth>0&&!shown.has(n.id)?"Hidden topic, select to reveal":esc(n.n)}">
<rect x="${p.x}" y="${p.y-p.h/2}" width="${p.w}" height="${p.h}" rx="12"/>
<rect class="cm-stripe" x="${p.x}" y="${p.y-p.h/2}" width="6" height="${p.h}" rx="3" fill="${p.color}"/>
<text class="cm-t" x="${p.x+14}" y="${p.y+(sub?-1:5)}">${esc(p.depth===0?cut(n.s||n.n,22):cut(n.n,p.depth===3?58:p.depth===2?44:36))}</text>
${sub?`<text class="cm-s" x="${p.x+14}" y="${p.y+16}">${esc(sub)}</text>`:""}
${badges.length?`<text class="cm-b" x="${p.x+p.w-10}" y="${p.y-8}" text-anchor="end">${esc(badges.join(" "))}</text>`:""}
${meta?`<text class="cm-m" x="${p.x+p.w-10}" y="${p.y+(sub?17:5)}" text-anchor="end">${esc(meta)}</text>`:""}
</g>`;
}
function kindTag(k){return ({section:"SECTION ·खंड",box:"BOX · बॉक्स",activity:"ACTIVITY",figure:"FIGURE",table:"TABLE",exercise:"EXERCISE",point:"KEY POINT"})[k]||""}
function canvasHtml(m,L){
  const near=new Set();
  if(sel)m.xlinks.forEach(l=>{if(l[0]===sel)near.add(l[1]);if(l[1]===sel)near.add(l[0])});
  let h=`<svg class="cm-svg" viewBox="0 0 ${L.W} ${L.H}" width="${Math.round(L.W*zoom)}" height="${Math.round(L.H*zoom)}" role="img" aria-label="Complete chapter mind map: ${esc(m.ch.title)}"><title>${esc(m.ch.title)} · complete NCERT chapter map</title>`;
  const tops=m.root.map(n=>L.pos[n.id]).filter(Boolean),ry=(tops[0].y+tops[tops.length-1].y)/2;
  h+='<g class="cm-edges">';
  tops.forEach(p=>{h+=`<path d="${edgePath(150,ry,p.x,p.y,0)}" stroke="${p.color==="#233e34"?"#54877e":p.color}" fill="none" stroke-width="2.4" stroke-opacity=".5"/>`});
  m.flat.forEach(n=>{const p=L.pos[n.id];if(!p||!n.parent)return;const pp=L.pos[n.parent];if(!pp)return;
    h+=`<path d="${edgePath(pp.x+pp.w,pp.y,p.x,p.y-p.h/2+8,12)}" stroke="${p.color}" fill="none" stroke-width="1.7" stroke-opacity=".5"/>`});
  h+='</g><g class="cm-x">';
  m.xlinks.forEach(l=>{
    const a=L.pos[l[0]],b=L.pos[l[1]];if(!a||!b)return;
    const hot=sel&&(l[0]===sel||l[1]===sel);
    const x1=a.x+a.w,y1=a.y,x2=b.x,y2=b.y;
    const bend=Math.abs(y1-y2)>160?100:64;
    h+=`<path class="cm-xl${hot?" hot":""}${sel&&!hot?" dim":""}" d="${edgePath(x1,y1,x2,y2,bend)}" fill="none"/>`;
    if(l[2]&&hot)h+=`<text class="cm-xl-t hot" x="${(x1+x2)/2+bend/2}" y="${(y1+y2)/2-6}">${esc(l[2])}</text>`;
  });
  h+='</g><g class="cm-nodes">';
  L.order.forEach(p=>{
    const n=p.node;
    h+=svgNode(p,{near:near.has(n.id),dim:false});
  });
  h+=`</g><g class="cm-chapter"><rect x="14" y="${ry-32}" width="136" height="64" rx="18"/><text x="82" y="${ry-2}" text-anchor="middle">${esc(cut(m.ch.title,14))}</text>${m.ch.hi?`<text class="cm-s" x="82" y="${ry+18}" text-anchor="middle">${esc(cut(m.ch.hi,18))}</text>`:""}</g></svg>`;
  return h;
}
function actBtn(cls,label,attrs){return `<button type="button" class="cm-a ${cls||""}" ${attrs}>${label}</button>`}
function infoHtml(m){
  if(!sel){
    const s=m.stats;
    const simNode=m.flat.find(n=>n.att&&n.att.sim);
    const prac=(m.d.prac&&m.d.prac.items)||[];
    return `<div class="cm-over"><span class="cm-kicker">${m.d.curated?"CHAPTER MIND MAP · अध्याय मानचित्र":"COMPLETE NCERT CHAPTER MAP · पूरा अध्याय मानचित्र"}</span>
<b>${esc(m.ch.title)}${m.ch.hi?" · "+esc(m.ch.hi):""}</b>
<p>${m.d.curated?`Printed Chapter ${m.d.num} · “${esc(m.d.title)}” · ${esc(m.d.pages)} — the ideas to learn and revise. Click a topic to open it.</p>`:`Printed Chapter ${m.d.num} · “${esc(m.d.title)}” · ${esc(m.d.pages)} — every section, subsection, activity, figure, table, box and exercise of the chapter, nothing skipped. Select any node for its contents and attachments.</p>
<div class="cm-stats-list"><span>${s.sections} sections</span><span>${s.activities} activities</span><span>${s.figs} figures</span><span>${s.tables} tables</span><span>${s.exercises} exercises</span><span>${s.boxes} boxes</span><span>${s.nodes} nodes</span></div>`}
<div class="cm-actions">
${m.lesson.length?actBtn("prim","📖 Read source-grounded lesson ("+m.lesson.length+" sections)",'data-cm-act="lessonall"'):""}
${prac.map(p=>actBtn("",p.act==="lab"?"🧪 "+esc(p.label):"🌱 "+esc(p.label),p.act==="lab"?`data-cm-act="lab" data-cm-n="${p.n}"`:'data-cm-act="inquiry"')).join("")}
${simNode?actBtn("","⚗ "+esc(simNode.att.sim==="apical"?"Root-tip growth simulator":"Simulator · "+simNode.n),'data-cm-act="sim" data-cm-sim="'+esc(simNode.att.sim)+"\""):""}
</div>
<div class="cm-legend"><span>📖 lesson</span><span>📷 image</span><span>🎲 3D</span><span>⚗ simulator</span><span>🧪 practical</span><span>▸ click to open · ▾ click to close</span></div></div>`;
  }
  const n=m.flat.find(x=>x.id===sel);
  if(!n)return "";
  const att=n.att;
  const acts=[];
  if(att){
    att.lesson.forEach(i=>{const s=m.lesson[i];if(s)acts.push(actBtn("","📖 Lesson §"+(i+1)+" · "+esc(s.title),`data-cm-act="lesson" data-cm-i="${i}"`))});
    att.images.forEach(img=>acts.push(actBtn("","📷 "+esc(img.split("/").pop().replace(/_/g," ")),`data-cm-act="2d" data-cm-key="${esc(att.key||"")}" data-cm-img="${esc(img)}"`)));
    if(att.has3d&&att.key)acts.push(actBtn("","🎲 Open 3D view",`data-cm-act="3d" data-cm-key="${esc(att.key)}"`));
    if(att.images.length&&att.key)acts.push(actBtn("","🖼 Open 2D atlas",`data-cm-act="2d" data-cm-key="${esc(att.key)}"`));
    if(att.sim)acts.push(actBtn("","⚗ Open simulator",`data-cm-act="sim" data-cm-sim="${esc(att.sim)}"`));
    (att.prac||[]).forEach(p=>acts.push(actBtn("",p.act==="lab"?"🧪 "+esc(p.label):"🌱 "+esc(p.label),p.act==="lab"?`data-cm-act="lab" data-cm-n="${p.n}"`:'data-cm-act="inquiry"')));
  }
  const kcTexts=[];
  if(m.d.kc)Object.keys(m.d.kc).forEach(i=>{if(m.d.kc[i].indexOf(n.id)>=0&&m.kcTexts&&m.kcTexts[i])kcTexts.push(m.kcTexts[i])});
  const connected=m.xlinks.filter(l=>l[0]===n.id||l[1]===n.id);
  const kids=(n.kids||[]).map(k=>actBtn("ghost","→ "+esc(k.n),`data-cm-node-btn="${esc(k.id)}"`));
  const chips=[kindTag(n.kind)];
  if(att){if(att.images.length)chips.push("📷 "+att.images.length);if(att.lesson.length)chips.push("📖 "+att.lesson.length+" §");
    if(att.has3d)chips.push("🎲");if(att.sim)chips.push("⚗");if(att.prac&&att.prac.length)chips.push("🧪")}
  return `<div class="cm-pick"><span class="cm-kicker">${esc(kindTag(n.kind)||"NODE")}</span>
<b>${esc(n.n)}</b>${n.h?`<small lang="hi">(${esc(n.h)})</small>`:""}
<div class="cm-chips">${chips.filter(Boolean).map(c=>`<span>${esc(c)}</span>`).join("")}</div>
${n.d?`<p class="cm-detail">${esc(n.d)}</p>`:n.kind==="box"||n.kind==="point"||n.kind==="exercise"?`<p>Part of the source chapter — open the lesson for the full text.</p>`:""}
${acts.length?`<h4>Contents · सामग्री</h4><div class="cm-actions">${acts.join("")}</div>`:""}
${kcTexts.length?`<h4>Syllabus points</h4><ul class="cm-kc">${kcTexts.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}
${kids.length?`<h4>Subtopics (${kids.length})</h4><div class="cm-actions">${kids.join("")}</div>`:""}
${connected.length?`<h4>Connected · जुड़े विषय</h4><div class="cm-actions">${connected.map(l=>{const o=m.flat.find(x=>x.id===(l[0]===n.id?l[1]:l[0]));return o?actBtn("ghost","↔ "+esc(o.n)+(l[2]?" · "+esc(l[2]):""),`data-cm-jump="${esc(o.id)}"`):""}).join("")}</div>`:""}
<div class="cm-actions cm-back"><button type="button" class="cm-a" data-cm-back="1">← Chapter overview</button></div></div>`;
}
function bodyHtml(m){
  const L=layout(m.root);
  return `<div class="cm-canvas${recall?" cm-recall":""}" id="cmCanvas">${canvasHtml(m,L)}</div><aside class="cm-info" aria-live="polite">${infoHtml(m)}</aside>`;
}
function statsHtml(m){const s=m.stats;
  return `<span>${s.sections} sections</span><span>${s.activities} acts</span><span>Fig ${s.figs}</span><span>Tbl ${s.tables}</span><span>Q ${s.exercises}</span><span>📷 ${s.images}</span><span>📖 ${s.lessons}</span>${s.sims?`<span>⚗ ${s.sims}</span>`:""}`;}
function foldAll(){folded=new Set(model.flat.filter(n=>n.kids&&n.kids.length).map(n=>n.id))}
function render(ch){
  if(!ch||!has(ch.kp))return "";
  model=build(ch.kp,ch,null);
  if(!model)return "";
  sel=null;zoom=1;folded=new Set();recall=false;shown=new Set();
  const m=model;
  foldAll();
  m.kcTexts=(ch.kc||[]).slice();
  return `<section class="cmap-int" data-cm-chapter="${esc(m.kp)}" aria-label="Complete NCERT chapter mind map">
<header class="cm-head"><div><b>${m.d.curated?"Chapter mind map · अध्याय मानचित्र":"Complete chapter mind map · पूरा अध्याय"}</b><small>NCERT printed Chapter ${m.d.num} “${esc(m.d.title)}” · ${esc(m.d.pages)} · ${m.d.curated?"key ideas for learning and revision":"every section, activity, figure, table &amp; exercise"}</small></div>
<div class="cm-stats">${m.d.curated?`<span>${m.root.length} branches</span><span>${m.stats.nodes} topics</span>`:statsHtml(m)}</div>
<div class="cm-tools">
<button type="button" class="cm-fullbtn" data-cm-full="1" aria-pressed="false">⛶ Full screen (पूरी स्क्रीन)</button>
<button type="button" data-cm-recall="1" aria-pressed="false">Self-test (स्व-परीक्षा)</button>
<button type="button" data-cm-toggle="all">Expand all</button>
<button type="button" data-cm-toggle="none">Fold all</button>
<button type="button" data-cm-zoom="out" aria-label="Zoom out">−</button>
<button type="button" data-cm-zoom="in" aria-label="Zoom in">+</button>
<button type="button" data-cm-zoom="fit">Fit</button>
</div></header>
<div class="cm-body">${bodyHtml(m)}</div></section>`;
}
function paint(){
  if(!host||!model)return;
  const body=host.querySelector(".cm-body");
  if(!body)return;
  const old=body.querySelector(".cm-canvas"),x=old?old.scrollLeft:0,y=old?old.scrollTop:0;
  body.innerHTML=bodyHtml(model);
  const next=body.querySelector(".cm-canvas");if(next){next.scrollLeft=x;next.scrollTop=y}
}
function openLesson(i){
  if(!host||!model)return;
  const sec=document.querySelectorAll("."+model.d.sectionsClass)[i];
  if(!sec)return;
  sec.open=true;sec.classList.add("cm-flash");
  sec.scrollIntoView({block:"center",behavior:"smooth"});
  setTimeout(()=>sec.classList.remove("cm-flash"),1800);
}
function openLessonAll(){
  if(!host||!model)return;
  const el=document.querySelector("."+model.d.lessonClass);
  if(el)el.scrollIntoView({block:"start",behavior:"smooth"});
}
function openImage(key,imgId){
  const w=W(),A=w.__atlas;
  if(A&&A.go&&key&&A.key()!==key)A.go(key);
  setTimeout(()=>{const v=w.__va2d;if(!v)return;if(v.set)v.set("2d");if(imgId&&v.show)v.show(imgId)},300);
}
function open3d(key){
  const w=W(),A=w.__atlas;
  if(A&&A.go)A.go(key);
  setTimeout(()=>{const v=w.__va2d;if(v&&v.set)v.set("3d")},300);
}
function runAction(el){
  const w=W(),a=el.dataset.cmAct;
  setFull(false); /* every action opens something in the page behind the map */
  if(a==="lesson")openLesson(+el.dataset.cmI);
  else if(a==="lessonall")openLessonAll();
  else if(a==="2d")openImage(el.dataset.cmKey,el.dataset.cmImg||null);
  else if(a==="3d")open3d(el.dataset.cmKey);
  else if(a==="sim"&&w.__vaSim&&w.__vaSim.open)w.__vaSim.open(el.dataset.cmSim);
  else if(a==="lab"&&typeof openLab==="function")openLab(/^\d+$/.test(el.dataset.cmN)?+el.dataset.cmN:el.dataset.cmN);
  else if(a==="inquiry"&&typeof openTissueInquiry==="function")openTissueInquiry();
}
/* Full screen: the side panel is too narrow for the map, so lift it to <body> and put it back on exit. */
let slot=null;
function setFull(on){
  if(!host||typeof document==="undefined"||on===!!slot)return;
  if(on){slot=document.createComment("cm");host.parentNode.insertBefore(slot,host);document.body.appendChild(host)}
  else{if(slot.parentNode){slot.parentNode.insertBefore(host,slot);slot.remove()}else host.remove();slot=null}
  host.classList.toggle("cm-full",on);
  const b=host.querySelector("[data-cm-full]");if(b){b.setAttribute("aria-pressed",String(on));b.textContent=on?"✕ Close (बंद करें)":"⛶ Full screen (पूरी स्क्रीन)"}
  paint();if(b)b.focus();
}
if(typeof window!=="undefined"&&window.addEventListener){
  window.addEventListener("hashchange",()=>setFull(false));
  window.addEventListener("keydown",e=>{if(slot&&e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();setFull(false)}},true);
}
/* Bring the clicked topic (and the column it just opened) into view. */
function reveal(id){
  const box=host&&host.querySelector(".cm-canvas");if(!box||!model)return;
  const p=layout(model.root).pos[id];if(!p)return;
  box.scrollLeft=Math.max(0,(p.x-14)*zoom);box.scrollTop=Math.max(0,p.y*zoom-box.clientHeight/2);
}
/* Click on the tree: open or close the topic, and show its details. */
function tapNode(id){
  const n=model.flat.find(x=>x.id===id);if(!n)return;
  const has=!!(n.kids&&n.kids.length),hiddenWord=recall&&n.depth>0&&!shown.has(id);
  shown.add(id);sel=id;
  if(has&&!hiddenWord){if(folded.has(id))folded.delete(id);else folded.add(id)}
  paint();reveal(id);
}
function selectNode(id){
  const n=model.flat.find(x=>x.id===id);if(!n)return;
  sel=id;shown.add(id);
  let p=n.parent;
  while(p){folded.delete(p);const pn=model.flat.find(x=>x.id===p);p=pn?pn.parent:null}
  folded.delete(id);
  paint();reveal(id);
}
function wire(scope){
  if(!scope||!scope.querySelector)return;
  setFull(false);
  const root=scope.querySelector(".cmap-int");
  if(!root||root.dataset.cmWired)return;
  root.dataset.cmWired="1";host=root;
  root.addEventListener("click",e=>{
    if(e.target.closest("[data-cm-full]")){setFull(!slot);return}
    const rc=e.target.closest("[data-cm-recall]");
    if(rc){recall=!recall;sel=null;shown=new Set();rc.setAttribute("aria-pressed",String(recall));paint();return}
    const zoomBtn=e.target.closest("[data-cm-zoom]");
    if(zoomBtn){const z=zoomBtn.dataset.cmZoom;zoom=z==="in"?Math.min(2.2,zoom+.2):z==="out"?Math.max(.4,zoom-.2):1;paint();return}
    const tog=e.target.closest("[data-cm-toggle]");
    if(tog){
      if(tog.dataset.cmToggle==="none")foldAll()
      else folded=new Set();
      paint();return}
    const jump=e.target.closest("[data-cm-jump]");
    if(jump){selectNode(jump.dataset.cmJump);return}
    const nodeBtn=e.target.closest("[data-cm-node-btn]");
    if(nodeBtn){selectNode(nodeBtn.dataset.cmNodeBtn);return}
    if(e.target.closest("[data-cm-back]")){sel=null;paint();return}
    const act=e.target.closest("[data-cm-act]");
    if(act){runAction(act);return}
    const nd=e.target.closest("[data-cm-node]");
    if(nd){tapNode(nd.dataset.cmNode)}
  });
  root.addEventListener("keydown",e=>{
    if(e.key!=="Enter"&&e.key!==" ")return;
    const n=e.target.closest("[data-cm-node]");
    if(n){e.preventDefault();n.dispatchEvent(new MouseEvent("click",{bubbles:true}))}
  });
}
function preview(kp,ch,id){
  if(!ch||!has(kp))return "";
  model=build(kp,ch,null);
  sel=id||null;
  if(model)model.kcTexts=(ch.kc||[]).slice();
  return model?infoHtml(model):"";
}
return Object.freeze({DATA,has,build,render,wire,preview});
});
