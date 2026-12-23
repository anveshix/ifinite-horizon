/* Curated concept maps: only what is taught and revised. No activity, figure, table or trivia nodes. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;if(root)root.VA_CHAPTER_MAPS=api})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const DATA={ix:{ix1:{
  num:2,title:"Cell: The Building Block of Life",pages:"pp. 8–27",
  lessonClass:"cell-lesson",sectionsClass:"cell-section",lessonGlobal:"VA_CELL_CONTENT",
  book:[
    {id:"c1",n:"Seeing and discovering cells",s:"1 · Discovery",h:"कोशिका की खोज",kind:"section",topic:"microscope",kids:[
      {id:"c1c",n:"Hooke 1665 saw 'cells' in cork",h:"हुक की खोज",kind:"point",topic:"discovery",d:"His microscope showed small box-like compartments."},
      {id:"c1a",n:"Eye's limit: about 0.1 mm",h:"विभेदन सीमा",kind:"point",topic:"scale",d:"From about 25 cm, points closer than 0.1 mm look like one, so we need a microscope."},
      {id:"c1d",n:"Light microscope",h:"प्रकाश सूक्ष्मदर्शी",kind:"section",d:"Total magnification = eyepiece × objective (10× × 10× = 100×).",kids:[
        {id:"c1d_0",n:"Parts of the microscope",h:"सूक्ष्मदर्शी के भाग",kind:"point",d:"Eyepiece, body tube, objective lens, stage, mirror, coarse and fine adjustment knobs, arm and base."},
        {id:"c1d_1",n:"Three things to improve",h:"तीन विशेषताएँ",kind:"point",d:"Resolution (clarity), contrast (difference in brightness) and magnification."}]},
      {id:"c1e",n:"Electron microscope",h:"इलेक्ट्रॉन सूक्ष्मदर्शी",kind:"point",d:"Uses an electron beam to show detail at nanometre scale."},
      {id:"c1g",n:"Resolution ≠ magnification",h:"विभेदन व आवर्धन",kind:"point",d:"Magnification enlarges; resolution separates two close points; contrast makes parts stand out."},
      {id:"c1f",n:"Numerical: estimate cell size",h:"कोशिका का आकार निकालना",kind:"point",d:"Field diameter ÷ cells across it: 5000 µm ÷ 25 = 200 µm (1 mm = 1000 µm)."}]},
    {id:"c6",n:"Cell theory",s:"2 · Theory",h:"कोशिका सिद्धांत",kind:"section",topic:"discovery",kids:[
      {id:"c6a",n:"Schleiden 1838 · Schwann 1839",h:"श्लाइडेन व श्वान",kind:"point",d:"All plants and all animals are made of cells."},
      {id:"c6b",n:"Virchow 1855: cells from cells",h:"विरचो",kind:"point",d:"New cells form only from pre-existing cells."},
      {id:"c6c",n:"Three postulates",h:"तीन अभिधारणाएँ",kind:"point",d:"All organisms are made of cells; the cell is the unit of structure and function; cells come from existing cells."},
      {id:"c0d",n:"Cell → tissue → organ → system",h:"संगठन के स्तर",kind:"point",d:"Example: nasal cavity, trachea and lungs form the respiratory system."},
        {id:"c6_0",n:"Origin of the first cell",h:"पहली कोशिका",kind:"point",d:"Life likely began in water. Puga Valley hot springs (Ladakh) hold heat-loving thermophiles; calcium carbonate deposits may have helped form the first membrane."},
        {id:"c6_1",n:"Unicellular and multicellular",h:"एककोशिक व बहुकोशिक",kind:"point",d:"Bacteria and yeast are one cell; plants and animals have millions working together."}]},
    {id:"c2",n:"Boundary: membrane and wall",s:"3 · Boundary",h:"झिल्ली व भित्ति",kind:"section",kids:[
      {id:"c21",n:"Cell membrane",h:"कोशिका झिल्ली",kind:"section",topic:"osmosis",kids:[
        {id:"c21a",n:"Selectively permeable boundary",h:"चयनात्मक पारगम्य",kind:"point",d:"Every cell has it; it protects contents and controls what enters and leaves."},
        {id:"c21f",n:"Fluid-mosaic model",h:"तरल मोज़ेक मॉडल",kind:"section",d:"Lipid bilayer (water-loving heads out, water-repelling tails in) with proteins moving in it; 7–10 nm thick.",kids:[
        {id:"c21f_0",n:"Why 'fluid'",h:"तरल क्यों",kind:"point",d:"Molecules move sideways, flip and rotate within the layer."},
        {id:"c21f_1",n:"Why 'mosaic'",h:"मोज़ेक क्यों",kind:"point",d:"Proteins sit like tiles among lipids and act as gatekeepers."}]}]},
      {id:"c2m",n:"Movement across the membrane",h:"पदार्थों का आवागमन",kind:"section",topic:"osmosis",kids:[
        {id:"c21c",n:"Diffusion: high → low",h:"विसरण",kind:"point",d:"Particles move down a concentration gradient; no membrane is needed."},
        {id:"c21d",n:"Osmosis: water through a membrane",h:"परासरण",kind:"point",d:"Water moves through a selectively permeable membrane, from dilute to concentrated solution."},
        {id:"c21e",n:"Isotonic · hypotonic · hypertonic",h:"समपरासारी · अल्प · अति",kind:"section",d:"Isotonic: no net change. Hypotonic outside: cell swells. Hypertonic outside: cell shrinks.",kids:[
        {id:"c21e_0",n:"Isotonic: no net change",h:"समपरासारी",kind:"point",d:"Same solute concentration inside and outside."},
        {id:"c21e_1",n:"Hypotonic: cell swells",h:"अल्पपरासारी",kind:"point",d:"Outside is more dilute, so water enters."},
        {id:"c21e_2",n:"Hypertonic: cell shrinks",h:"अतिपरासारी",kind:"point",d:"Outside is more concentrated, so water leaves."},
        {id:"c21e_3",n:"Potato test",h:"आलू का प्रयोग",kind:"point",d:"Gains weight in plain water, loses weight in 20% salt or sugar solution."}]}]},
      {id:"c22",n:"Cell wall",h:"कोशिका भित्ति",kind:"section",topic:"osmosis",kids:[
        {id:"c22c",n:"Cellulose: support, yet permeable",h:"सेल्युलोस",kind:"point",d:"Keeps plants upright; lets water and dissolved substances through."},
        {id:"c22d",n:"Plants, fungi, bacteria — not animals",h:"किनमें होती है",kind:"point",d:"Without a wall, animal cells can change shape."},
        {id:"c22b",n:"Plasmolysis",h:"जीवद्रव्य कुंचन",kind:"point",d:"In strong sugar solution the membrane and contents shrink away from the wall."},
        {id:"c22a",n:"Stain to see: onion and cheek",h:"अभिरंजन",kind:"point",d:"Safranin for onion peel, methylene blue for cheek cells. Onion cells are box-shaped; cheek cells irregular."}]}]},
    {id:"c3",n:"Kinds of cells",s:"4 · Cell types",h:"कोशिकाओं के प्रकार",kind:"section",topic:"cell",kids:[
      {id:"c3a",n:"Membrane · cytoplasm · nucleus",h:"कोशिका के मूल भाग",kind:"point",d:"Cytoplasm is the jelly-like substance that holds the organelles."},
      {id:"c3b",n:"Plant vs animal cell",h:"पादप व जंतु कोशिका",kind:"point",d:"Plant: cell wall, chloroplasts, large central vacuole. Animal: none of the first two; vacuoles small or absent."},
      {id:"c3c",n:"Prokaryote: 1–10 µm, nucleoid",h:"प्रोकैरियोट",kind:"section",d:"No membrane-bound nucleus or organelles; usually one cell, e.g. bacteria.",kids:[
        {id:"c3c_0",n:"Nucleoid",h:"केन्द्रकाभ",kind:"point",d:"Single circular DNA with proteins, not enclosed by a membrane."}]},
      {id:"c3d",n:"Eukaryote: 10–100 µm, true nucleus",h:"यूकैरियोट",kind:"point",d:"Membrane-bound nucleus and organelles; one cell or many."},
      {id:"c3f",n:"Acellular: virus, viroid, prion",h:"अकोशिकीय",kind:"point",d:"Virus: genetic material in a protein coat. Viroid: genetic material only. Prion: protein only."}]},
    {id:"c4",n:"Organelles: structure and job",s:"5 · Organelles",h:"कोशिकांग",kind:"section",topic:"organelles",kids:[
      {id:"c41",n:"Nucleus: control centre",h:"केंद्रक",kind:"section",kids:[
        {id:"c41a",n:"Double membrane with pores",h:"दोहरी झिल्ली",kind:"point",d:"Pores allow exchange with the cytoplasm; the nucleolus makes ribosomal subunits."},
        {id:"c41c",n:"Chromatin → chromosomes → DNA",h:"गुणसूत्र",kind:"section",d:"Chromatin condenses into chromosomes before division; DNA carries genes.",kids:[
        {id:"c41c_0",n:"Genes",h:"जीन",kind:"point",d:"Working segments of DNA that pass characters to the next generation."},
        {id:"c41c_1",n:"Chromosome = DNA + protein",h:"गुणसूत्र",kind:"point",d:"Seen as rods only when the cell is about to divide."}]},
        {id:"c41d",n:"Mature RBC has no nucleus",h:"बिना केंद्रक",kind:"point",d:"More room for haemoglobin, but it cannot divide; lives about 120 days."}]},
      {id:"c42",n:"Ribosomes: make proteins",h:"राइबोसोम",kind:"section",d:"No membrane; free in cytoplasm or on the ER.",kids:[
        {id:"c42_0",n:"Two subunits",h:"दो उप-इकाइयाँ",kind:"point",d:"Made in the nucleolus; large and small join in the cytoplasm."},
        {id:"c42_1",n:"Free or on ER",h:"मुक्त या ER पर",kind:"point",d:"Float in cytoplasm or sit on rough ER."}]},
      {id:"c43",n:"ER: RER and SER",h:"अंतर्द्रव्यी जालिका",kind:"section",d:"RER (with ribosomes) makes proteins; SER (without) makes fats and hormones.",kids:[
        {id:"c43_0",n:"Rough ER",h:"खुरदरी ER",kind:"point",d:"Has ribosomes; protein synthesis and secretion, e.g. pancreatic cells."},
        {id:"c43_1",n:"Smooth ER",h:"चिकनी ER",kind:"point",d:"No ribosomes; makes and stores fats and hormones."},
        {id:"c43_2",n:"Joined to nucleus",h:"केन्द्रक से जुड़ी",kind:"point",d:"Continuous with the outer nuclear membrane."}]},
      {id:"c44",n:"Golgi: packs and dispatches",h:"गॉल्जी उपकरण",kind:"section",d:"Modifies, sorts and packs proteins and lipids.",kids:[
        {id:"c44_0",n:"Vesicles",h:"पुटिकाएँ",kind:"point",d:"Carry products for secretion or form lysosomes."},
        {id:"c44_1",n:"Camillo Golgi, 1898",h:"कैमिलो गॉल्जी",kind:"point",d:"Saw it in barn owl nerve cells; confirmed later by electron microscope."}]},
      {id:"c45",n:"Lysosomes: clean-up",h:"लाइसोसोम",kind:"section",d:"Enzyme sacs that digest waste and worn-out parts.",kids:[
        {id:"c45_0",n:"Single membrane, many enzymes",h:"एकल झिल्ली",kind:"point",d:"Break down proteins, carbohydrates, fats and worn-out parts; products are reused."},
        {id:"c45_1",n:"Role in fertilisation",h:"निषेचन में भूमिका",kind:"point",d:"Enzymes in sperm help break the egg's outer layer."}]},
      {id:"c46",n:"Mitochondria: powerhouse",h:"माइटोकॉन्ड्रिया",kind:"section",d:"Folded inner membrane (cristae); cellular respiration releases energy as ATP. Has own DNA.",kids:[
        {id:"c46_0",n:"Two membranes",h:"दो झिल्लियाँ",kind:"point",d:"Outer smooth and porous; inner folded into cristae for more surface."},
        {id:"c46_1",n:"Respiration makes ATP",h:"ATP निर्माण",kind:"point",d:"Glucose is broken down; energy is stored as ATP."},
        {id:"c46_2",n:"Own DNA and ribosomes",h:"अपना DNA",kind:"point",d:"Makes some proteins; suggests a bacterial ancestry, as in plastids."}]},
      {id:"c47",n:"Plastids",h:"लवक",kind:"section",kids:[
        {id:"c47a",n:"Chloroplast: photosynthesis",h:"हरितलवक",kind:"section",d:"Double membrane, chlorophyll, own DNA and ribosomes.",kids:[
        {id:"c47a_0",n:"Stroma",h:"स्ट्रोमा",kind:"point",d:"Fluid where sugars and starch are stored."},
        {id:"c47a_1",n:"Membrane discs",h:"चपटी थैलियाँ",kind:"point",d:"Hold chlorophyll, which traps light."}]},
        {id:"c47b",n:"Chromoplast: colour",h:"वर्णीलवक",kind:"point",d:"Colours flowers and fruits; attracts pollinators."},
        {id:"c47c",n:"Leucoplast: storage",h:"अवर्णीलवक",kind:"point",d:"Stores starch, oil or protein, e.g. potato."}]},
      {id:"c48",n:"Vacuole: storage and support",h:"रसधानी",kind:"section",d:"A large central vacuole keeps plant cells firm.",kids:[
        {id:"c48_0",n:"Cell sap",h:"कोशिका रस",kind:"point",d:"Water, minerals, sugars and wastes inside one membrane."},
        {id:"c48_1",n:"Wilting",h:"मुरझाना",kind:"point",d:"Vacuole loses water, cell loses firmness."},
        {id:"c48_2",n:"In animal cells",h:"जन्तु कोशिका में",kind:"point",d:"Small or absent; temporary storage."}]},
      {id:"c4b",n:"Biomolecules that build the cell",h:"जैव अणु",kind:"point",d:"Membrane: lipids and proteins. Wall: cellulose (a carbohydrate). Genes: DNA."},
        {id:"c4_0",n:"Cytoplasm and cytoskeleton",h:"कोशिकाद्रव्य व कंकाल",kind:"point",d:"Semi-fluid holds organelles; fine protein fibres give shape, movement and transport."},
        {id:"c4_1",n:"Cell inclusions",h:"कोशिका अंतर्वेश",kind:"point",d:"Stored starch; crystals of calcium oxalate or silica in some plant cells."}]},
    {id:"c5",n:"Cell division",s:"6 · Division",h:"कोशिका विभाजन",kind:"section",topic:"division",kids:[
      {id:"c5a",n:"Why cells divide",h:"विभाजन क्यों",kind:"section",d:"For growth, repair and replacing old or damaged cells.",kids:[
        {id:"c5a_0",n:"Cell cycle",h:"कोशिका चक्र",kind:"point",d:"Eukaryotes divide in a controlled, orderly way."},
        {id:"c5a_1",n:"Daily replacement",h:"प्रतिदिन नवीनीकरण",kind:"point",d:"Hundreds of billions of cells, about 1%, are replaced each day."},
        {id:"c5a_2",n:"Seeing division",h:"विभाजन देखना",kind:"point",d:"Onion root tips divide continuously; soften with HCl, stain with aceto-carmine."}]},
      {id:"c51",n:"Mitosis and meiosis",h:"समसूत्री व अर्धसूत्री",kind:"section",topic:"division",kids:[
        {id:"c51a",n:"Mitosis: 2 identical cells",h:"समसूत्री विभाजन",kind:"section",d:"Same chromosome number; for growth and repair.",kids:[
        {id:"c51a_0",n:"Where and why",h:"कहाँ व क्यों",kind:"point",d:"Body cells: growth, repair and asexual reproduction."},
        {id:"c51a_1",n:"Same DNA copied",h:"समान DNA",kind:"point",d:"Each daughter keeps the parent's chromosome number."}]},
        {id:"c51b",n:"Meiosis: 4 cells, half the number",h:"अर्धसूत्री विभाजन",kind:"section",d:"Two divisions in reproductive organs; makes gametes and creates variation.",kids:[
        {id:"c51b_0",n:"Where",h:"कहाँ",kind:"point",d:"Testes and ovaries in animals; anthers and ovary in plants."},
        {id:"c51b_1",n:"Two divisions",h:"दो विभाजन",kind:"point",d:"First halves the chromosome number; second is like mitosis."},
        {id:"c51b_2",n:"Fertilisation restores number",h:"निषेचन",kind:"point",d:"Two half sets combine; mixing creates variation."}]},
        {id:"c51c",n:"When division goes wrong",h:"विभाजन में त्रुटि",kind:"point",topic:"cancer",d:"Faulty mitosis can cause tumours; faulty meiosis can cause genetic disorders."}]}]},
    {id:"c61",n:"Cell life, cancer and advances",s:"7 · Cancer",h:"कैंसर व प्रगति",kind:"section",topic:"cancer",kids:[
      {id:"c61a",n:"Contact inhibition, lost in cancer",h:"संपर्क अवरोध",kind:"point",d:"Normal animal cells stop dividing on contact; cancer cells do not."},
      {id:"c61b",n:"Programmed cell death",h:"नियोजित कोशिका मृत्यु",kind:"point",d:"Controlled self-destruction, e.g. it separates the fingers of an embryo."},
      {id:"c61c",n:"Benign vs malignant tumour",h:"अर्बुद",kind:"point",d:"Malignant tumours invade tissues and spread; benign ones do not."},
      {id:"c61d",n:"Totipotency and cell culture",h:"पूर्णशक्तता व संवर्धन",kind:"point",d:"A living plant cell can grow into a whole plant (Haberlandt 1902); cells are grown in sterile medium."},
      {id:"c41e",n:"Synthetic DNA cell, 2010",h:"कृत्रिम डीएनए",kind:"point",d:"Venter's team ran a bacterium on a lab-made copy of DNA."},
      {id:"c51e",n:"India: Arun Kumar Sharma",h:"भारत का योगदान",kind:"point",d:"Developed methods to study plant chromosomes."},
      {id:"c4m",n:"Case: Leigh syndrome",h:"लीघ सिंड्रोम",kind:"point",d:"A serious inherited disorder in which mitochondria cannot supply enough energy; nerve cells are hit hardest."}]},
    {id:"c8",n:"Exam traps — check yourself",s:"8 · Exam traps",h:"परीक्षा में सावधानी",kind:"section",kids:[
      {id:"c8a",n:"Membrane is not the wall",h:"झिल्ली ≠ भित्ति",kind:"point",d:"All cells have a membrane; only some have a wall."},
      {id:"c8b",n:"Osmosis: follow the water",h:"पानी की दिशा",kind:"point",d:"Water moves towards the more concentrated solution: raisins swell in water, grapes shrink in syrup."},
      {id:"c8c",n:"DNA outside the nucleus",h:"केंद्रक के बाहर डीएनए",kind:"point",d:"Mitochondria and chloroplasts carry their own DNA."},
      {id:"c8d",n:"Boiled potato does not do osmosis",h:"उबला आलू",kind:"point",d:"Boiling destroys the living membrane, so it is no longer selectively permeable."},
      {id:"c8g",n:"Path: ER → Golgi → membrane",h:"मार्ग",kind:"point",d:"Proteins and lipids are made on the ER, packed by the Golgi, then delivered."},
      {id:"c8e",n:"Gametes come from meiosis",h:"युग्मक",kind:"point",d:"Not from mitosis: the number must be halved."}]}
  ],
  xlinks:[["c21d","c8b","water direction"],["c21","c8a","membrane vs wall"],["c22","c8a","membrane vs wall"],["c46","c8c","own DNA"],["c47a","c8c","own DNA"],["c22b","c21e","hypertonic"],["c43","c8g","membrane path"],["c44","c8g","membrane path"],["c41c","c51a","chromosomes divide"],["c51b","c8e","gametes"],["c61a","c51c","tumours"],["c46","c4m","energy failure"],["c1c","c6a","discovery → theory"]],
  lesson:{0:["c1"],1:["c6"],2:["c3","c3b"],3:["c21","c22"],4:["c4"],5:["c5","c51"],6:["c61"]},
  kc:{0:["c1c"],1:["c3b"],2:["c3c","c3d"],3:["c4","c41","c46","c47a","c43","c48","c21","c22"],4:["c21","c21a"],5:["c51","c51c"],6:["c41e","c61d"]},
  images:{"c6":["class9/biology/cell_discovery"],"c21f":["class9/biology/cell_membrane"],"c21e":["class9/biology/osmosis_tonicity"],"c41":["class9/biology/cell_nucleus"],"c46":["class9/biology/cell_mitochondria"],"c51":["class10/biology/cell_cycle_division"],"c1d":["class9/biology/compound_microscope"]},
  prac:{nodes:["c22a"],items:[{act:"lab",n:4,label:"Practical 4 · stained mounts"},{act:"lab",n:"cell-osmosis",label:"Potato osmosis · record data"},{act:"lab",n:"cell-size",label:"Cell-size inquiry"}]}
},
ix2:{
  num:3,title:"Tissues in Action",pages:"pp. 28–47",lessonGlobal:"VA_TISSUE_CONTENT",
  lessonClass:"tissue-lesson",sectionsClass:"tissue-section",
  book:[
    {id:"b0",n:"Why tissues",s:"1 · Basics",h:"ऊतक क्यों",kind:"section",kids:[
      {id:"b0a",n:"Cell → tissue → organ → organism",h:"संगठन के स्तर",kind:"point",d:"Similar cells form tissues, tissues form organs, organs form organ systems."},
      {id:"b0b",n:"Tissue: cells with one job",h:"श्रम विभाजन",kind:"point",d:"A group of similar cells working together for a specific function."},
      {id:"b1",n:"Plant vs animal tissues",h:"पादप व जंतु ऊतक",kind:"section",kids:[
        {id:"b1a",n:"Fixed support vs movement",h:"सहारा बनाम गति",kind:"point",d:"Plants stay put and need rigid walls; animals move and need flexible cells."},
        {id:"b1b",n:"Food and transport differ",h:"पोषण व परिवहन",kind:"point",d:"Plants capture sunlight; animals digest food. Their transport tissues differ too."},
        {id:"b1c",n:"Growth differs",h:"वृद्धि",kind:"point",d:"Plants grow from special regions throughout life; animals grow more uniformly."}]}]},
    {id:"b2",n:"Plant: meristematic tissue",s:"2 · Meristems",h:"विभज्योतक",kind:"section",topic:"meristem",kids:[
      {id:"b23c",n:"Dividing cells: how they look",h:"विशेषताएँ",kind:"point",d:"Small, thin walls, large nucleus, dense cytoplasm, usually no vacuole."},
      {id:"b21",n:"Apical: increases length",h:"शीर्षस्थ विभज्योतक",kind:"point",topic:"meristem",d:"At root and shoot tips. Cut an onion's root tips and the roots stop growing longer."},
      {id:"b22",n:"Lateral: increases girth",h:"पार्श्व विभज्योतक",kind:"point",topic:"plant-support",d:"A ring that widens stem and root; its yearly growth gives annual rings."},
      {id:"b23",n:"Intercalary: regrowth",h:"अंतर्वेशी विभज्योतक",kind:"point",topic:"growth",d:"Near nodes; why grass grows back after mowing or grazing."},
      {id:"b23d",n:"Differentiation",h:"विभेदन",kind:"point",d:"Cells stop dividing and specialise into permanent tissue."}]},
    {id:"b24",n:"Plant: permanent tissue",s:"3 · Permanent",h:"स्थायी ऊतक",kind:"section",topic:"plant-support",kids:[
      {id:"b24b",n:"Protective: epidermis",h:"बाह्यत्वचा",kind:"section",d:"One flat layer with waxy cuticle; root hairs absorb water, stomata exchange gases.",kids:[
        {id:"b24b_0",n:"Cuticle",h:"उपत्वचा",kind:"point",d:"Waxy cutin layer; thicker in dry habitats."},
        {id:"b24b_1",n:"Root hair",h:"मूल रोम",kind:"point",d:"More surface to absorb water and minerals."},
        {id:"b24b_2",n:"Stomata and transpiration",h:"रंध्र",kind:"point",d:"Gas exchange; water loss creates the pull that lifts water in xylem."}]},
      {id:"b31c",n:"Cork replaces epidermis",h:"कॉर्क",kind:"point",d:"In older stems: dead, compact cells that keep water and gases out."},
      {id:"b24c",n:"Simple tissues (one cell type)",h:"सरल ऊतक",kind:"section",kids:[
        {id:"b24p",n:"Parenchyma: living, stores food",h:"मृदूतक",kind:"point",d:"Thin walls with spaces; photosynthesises in leaves, helps water plants float."},
        {id:"b24q",n:"Collenchyma: living, flexible",h:"स्थूलकोण ऊतक",kind:"point",d:"Corners thickened; lets stems bend without breaking."},
        {id:"b24r",n:"Sclerenchyma: mostly dead, hard",h:"दृढ़ोतक",kind:"point",d:"Thick lignified walls, e.g. coconut husk, walnut shell."}]},
      {id:"b24d",n:"Complex tissues: transport",h:"जटिल ऊतक",kind:"section",topic:"xylem",kids:[
        {id:"b24x",n:"Xylem: water and minerals",h:"जाइलम",kind:"section",d:"Tracheids, vessels, fibres, parenchyma; only parenchyma is living.",kids:[
        {id:"b24x_0",n:"Tracheids and vessels",h:"वाहिनिका व वाहिका",kind:"point",d:"Dead, thick-walled tubes that carry water."},
        {id:"b24x_1",n:"Xylem fibres",h:"जाइलम रेशे",kind:"point",d:"Dead; give strength."},
        {id:"b24x_2",n:"Xylem parenchyma",h:"जाइलम मृदूतक",kind:"point",d:"The only living part."}]},
        {id:"b24y",n:"Phloem: food",h:"फ्लोएम",kind:"section",d:"Sieve tubes, companion cells, parenchyma, fibres; carries food to all parts.",kids:[
        {id:"b24y_0",n:"Sieve tubes",h:"चालनी नलिका",kind:"point",d:"Living cells joined end to end through perforated walls; carry food."},
        {id:"b24y_1",n:"Companion cells",h:"सहचर कोशिका",kind:"point",d:"Control loading and unloading of sugar."},
        {id:"b24y_2",n:"Phloem parenchyma and fibres",h:"मृदूतक व रेशे",kind:"point",d:"Parenchyma stores food, resin, latex; fibres support."}]}]},
        {id:"b24_0",n:"Tissue systems",h:"ऊतक तंत्र",kind:"point",d:"Tissues work in groups: dermal, ground and vascular."},
        {id:"b24_1",n:"Dermal system",h:"त्वचीय तंत्र",kind:"point",d:"Outer cover; protects and cuts water loss."},
        {id:"b24_2",n:"Ground system",h:"भरण तंत्र",kind:"point",d:"Main body: parenchyma, collenchyma, sclerenchyma."},
        {id:"b24_3",n:"Vascular system",h:"संवहन तंत्र",kind:"point",d:"Xylem and phloem."}]},
    {id:"b3",n:"Animal tissues",s:"4 · Animal",h:"जंतु ऊतक",kind:"section",kids:[
      {id:"b31",n:"Epithelial: cover and lining",h:"उपकला ऊतक",kind:"section",topic:"epithelial",kids:[
        {id:"b31d",n:"Closely packed cells",h:"सटी हुई कोशिकाएँ",kind:"point",d:"Covers the body and lines mouth, lungs, blood vessels and intestine."},
        {id:"b31a",n:"Thin for exchange, layered to protect",h:"कार्य के अनुसार रचना",kind:"point",d:"Thin flat layer in lungs; many layers in skin; also secretes and absorbs."},
        {id:"b31_0",n:"Exchange: single thin layer",h:"विनिमय",kind:"point",d:"Lungs and blood vessel lining."},
        {id:"b31_1",n:"Protection: many layers",h:"सुरक्षा",kind:"point",d:"Skin, mouth, oesophagus."},
        {id:"b31_2",n:"Secretion: cuboidal or columnar",h:"स्राव",kind:"point",d:"Salivary and sweat glands, stomach lining."},
        {id:"b31_3",n:"Sensory: hair-like cilia",h:"संवेदी",kind:"point",d:"Nose, taste buds, inner ear."},
        {id:"b31_4",n:"Absorption: tall pillar cells",h:"अवशोषण",kind:"point",d:"Lining of the small intestine."}]},
      {id:"b32",n:"Connective: joins and supports",h:"संयोजी ऊतक",kind:"section",topic:"connective",kids:[
        {id:"b32a",n:"Cells spread in a matrix",h:"आधात्री",kind:"point",d:"Blood has a fluid matrix (plasma about 55%); bone a hard one."},
        {id:"b32d",n:"Blood: RBC, WBC, platelets",h:"रक्त",kind:"point",d:"RBC carry oxygen, WBC fight infection, platelets clot."},
        {id:"b32c",n:"Bone · cartilage · tendon · ligament",h:"अस्थि · उपास्थि · कंडरा · स्नायु",kind:"point",d:"Bone supports, cartilage cushions. Tendon: muscle to bone. Ligament: bone to bone."}]},
      {id:"b33",n:"Muscular: movement",h:"पेशी ऊतक",kind:"section",topic:"muscle-nerve",kids:[
        {id:"b33a",n:"Skeletal: voluntary, striated",h:"कंकाल पेशी",kind:"point",d:"Long, unbranched, many nuclei."},
        {id:"b33b",n:"Smooth: involuntary, spindle",h:"चिकनी पेशी",kind:"point",d:"One nucleus, no stripes; stomach and intestine."},
        {id:"b33c",n:"Cardiac: branched, never tires",h:"हृद पेशी",kind:"point",d:"Only in the heart; involuntary and rhythmic."}]},
      {id:"b34",n:"Nervous: control",h:"तंत्रिका ऊतक",kind:"section",topic:"muscle-nerve",kids:[
        {id:"b34b",n:"Neuron: the path of a signal",h:"न्यूरॉन",kind:"point",d:"Dendrites → cell body → axon → axon terminal."},
        {id:"b34a",n:"Muscles obey nerves",h:"तालमेल",kind:"point",d:"Muscles contract when nerves signal them."}]}]},
    {id:"b4",n:"Movement: bones, muscles, joints",s:"5 · Movement",h:"पेशी-कंकाल तंत्र",kind:"section",topic:"joint",kids:[
      {id:"b4a",n:"Who does what",h:"कार्य",kind:"point",d:"Muscles pull, bones act as levers, joints allow movement; muscles work in pairs."},
      {id:"b5",n:"Types of joints",h:"जोड़ों के प्रकार",kind:"section",topic:"joint",kids:[
        {id:"b5a",n:"Ball and socket: shoulder, hip",h:"कंदुक-खल्लिका",kind:"point",d:"Movement in all directions."},
        {id:"b5b",n:"Hinge: elbow, knee",h:"कब्जा संधि",kind:"point",d:"Bends one way, like a door."},
        {id:"b5c",n:"Pivot: neck",h:"धुराग्र संधि",kind:"point",d:"Turns the head side to side."},
        {id:"b5d",n:"Fixed: skull",h:"अचल संधि",kind:"point",d:"No movement; protects the brain."}]},
      {id:"b6",n:"Skeleton",h:"कंकाल",kind:"section",topic:"joint",kids:[
        {id:"b6a",n:"Skull, backbone, rib cage",h:"खोपड़ी · मेरुदंड · पसली पिंजर",kind:"point",d:"They protect the brain, spinal cord, heart and lungs."},
        {id:"b6b",n:"12 pairs of ribs",h:"पसलियाँ",kind:"point",d:"The cage moves as we breathe."},
        {id:"b6_0",n:"Vertebral column",h:"कशेरुक दंड",kind:"point",d:"Vertebrae with cartilage discs: support, cushion and bending; protects spinal cord."},
        {id:"b6_1",n:"Share of body weight",h:"शरीर भार में अंश",kind:"point",d:"Adult skeleton is about 12–15%."}]}]},
    {id:"b6h",n:"Care and recovery",s:"6 · Care",h:"देखभाल",kind:"section",topic:"joint",kids:[
      {id:"b6c",n:"Posture, yoga, exercise",h:"मुद्रा व योग",kind:"point",d:"Sit and lift straight; regular activity keeps muscles and bones strong."},
      {id:"b6n",n:"Food for bones and muscles",h:"पोषण",kind:"point",d:"Protein, calcium and vitamin D."},
      {id:"b6i",n:"Muscle or joint injury",h:"चोट",kind:"point",d:"Rest, ice, gentle pressure and raise the part; see a doctor if pain, swelling or deformity is severe."}]},
    {id:"b7",n:"Growing a plant from one cell",s:"7 · Culture",h:"पूर्णशक्तता",kind:"section",topic:"organisation",kids:[
      {id:"b7a",n:"Totipotency: Steward's carrot",h:"पूर्णशक्तता",kind:"point",d:"In 1958 single carrot phloem cells grew into whole plants."},
      {id:"b7b",n:"De- and re-differentiation",h:"निर्विभेदन व पुनर्विभेदन",kind:"section",d:"Cells start dividing again, form a mass, then roots and shoots.",kids:[
        {id:"b7b_0",n:"Haberlandt, 1902",h:"हैबरलैंड्ट",kind:"point",d:"Proposed that any living plant cell can form a whole plant; basis of tissue culture."},
        {id:"b7b_1",n:"Conditions needed",h:"आवश्यक दशाएँ",kind:"point",d:"Nutrient medium with sugars and hormones, suitable light and air."}]},
      {id:"b31b",n:"India: Guha Mukherjee, Maheshwari",h:"भारत का योगदान",kind:"point",d:"Grew a whole plant from anthers, a landmark in tissue culture."},
      {id:"b8",n:"Agrobacterium: a gene carrier",h:"क्राउन गॉल",kind:"point",d:"It causes crown gall; scientists use its gene transfer to add genes to plants."}]},
    {id:"b10",n:"Exam traps — check yourself",s:"8 · Exam traps",h:"परीक्षा में सावधानी",kind:"section",kids:[
      {id:"b10a",n:"Tendon vs ligament",h:"कंडरा ≠ स्नायु",kind:"point",d:"Tendon joins muscle to bone; ligament joins bone to bone."},
      {id:"b10b",n:"Cardiac is striated but involuntary",h:"हृद पेशी",kind:"point",d:"Stripes do not mean voluntary."},
      {id:"b10c",n:"Debarking can kill a tree",h:"छाल हटाना",kind:"point",d:"Phloem lies in the bark, so food stops reaching the roots."},
      {id:"b10d",n:"Collenchyma vs sclerenchyma",h:"लचीलापन",kind:"point",d:"Choose by living or dead, and flexible or hard."},
      {id:"b10e",n:"Meristem cells have no vacuole",h:"रसधानी नहीं",kind:"point",d:"They are busy dividing, not storing."}]}
  ],
  xlinks:[["b22","b31c","older stems"],["b24y","b10c","food in bark"],["b32c","b10a","compare"],["b33c","b10b","compare"],["b24c","b10d","compare"],["b23c","b10e","compare"],["b5","b4a","movement"],["b33","b34","muscles follow nerves"],["b23d","b7b","reversed in culture"],["b31b","b7a","tissue culture"],["b6c","b6i","prevent injury"]],
  lesson:{0:["b0","b1"],1:["b21","b23"],2:["b24"],3:["b24d"],4:["b31","b32"],5:["b33","b34"],6:["b4","b5"],7:["b7"]},
  kc:{0:["b0","b0b"],1:["b0a"],2:["b1"],3:["b2","b24"],4:["b2","b21"],5:["b24"],6:["b3"],7:["b31","b32","b33","b34"],8:["b4"],9:["b6h"]},
  images:{"b24c":["class9/biology/plant_tissues_schematic"],"b33":["class9/biology/tissue_muscular","class9/biology/tissue_nervous"],"b4":["class9/biology/musculoskeletal_care"],"b5":["class9/biology/skeleton_joint"]},
  prac:{nodes:["b21"],items:[{act:"lab",n:5,label:"Practical 5 · onion-root slides"},{act:"inquiry",label:"Record root growth & graph"}]}
},ix3:{
  num:11,title:"Reproduction: How Life Continues",pages:"pp. 208–227",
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
},ix4:{
  num:12,title:"Patterns in Life: Diversity and Classification",pages:"pp. 228–251",
  book:[
    {id:"d1",n:"Why study diversity",s:"1 · Diversity",h:"विविधता क्यों",kind:"section",kids:[
      {id:"d1a",n:"Biodiversity: variety of life",h:"जैव विविधता",kind:"point",d:"All the kinds of living things; we depend on it for food, medicine, shelter and livelihoods."},
      {id:"d1b",n:"India: hotspots and endemic species",h:"हॉटस्पॉट व स्थानिक प्रजाति",kind:"point",d:"Endemic: found nowhere else (Nilgiri tahr). Hotspot: many endemics plus heavy habitat loss (Western Ghats, Himalayas)."},
      {id:"d1c",n:"Why classify",h:"वर्गीकरण क्यों",kind:"point",d:"Makes study systematic, shows relationships, helps name new species and protect threatened ones."},
      {id:"d1d",n:"Criteria used",h:"आधार",kind:"point",d:"Body form, nutrition, internal structure, cell type and number, ecological role, reproduction, DNA."},
      {id:"d1e",n:"Fossils: evidence of change",h:"जीवाश्म",kind:"point",d:"Older rock layers hold simpler forms. India: Birbal Sahni studied fossil plants."},
      {id:"d1f",n:"Threats to biodiversity",h:"खतरे",kind:"point",d:"Pollution, deforestation, overuse and climate change; losing one species affects others that depend on it."}]},
    {id:"d2",n:"How classification changed",s:"2 · Systems",h:"वर्गीकरण का विकास",kind:"section",kids:[
      {id:"d2a",n:"Aristotle: land, water, air",h:"अरस्तू",kind:"point",d:"Grouped animals by habitat and appearance, which was too superficial."},
      {id:"d2b",n:"2 kingdoms: Linnaeus",h:"दो जगत",kind:"point",d:"Plantae and Animalia; could not place Amoeba or bacteria."},
      {id:"d2c",n:"3, then 4 kingdoms",h:"तीन व चार जगत",kind:"point",d:"Haeckel added Protista; Copeland added Monera for cells without a true nucleus."},
      {id:"d2d",n:"5 kingdoms: Whittaker, 1969",h:"पाँच जगत",kind:"point",d:"Monera, Protista, Fungi, Plantae, Animalia. Based on cell type, cell number, nutrition and ecological role."},
      {id:"d2e",n:"3 domains: Woese, 1977",h:"तीन डोमेन",kind:"point",d:"Bacteria, Archaea, Eukarya, based on genetic (molecular) comparison."}]},
    {id:"d3",n:"Monera, Protista, Fungi",s:"3 · Microbes",h:"सूक्ष्मजीव व कवक",kind:"section",topic:"kingdoms",kids:[
      {id:"d3a",n:"Monera: one cell, no true nucleus",h:"मोनेरा",kind:"section",kids:[
        {id:"d3b",n:"Bacteria",h:"जीवाणु",kind:"point",d:"Lactobacillus and Rhizobium are useful; some cause disease; gut bacteria of cattle give biogas."},
        {id:"d3c",n:"Cyanobacteria",h:"नील-हरित शैवाल",kind:"point",d:"Photosynthetic; among the first organisms to release oxygen."}]},
      {id:"d3d",n:"Protista: one cell, true nucleus",h:"प्रोटिस्टा",kind:"point",d:"Amoeba, Paramecium, Euglena. Live in water or moist places; some make food, some do not."},
      {id:"d3e",n:"Fungi: absorb food, chitin wall",h:"कवक",kind:"section",kids:[
        {id:"d3f",n:"Decomposers (saprophytes)",h:"अपघटक",kind:"point",d:"Digest dead matter through a mycelium and return minerals to soil."},
        {id:"d3g",n:"Yeast · Aspergillus · mushroom",h:"उदाहरण",kind:"point",d:"Yeast is one-celled; the others are many-celled. Some give antibiotics and enzymes; some cause disease."}]}]},
    {id:"d4",n:"Plant kingdom: five groups",s:"4 · Plants",h:"पादप जगत",kind:"section",topic:"kingdoms",kids:[
      {id:"d4a",n:"Thallophyta (algae): Spirogyra",h:"थैलोफाइटा",kind:"point",d:"Simple thallus, no root, stem or leaf; mostly in water."},
      {id:"d4b",n:"Bryophyta: moss, Marchantia",h:"ब्रायोफाइटा",kind:"point",d:"Rhizoids, no vascular tissue; need water to reproduce: 'amphibians of plants'."},
      {id:"d4c",n:"Pteridophyta: ferns",h:"टेरिडोफाइटा",kind:"point",d:"True roots, stem, leaves and xylem-phloem; no seeds; still need water to reproduce."},
      {id:"d4d",n:"Gymnosperms: pine, cycas",h:"अनावृतबीजी",kind:"point",d:"Naked seeds on cones; needle leaves; no water needed for fertilisation."},
      {id:"d4e",n:"Angiosperms: flowering plants",h:"आवृतबीजी",kind:"point",d:"Seeds inside fruits; flowers attract pollinators; the most diverse plants."},
      {id:"d4f",n:"The trend on land",h:"विकास क्रम",kind:"point",d:"Body parts → transport tissue → seeds → flowers and fruits."}]},
    {id:"d5",n:"Animal kingdom",s:"5 · Animals",h:"जंतु जगत",kind:"section",topic:"kingdoms",kids:[
      {id:"d5a",n:"Key test: notochord",h:"नोटोकॉर्ड",kind:"point",d:"A flexible rod. Absent: invertebrates. Present: chordates. All animals are many-celled and eat other organisms."},
      {id:"d5b",n:"Invertebrates: simpler phyla",h:"अकशेरुकी (सरल)",kind:"section",kids:[
        {id:"d5c",n:"Porifera: sponges, pores",h:"पोरीफेरा",kind:"point",d:"Cellular level, no tissues; fixed; water flows through pores."},
        {id:"d5d",n:"Cnidaria: Hydra, jellyfish",h:"निडेरिया",kind:"point",d:"Tissue level; tentacles; one opening for food and waste."},
        {id:"d5e",n:"Platyhelminthes: flatworms",h:"चपटे कृमि",kind:"point",d:"Bilateral symmetry, organ level, one opening; many parasites, e.g. tapeworm."},
        {id:"d5f",n:"Nematoda: roundworms",h:"गोल कृमि",kind:"point",d:"Cylindrical; mouth and anus; males and females distinct, e.g. Ascaris."}]},
      {id:"d5g",n:"Invertebrates: complex phyla",h:"अकशेरुकी (जटिल)",kind:"section",kids:[
        {id:"d5h",n:"Annelida: earthworm, segments",h:"एनेलिडा",kind:"point",d:"Segmented body with a body cavity; organ-system level."},
        {id:"d5i",n:"Arthropoda: jointed legs",h:"आर्थ्रोपोडा",kind:"point",d:"Insects, spiders, crabs; hard exoskeleton."},
        {id:"d5j",n:"Mollusca: snail, octopus",h:"मोलस्का",kind:"point",d:"Soft, unsegmented body; muscular foot; often a shell."},
        {id:"d5k",n:"Echinodermata: starfish",h:"एकाइनोडर्मेटा",kind:"point",d:"Spiny skin, internal calcium carbonate skeleton; marine."}]},
      {id:"d5l",n:"Protochordates: Amphioxus",h:"प्रोटोकॉर्डेटा",kind:"point",d:"Have a notochord at some stage but no backbone."},
      {id:"d5m",n:"Vertebrates: backbone",h:"कशेरुकी",kind:"section",kids:[
        {id:"d5n",n:"Fish: fins and gills",h:"मछली",kind:"point",d:"Aquatic; mostly scales; mostly lay eggs."},
        {id:"d5o",n:"Amphibians: frog",h:"उभयचर",kind:"point",d:"Moist skin; young breathe by gills, adults mostly by lungs and skin."},
        {id:"d5p",n:"Reptiles: lizard, snake",h:"सरीसृप",kind:"point",d:"Dry scaly skin; mostly lay eggs on land."},
        {id:"d5q",n:"Birds: feathers, hollow bones",h:"पक्षी",kind:"point",d:"Lay eggs; bodies adapted for flight."},
        {id:"d5r",n:"Mammals: hair and milk",h:"स्तनधारी",kind:"point",d:"Mammary glands feed the young; most give birth to them."}]}]},
    {id:"d6",n:"Viruses and partnerships",s:"6 · Viruses",h:"वायरस व सहजीवन",kind:"section",topic:"acellular",kids:[
      {id:"d6a",n:"Virus: not a cell",h:"वायरस",kind:"point",d:"Genetic material in a protein coat; multiplies only inside a host cell."},
      {id:"d6b",n:"Why viruses are in no kingdom",h:"किसी जगत में क्यों नहीं",kind:"point",d:"Kingdoms are built on cells, and viruses have none."},
      {id:"d6c",n:"Lichen: alga + fungus",h:"लाइकेन",kind:"point",d:"Alga makes food, fungus protects. Sensitive to air pollution, so a bioindicator."},
      {id:"d6d",n:"Ecological roles",h:"पारिस्थितिक भूमिका",kind:"point",d:"Producers make food, consumers eat, decomposers recycle."}]},
    {id:"d7",n:"Naming and levels",s:"7 · Naming",h:"नामकरण व पदानुक्रम",kind:"section",kids:[
      {id:"d7a",n:"Seven levels",h:"वर्गीकरण पदानुक्रम",kind:"point",d:"Kingdom → Phylum → Class → Order → Family → Genus → Species; going down, members share more."},
      {id:"d7b",n:"Binomial name: Linnaeus",h:"द्विनाम पद्धति",kind:"point",d:"Genus + species, one Latinised name used worldwide."},
      {id:"d7c",n:"Three writing rules",h:"लिखने के नियम",kind:"point",d:"Genus starts with a capital, species is lower case; italics in print, underlined by hand."},
      {id:"d7d",n:"Examples to remember",h:"उदाहरण",kind:"point",d:"Tiger: Panthera tigris. Lion: Panthera leo. Mango: Mangifera indica. Pea: Pisum sativum."}]},
    {id:"d8",n:"Exam traps — check yourself",s:"8 · Exam traps",h:"परीक्षा में सावधानी",kind:"section",kids:[
      {id:"d8a",n:"Monera or Protista? Check nucleus",h:"केंद्रक देखें",kind:"point",d:"Both can be one-celled; only protists have a membrane-bound nucleus."},
      {id:"d8b",n:"Yeast is one-celled but a fungus",h:"यीस्ट",kind:"point",d:"It has a chitin wall and absorbs food."},
      {id:"d8c",n:"Ferns have no seeds",h:"बीज नहीं",kind:"point",d:"Vascular tissue separates them from mosses; neither group makes seeds."},
      {id:"d8d",n:"Chordate is not always vertebrate",h:"रज्जुकी ≠ कशेरुकी",kind:"point",d:"Amphioxus has a notochord but no backbone."},
      {id:"d8e",n:"Molluscs are not segmented",h:"खंड रहित",kind:"point",d:"The textbook page calls the body segmented; molluscs are unsegmented."},
      {id:"d8f",n:"Genus is narrower than class",h:"वंश बनाम वर्ग",kind:"point",d:"A genus has fewer members with more features in common."}]}
  ],
  xlinks:[["d2d","d8a","kingdom test"],["d3a","d8a","compare"],["d3g","d8b","one-celled fungus"],["d4c","d8c","compare"],["d5l","d8d","compare"],["d5j","d8e","textbook correction"],["d7a","d8f","levels"],["d6a","d6b","acellular"],["d3f","d6d","decomposers"],["d2e","d1d","DNA evidence"],["d5h","d5i","both segmented"]],
  lesson:{},
  kc:{0:["d1","d1c"],1:["d2d","d3","d4","d5"],2:["d4","d5"],3:["d7b","d7c"],4:["d6a","d6b"]},
  images:{"d2d":["class9/biology/five_kingdoms"],"d3e":["class9/biology/fungi_structure"],"d6a":["class9/biology/bacteriophage_virus"],"d4":["class9/biology/specimen_identification"]},
  prac:{nodes:["d4","d5"],items:[{act:"lab",n:8,label:"Practical 8 · identify specimens"}]}
},ix5:{
  num:5,title:"Exploring Mixtures and their Separation",short:"Mixtures",shortHi:"मिश्रण",pages:"pp. 72–93",
  book:[
    {id:"m1",n:"Kinds of mixtures",s:"1 · Mixtures",h:"मिश्रण के प्रकार",kind:"section",topic:"types",kids:[
      {id:"m1a",n:"Homogeneous: uniform throughout",h:"समांगी",kind:"point",d:"A solution, e.g. salt water, vinegar, soda."},
      {id:"m1b",n:"Heterogeneous: not uniform",h:"विषमांगी",kind:"section",d:"Parts differ, e.g. sand in water, oil and water, smoke.",kids:[
        {id:"m1b_0",n:"Gas mixtures",h:"गैसीय मिश्रण",kind:"point",d:"Gas mixtures are mostly uniform; smoke, fog and dust in air are not."}]},
      {id:"m1c",n:"Solution · colloid · suspension",h:"तीन प्रकार",kind:"section",topic:"types",kids:[
        {id:"m1d",n:"Solution: under 1 nm",h:"विलयन",kind:"point",d:"Clear, does not settle, passes through filter paper, no Tyndall effect."},
        {id:"m1e",n:"Colloid: 1–1000 nm",h:"कोलॉइड",kind:"point",d:"Looks uniform, does not settle, passes through filter paper, shows Tyndall effect. Milk, blood."},
        {id:"m1f",n:"Suspension: over 1000 nm",h:"निलंबन",kind:"point",d:"Particles visible, settle on standing, can be filtered, scatter light. Chalk in water."}]},
      {id:"m1g",n:"Alloy: a solid solution",h:"मिश्रधातु",kind:"section",d:"Brass (Cu + Zn), bronze (Cu + Sn), stainless steel. Physical methods cannot separate it.",kids:[
        {id:"m1g_0",n:"Brass and bronze",h:"पीतल व कांसा",kind:"point",d:"About 80% Cu + 20% Zn; about 80% Cu + 20% Sn."},
        {id:"m1g_1",n:"Stainless steel",h:"स्टेनलेस स्टील",kind:"point",d:"Iron with carbon, chromium, nickel, molybdenum."},
        {id:"m1g_2",n:"Why make alloys",h:"मिश्रधातु क्यों",kind:"point",d:"Stronger, more rigid or corrosion-resistant."}]}]},
    {id:"m2",n:"Concentration",s:"2 · Concentration",h:"सांद्रता",kind:"section",topic:"conc",kids:[
      {id:"m2a",n:"Solute, solvent, concentration",h:"विलेय व विलायक",kind:"section",d:"Solute dissolves in solvent. Concentration: amount of solute in a given amount of solution or solvent.",kids:[
        {id:"m2a_0",n:"Why it matters",h:"महत्त्व",kind:"point",d:"ORS, saline and pesticide sprays need the right proportion; too little or too much fails or harms."}]},
      {id:"m2b",n:"% m/m: g in 100 g solution",h:"द्रव्यमान प्रतिशत",kind:"point",d:"Solute mass ÷ solution mass × 100. 10 g salt + 90 g water: 10 ÷ 100 × 100 = 10% m/m. Solution mass = solute + solvent."},
      {id:"m2c",n:"% m/v: g in 100 mL solution",h:"द्रव्यमान/आयतन प्रतिशत",kind:"point",d:"Solute mass (g) ÷ solution volume (mL) × 100. 5 g glucose made up to 100 mL = 5% m/v. Saline drip is 0.9% m/v."},
      {id:"m2d",n:"% v/v: mL in 100 mL solution",h:"आयतन प्रतिशत",kind:"point",d:"Solute volume ÷ solution volume × 100. 1 mL pesticide made up to 100 mL = 1% v/v. Vinegar is 5% acetic acid."},
      {id:"m2e",n:"Practice: solve it",h:"अभ्यास",kind:"point",d:"Zinc oxide in 300 g of 4% talc = 12 g. Two 15 mL spoons of juice in 150 mL = 20% v/v."}]},
    {id:"m3",n:"Solubility",s:"3 · Solubility",h:"विलेयता",kind:"section",topic:"conc",kids:[
      {id:"m3a",n:"Saturated solution",h:"संतृप्त विलयन",kind:"point",d:"Cannot dissolve more solute at that temperature."},
      {id:"m3b",n:"Solids: more when hot",h:"ठोस",kind:"point",d:"Solubility of most solids rises with temperature; common salt changes very little."},
      {id:"m3c",n:"Gases: less when hot",h:"गैस",kind:"point",d:"Solubility of gases in liquids falls as temperature rises."},
      {id:"m3d",n:"Reading a solubility curve",h:"विलेयता वक्र",kind:"point",d:"Steeper curve: more crystals on cooling. Potassium nitrate: 62 g per 100 g water at 40 °C, so 31 g in 50 g."}]},
    {id:"m4",n:"Separating homogeneous mixtures",s:"4 · Uniform",h:"समांगी का पृथक्करण",kind:"section",topic:"lab",kids:[
      {id:"m4a",n:"Evaporation: keep the solid",h:"वाष्पीकरण",kind:"point",d:"The solvent escapes and is lost, e.g. salt from sea water."},
      {id:"m4b",n:"Crystallisation: pure crystals",h:"क्रिस्टलीकरण",kind:"section",d:"Cool a hot saturated solution; slow cooling gives bigger crystals. E.g. copper sulfate.",kids:[
        {id:"m4b_0",n:"Principle",h:"सिद्धांत",kind:"point",d:"Solubility differs with temperature; extra solute separates on cooling."},
        {id:"m4b_1",n:"Steps",h:"चरण",kind:"point",d:"Make hot saturated solution, filter hot, cool slowly, filter, rinse and dry crystals."},
        {id:"m4b_2",n:"Fast vs slow cooling",h:"शीतलन दर",kind:"point",d:"Fast gives small, poor crystals; slow gives large, shaped ones."},
        {id:"m4b_3",n:"Use: purification",h:"शुद्धीकरण",kind:"point",d:"Removes impurities present in small amount."},
        {id:"m4b_4",n:"Natural crystals",h:"प्राकृतिक क्रिस्टल",kind:"point",d:"Snow, frost, quartz, cave formations."}]},
      {id:"m4c",n:"Distillation: get the liquid back",h:"आसवन",kind:"section",d:"Boil, then condense. For liquids whose boiling points differ by 25 °C or more, e.g. acetone (56 °C) and water.",kids:[
        {id:"m4c_0",n:"Apparatus",h:"उपकरण",kind:"point",d:"Distillation flask, thermometer, water condenser, receiver flask."},
        {id:"m4c_1",n:"What happens",h:"प्रक्रिया",kind:"point",d:"Lower-boiling liquid vaporises, condenses and is collected; the rest stays."}]},
      {id:"m4d",n:"Fractional distillation",h:"प्रभाजी आसवन",kind:"section",d:"For boiling points closer than 25 °C; separates petroleum into gas, petrol, kerosene, diesel.",kids:[
        {id:"m4d_0",n:"Petroleum fractions",h:"पेट्रोलियम अंश",kind:"point",d:"Petroleum gas, petrol, kerosene, diesel, lubricating oil, bitumen."},
        {id:"m4d_1",n:"LPG",h:"एल.पी.जी.",kind:"point",d:"Petroleum gas liquefied under pressure in cylinders."}]},
      {id:"m4e",n:"Paper chromatography",h:"पेपर क्रोमैटोग्राफी",kind:"section",d:"Dyes move at different speeds up the paper. Draw the line in pencil; keep the solvent below the spot.",kids:[
        {id:"m4e_0",n:"Principle",h:"सिद्धांत",kind:"point",d:"Components interact differently with solvent and paper, so move at different speeds."},
        {id:"m4e_1",n:"Solvent choice",h:"विलायक चयन",kind:"point",d:"Water, salt solution, alcohol or a mixture, by substance."},
        {id:"m4e_2",n:"Uses",h:"उपयोग",kind:"point",d:"Separate inks, food colours and leaf or petal pigments."}]}]},
    {id:"m5",n:"Separating heterogeneous mixtures",s:"5 · Non-uniform",h:"विषमांगी का पृथक्करण",kind:"section",topic:"lab",kids:[
      {id:"m5a",n:"Filtration and decantation",h:"छानना व निथारना",kind:"point",d:"Remove large insoluble particles; fine ones may pass through."},
      {id:"m5b",n:"Separating funnel",h:"पृथक्कारी कीप",kind:"section",d:"Immiscible liquids form layers by density; drain the lower one. Water below, oil above.",kids:[
        {id:"m5b_0",n:"Steps",h:"चरण",kind:"point",d:"Let layers settle, drain lower layer, discard the mixed middle portion, collect upper layer."}]},
      {id:"m5c",n:"Sublimation",h:"ऊर्ध्वपातन",kind:"section",d:"Camphor or naphthalene goes solid → vapour and deposits back as solid; sand stays.",kids:[
        {id:"m5c_0",n:"Sublimation and deposition",h:"निक्षेपण",kind:"point",d:"Solid to vapour without liquid; vapour back to solid without liquid."},
        {id:"m5c_1",n:"Sublimable solids",h:"उदाहरण",kind:"point",d:"Camphor, naphthalene, dry ice (solid CO₂)."}]},
      {id:"m5d",n:"Centrifugation",h:"अपकेंद्रण",kind:"point",d:"Fast spinning pushes heavier particles to the bottom, e.g. blood cells from plasma."},
      {id:"m5e",n:"Coagulation",h:"स्कंदन",kind:"section",d:"Alum makes fine mud clump and settle; acid turns milk into paneer.",kids:[
        {id:"m5e_0",n:"Coagulant",h:"स्कंदक",kind:"point",d:"The substance that causes clumping: alum in water, acid in milk."},
        {id:"m5e_1",n:"Then separate",h:"आगे का चरण",kind:"point",d:"Clumps settle (sedimentation); decant or filter."}]}]},
    {id:"m6",n:"Tyndall effect and colloids",s:"6 · Tyndall",h:"टिंडल प्रभाव",kind:"section",topic:"types",kids:[
      {id:"m6a",n:"Particles scatter light",h:"प्रकाश का प्रकीर्णन",kind:"point",d:"The beam becomes visible in colloids and suspensions, not in true solutions."},
      {id:"m6b",n:"Seen around us",h:"दैनिक उदाहरण",kind:"point",d:"Sunbeam through leaves, stadium floodlights in dust, hazy city air."},
      {id:"m6c",n:"Dispersed phase and medium",h:"परिक्षिप्त प्रावस्था व माध्यम",kind:"point",d:"Particles are the dispersed phase; what holds them is the dispersion medium."},
      {id:"m6d",n:"Emulsions: liquid in liquid",h:"पायस",kind:"point",d:"Oil-in-water: milk. Water-in-oil: butter, cold cream. An emulsifier keeps them mixed."}]},
    {id:"m7",n:"Daily life and India",s:"7 · Daily life",h:"जीवन में उपयोग",kind:"section",kids:[
      {id:"m7a",n:"ORS: Dilip Mahalanabis",h:"ओ.आर.एस.",kind:"point",d:"Fixed amounts of salt and sugar in water treat dehydration; it has saved millions of lives."},
      {id:"m7b",n:"Traditional salt and perfume",h:"पारंपरिक विधियाँ",kind:"point",d:"Panga salt by boiling brine, karkatch by sun evaporation; Kannauj ittar by Deg-Bhapka distillation."},
      {id:"m7c",n:"Blood components",h:"रक्त के घटक",kind:"point",d:"Centrifuging donated blood gives plasma, platelets, white and red cells."},
      {id:"m7d",n:"Paperfuge",h:"पेपरफ्यूज",kind:"point",d:"A hand-spun paper disc works as a cheap centrifuge for blood tests."},
      {id:"m7e",n:"Water, sewage and waste",h:"जल व कचरा प्रबंधन",kind:"point",d:"Sewage: sedimentation, coagulation, filtration. Segregate dry and wet waste at home."}]},
    {id:"m8",n:"Exam traps — check yourself",s:"8 · Exam traps",h:"परीक्षा में सावधानी",kind:"section",kids:[
      {id:"m8a",n:"Divide by solution, not solvent",h:"विलयन से भाग",kind:"point",d:"20 g sugar + 80 g water is 20%, not 25%."},
      {id:"m8b",n:"Milk looks uniform but is a colloid",h:"दूध कोलॉइड है",kind:"point",d:"The Tyndall effect shows it; it is heterogeneous."},
      {id:"m8c",n:"Colloids pass through filter paper",h:"छानने से अलग नहीं",kind:"point",d:"Use centrifugation or coagulation, not filtration."},
      {id:"m8d",n:"Sublimation is not evaporation",h:"ऊर्ध्वपातन ≠ वाष्पीकरण",kind:"point",d:"Sublimation starts from a solid; evaporation from a liquid."},
      {id:"m8e",n:"Order for sand, salt, naphthalene",h:"पृथक्करण क्रम",kind:"point",d:"Sublime naphthalene, add water, filter off sand, then evaporate or crystallise salt."},
      {id:"m8f",n:"Condenser water: in low, out high",h:"संघनित्र",kind:"point",d:"So the jacket stays full of cold water."}]}
  ],
  xlinks:[["m1d","m6a","no scattering"],["m1e","m8b","milk"],["m1e","m8c","filtration"],["m2b","m8a","common mistake"],["m3b","m4b","why it works"],["m4a","m4b","compare"],["m4c","m4d","boiling points"],["m5c","m8d","compare"],["m5c","m8e","first step"],["m4c","m8f","apparatus"],["m5d","m7c","used on blood"],["m5e","m7e","water treatment"]],
  lesson:{},
  kc:{0:["m1a","m1b"],1:["m1c","m6"],2:["m2"],3:["m4","m5"]},
  images:{},
  prac:{nodes:["m1c","m4","m5"],items:[{act:"lab",n:1,label:"Practical 1 · solution, suspension, colloid"},{act:"lab",n:2,label:"Practical 2 · separation"}]}
},ix6:{
  num:8,title:"Journey Inside the Atom",short:"Atom",shortHi:"परमाणु",pages:"pp. 140–161",
  book:[
    {id:"a1",n:"Idea of the atom",s:"1 · The idea",h:"परमाणु की अवधारणा",kind:"section",kids:[
      {id:"a1a",n:"Kanada: parmanu",h:"कणाद का परमाणु",kind:"section",d:"Divide matter repeatedly and you reach an indivisible particle. Recorded in the Vaisesika Sutras.",kids:[
        {id:"a1a_0",n:"Parmanu cannot be sensed",h:"इन्द्रियों से परे",kind:"point",d:"Infinitely small, not perceived by the senses."},
        {id:"a1a_1",n:"Dyads and triads",h:"द्विअणुक और त्रिअणुक",kind:"point",d:"Two or three parmanus join, and so on, to build all matter, including living bodies."},
        {id:"a1a_2",n:"What it did not say",h:"क्या नहीं बताया",kind:"point",d:"No proportions were given for how parmanus combine. It was reasoning, not experiment."}]},
      {id:"a1b",n:"Democritus: atomos",h:"डेमोक्रिटस",kind:"point",d:"Leucippus and Democritus: atomos means indivisible. A thought, not an experiment."},
      {id:"a1c",n:"Dalton, 1808: first scientific theory",h:"डाल्टन का सिद्धांत",kind:"point",d:"All matter is made of indivisible atoms; atoms of one element are alike. Later shown to be only partly true."}]},
    {id:"a2",n:"Three subatomic particles",s:"2 · Particles",h:"अवपरमाणुक कण",kind:"section",topic:"atom",kids:[
      {id:"a2a",n:"Electron: charge −1",h:"इलेक्ट्रॉन",kind:"section",d:"J. J. Thomson, 1897, from cathode rays (cathode to anode). Same in every gas and cathode material; mass negligible.",kids:[
        {id:"a2a_0",n:"Cathode ray tube",h:"कैथोड किरण नली",kind:"point",d:"Glass tube, two electrodes, gas at very low pressure, high voltage (J. J. Thomson, 1897)."},
        {id:"a2a_1",n:"What was observed",h:"क्या दिखा",kind:"point",d:"Rays travel from the cathode (−) to the anode (+): cathode rays."},
        {id:"a2a_2",n:"What was concluded",h:"निष्कर्ष",kind:"point",d:"Electric and magnetic fields show negative particles, much lighter than atoms. So atoms have parts."},
        {id:"a2a_3",n:"Present in every atom",h:"हर परमाणु में",kind:"point",d:"Rays do not depend on the cathode metal or the gas used."},
        {id:"a2a_4",n:"Actual charge",h:"वास्तविक आवेश",kind:"point",d:"−1.602 × 10⁻¹⁹ C, taken as −1 by convention."}]},
      {id:"a2b",n:"Proton: charge +1",h:"प्रोटॉन",kind:"section",d:"In the nucleus; named by Rutherford. Charge equal and opposite to the electron; far heavier.",kids:[
        {id:"a2b_0",n:"Neutrality proves the count",h:"उदासीनता से गिनती",kind:"point",d:"He: 2 protons, 2 electrons. Na: 11 protons, 11 electrons."},
        {id:"a2b_1",n:"Much heavier than electron",h:"इलेक्ट्रॉन से बहुत भारी",kind:"point",d:"Charge is equal and opposite, but the proton carries far more mass."}]},
      {id:"a2c",n:"Neutron: no charge",h:"न्यूट्रॉन",kind:"section",d:"James Chadwick, 1932. Mass nearly equal to a proton; in every nucleus except ordinary hydrogen.",kids:[
        {id:"a2c_0",n:"The mass puzzle",h:"द्रव्यमान की पहेली",kind:"point",d:"He has 2 protons yet weighs about 4 times H. Something uncharged had to add mass."},
        {id:"a2c_1",n:"Symbol and charge",h:"प्रतीक और आवेश",kind:"point",d:"n⁰, relative charge 0; electron e⁻ is −1, proton p⁺ is +1."}]},
      {id:"a2d",n:"Why neutrons are needed",h:"न्यूट्रॉन क्यों",kind:"section",d:"They explain the extra mass (He is 4 times H, not 2) and help hold repelling protons together.",kids:[
        {id:"a2d_0",n:"Nuclear force",h:"नाभिकीय बल",kind:"point",d:"Neutrons space the protons apart and strengthen the force that holds the nucleus together."},
        {id:"a2d_1",n:"Heavy atoms need more",h:"भारी परमाणु में अधिक",kind:"point",d:"C 6p 6n and O 8p 8n are balanced; Fe is 26p 30n; U is 92p 146n."}]},
      {id:"a2e",n:"Atom is neutral",h:"परमाणु उदासीन है",kind:"point",d:"Number of protons = number of electrons, e.g. sodium has 11 of each."}]},
    {id:"a3",n:"Models of the atom",s:"3 · Models",h:"परमाणु मॉडल",kind:"section",topic:"models",kids:[
      {id:"a3a",n:"Thomson: plum pudding",h:"थॉमसन का मॉडल",kind:"section",d:"A sphere of positive charge with electrons spread in it, like seeds in a watermelon. Explains neutrality.",kids:[
        {id:"a3a_0",n:"Puzzle it solved",h:"कौन-सी पहेली",kind:"point",d:"Electrons are negative, atom is neutral, so where is the positive charge?"},
        {id:"a3a_1",n:"Why it failed",h:"असफल क्यों",kind:"point",d:"Spread-out charge cannot bounce an alpha particle back, as the gold foil test showed."}]},
      {id:"a3b",n:"Gold foil experiment",h:"स्वर्ण पन्नी प्रयोग",kind:"section",d:"Geiger and Marsden, 1911: most alpha particles passed straight, some deflected sharply, a few bounced back.",kids:[
        {id:"a3b_0",n:"Set-up",h:"प्रयोग व्यवस्था",kind:"point",d:"A narrow beam of α-particles (+) aimed at a very thin gold foil."},
        {id:"a3b_1",n:"Expected by Thomson's model",h:"अपेक्षित परिणाम",kind:"point",d:"All particles pass straight or bend only slightly."},
        {id:"a3b_2",n:"Most passed straight",h:"अधिकतर सीधे निकले",kind:"point",d:"So most of the atom is empty space."},
        {id:"a3b_3",n:"Few bent sharply or returned",h:"कुछ मुड़े या लौटे",kind:"point",d:"So positive charge and mass sit in a tiny dense centre."},
        {id:"a3b_4",n:"Name: α-ray scattering",h:"α-किरण प्रकीर्णन",kind:"point",d:"Deflection from the straight path is called scattering."}]},
      {id:"a3c",n:"Rutherford: nuclear model",h:"रदरफोर्ड का मॉडल",kind:"section",d:"Mostly empty space; tiny dense positive nucleus holds most of the mass; electrons revolve around it.",kids:[
        {id:"a3c_0",n:"Planetary model",h:"ग्रहीय मॉडल",kind:"point",d:"Electrons revolve around the nucleus somewhat like planets around the Sun."},
        {id:"a3c_1",n:"Nucleus",h:"नाभिक",kind:"point",d:"Dense, holds all positive charge and most of the mass."}]},
      {id:"a3d",n:"Size: atom and nucleus",h:"आकार",kind:"point",d:"Atom about 10⁻¹⁰ m, nucleus about 10⁻¹⁵ m: one lakh times smaller. A pepper grain in a cricket ground."},
      {id:"a3e",n:"Flaw: atom should collapse",h:"सीमा: स्थायित्व",kind:"point",d:"A revolving electron accelerates, so it should lose energy and spiral into the nucleus."},
      {id:"a3f",n:"Bohr, 1913: fixed energy shells",h:"बोर का मॉडल",kind:"section",d:"Electrons move in shells K, L, M, N without losing energy. Energy rises away from the nucleus.",kids:[
        {id:"a3f_0",n:"Stationary orbits",h:"स्थिर कक्षाएँ",kind:"point",d:"Fixed circular paths with definite energy; no energy is lost while in one."},
        {id:"a3f_1",n:"Shell names",h:"कक्ष के नाम",kind:"point",d:"K, L, M, N for n = 1, 2, 3, 4. K is nearest and lowest in energy."},
        {id:"a3f_2",n:"Why K, not A",h:"K से आरम्भ क्यों",kind:"point",d:"Barkla named the first X-ray line K, leaving room for earlier ones; Bohr reused it."},
        {id:"a3f_3",n:"How it fixed Rutherford",h:"कमी कैसे दूर हुई",kind:"point",d:"An allowed orbit does not radiate energy, so the electron does not spiral in."}]},
      {id:"a3g",n:"Jumping between shells",h:"कोश परिवर्तन",kind:"point",d:"An electron absorbs or releases exactly the energy difference between two shells; never stays in between."},
      {id:"a3h",n:"Today: electron cloud",h:"इलेक्ट्रॉन अभ्र",kind:"section",d:"Bohr is not fully correct. The quantum model gives only regions where an electron is likely to be.",kids:[
        {id:"a3h_0",n:"STM and TEM",h:"इलेक्ट्रॉन सूक्ष्मदर्शी",kind:"point",d:"STM images atoms on surfaces; TEM shows their arrangement in very thin samples."},
        {id:"a3h_1",n:"Models kept changing",h:"मॉडल क्यों बदले",kind:"point",d:"Dalton → Thomson → Rutherford → Bohr → quantum: each new experiment exposed a gap."}]}]},
    {id:"a4",n:"Electrons in shells",s:"4 · Shells",h:"इलेक्ट्रॉनिक विन्यास",kind:"section",topic:"atom",kids:[
      {id:"a4a",n:"Maximum in a shell: 2n²",h:"अधिकतम क्षमता",kind:"section",d:"Bohr–Bury rule: K = 2, L = 8, M = 18.",kids:[
        {id:"a4a_0",n:"K, L, M by 2n²",h:"K, L, M की क्षमता",kind:"point",d:"n = 1: 2×1² = 2; n = 2: 2×2² = 8; n = 3: 2×3² = 18."},
        {id:"a4a_1",n:"Electronic configuration",h:"इलेक्ट्रॉनिक विन्यास",kind:"point",d:"The distribution of electrons among shells, written K, L, M, e.g. Cl 2,8,7."}]},
      {id:"a4b",n:"Outermost shell: at most 8",h:"बाह्यतम कोश",kind:"point",d:"The first shell, when outermost, holds only 2."},
      {id:"a4c",n:"Fill inner shells first",h:"भरने का क्रम",kind:"point",d:"K, then L, then M. Sodium (11) is 2, 8, 1."},
      {id:"a4d",n:"Elements 1–9",h:"तत्व 1–9",kind:"point",d:"H 1 · He 2 · Li 2,1 · Be 2,2 · B 2,3 · C 2,4 · N 2,5 · O 2,6 · F 2,7"},
      {id:"a4e",n:"Elements 10–18",h:"तत्व 10–18",kind:"point",d:"Ne 2,8 · Na 2,8,1 · Mg 2,8,2 · Al 2,8,3 · Si 2,8,4 · P 2,8,5 · S 2,8,6 · Cl 2,8,7 · Ar 2,8,8"}]},
    {id:"a5",n:"Valency",s:"5 · Valency",h:"संयोजकता",kind:"section",topic:"atom",kids:[
      {id:"a5a",n:"Valence shell and electrons",h:"संयोजी इलेक्ट्रॉन",kind:"point",d:"The outermost shell with electrons, and the electrons in it."},
      {id:"a5b",n:"Octet makes an atom stable",h:"अष्टक",kind:"section",d:"8 valence electrons (2 for helium): largely unreactive, valency 0, e.g. Ne, Ar.",kids:[
        {id:"a5b_0",n:"Helium: duplet",h:"हीलियम: द्विक",kind:"point",d:"2 electrons fill its only shell, so it is stable."},
        {id:"a5b_1",n:"Incomplete shell: reactive",h:"अधूरा कोश: क्रियाशील",kind:"point",d:"Such atoms lose, gain or share electrons to reach 8 (or 2)."}]},
      {id:"a5c",n:"Valency: lose, gain or share",h:"संयोजकता का नियम",kind:"section",d:"1–4 valence electrons: valency = that number. 5–7: valency = 8 minus it.",kids:[
        {id:"a5c_0",n:"Fewer than 4: lose",h:"4 से कम: त्यागना",kind:"point",d:"Li, Na valency 1; Be, Mg 2; B, Al 3."},
        {id:"a5c_1",n:"More than 4: gain",h:"4 से अधिक: ग्रहण",kind:"point",d:"N, P valency 3; O, S 2; F, Cl 1."},
        {id:"a5c_2",n:"Exactly 4: share",h:"ठीक 4: साझा",kind:"point",d:"C and Si have valency 4."},
        {id:"a5c_3",n:"Already full: zero",h:"पूर्ण कोश: शून्य",kind:"point",d:"He, Ne, Ar have valency 0."}]},
      {id:"a5d",n:"Na 1 · O 2 · C 4",h:"उदाहरण",kind:"point",d:"Na 2,8,1 loses 1; O 2,6 gains 2; C 2,4 shares 4."},
      {id:"a5e",n:"From a formula",h:"सूत्र से",kind:"section",d:"Count H or Cl joined: O in H₂O is 2, N in NH₃ is 3, Mg in MgCl₂ is 2.",kids:[
        {id:"a5e_0",n:"Why H and Cl are used",h:"H और Cl क्यों",kind:"point",d:"Both have combining capacity 1, so counting them gives the partner's capacity."}]}]},
    {id:"a6",n:"Symbols of elements",s:"6 · Symbols",h:"तत्वों के प्रतीक",kind:"section",kids:[
      {id:"a6a",n:"IUPAC writing rule",h:"लिखने का नियम",kind:"section",d:"First letter capital, second small: Al, Co (CO is carbon monoxide), Cl, Zn.",kids:[
        {id:"a6a_0",n:"First or first two letters",h:"पहला या पहले दो अक्षर",kind:"point",d:"H, C, O; He, Co, Al."},
        {id:"a6a_1",n:"First and a later letter",h:"पहला और आगे का अक्षर",kind:"point",d:"Cl (chlorine), Zn (zinc)."},
        {id:"a6a_2",n:"Who approves names",h:"नाम कौन तय करता है",kind:"point",d:"IUPAC. About 118 elements are known today; about 69 by 1869."},
        {id:"a6a_3",n:"Why symbols matter",h:"प्रतीक क्यों ज़रूरी",kind:"point",d:"Understood by scientists in every language."}]},
      {id:"a6b",n:"Latin and other names",h:"लैटिन नाम",kind:"section",d:"Na natrium · K kalium · Fe ferrum · Cu cuprum · Ag argentum · Au aurum · Pb plumbum · Hg hydrargyros · W wolfram",kids:[
        {id:"a6b_0",n:"Metals to remember",h:"याद रखने योग्य",kind:"point",d:"Al, Ba, Ca, Mg, Zn, Co, U keep letters from English names."},
        {id:"a6b_1",n:"Non-metals to remember",h:"अधातु प्रतीक",kind:"point",d:"B, C, N, O, F, Ne, Si, S, Cl, Ar, Br, I."}]},
      {id:"a6c",n:"From Dalton to Berzelius",h:"प्रतीकों का इतिहास",kind:"point",d:"Dalton used picture symbols (1803); Berzelius proposed letters from Latin names (1813)."}]},
    {id:"a7",n:"Atomic number and mass number",s:"7 · Z and A",h:"परमाणु व द्रव्यमान संख्या",kind:"section",topic:"atom",kids:[
      {id:"a7a",n:"Atomic number Z = protons",h:"परमाणु संख्या",kind:"section",d:"Z decides which element it is.",kids:[
        {id:"a7a_0",n:"Z fixes identity",h:"Z से पहचान",kind:"point",d:"No two elements share Z; it also decides chemical behaviour."},
        {id:"a7a_1",n:"Neutral atom",h:"उदासीन परमाणु",kind:"point",d:"Electrons = Z. H has Z = 1, He has Z = 2."}]},
      {id:"a7b",n:"Mass number A = p + n",h:"द्रव्यमान संख्या",kind:"section",d:"Protons and neutrons together are nucleons.",kids:[
        {id:"a7b_0",n:"H, He, Li",h:"H, He, Li",kind:"point",d:"A = 1 (1p, 0n), 4 (2p, 2n), 7 (3p, 4n)."},
        {id:"a7b_1",n:"Electron mass ignored",h:"इलेक्ट्रॉन द्रव्यमान नगण्य",kind:"point",d:"So A counts only nucleons."}]},
      {id:"a7c",n:"Notation: A above, Z below",h:"संकेतन",kind:"point",d:"Written left of the symbol: carbon has A = 12 on top, Z = 6 below."},
      {id:"a7d",n:"Solve: find p, n, e",h:"अभ्यास",kind:"point",d:"Neutrons = A − Z. For Na, A = 23, Z = 11: 11 protons, 11 electrons, 12 neutrons."},
        {id:"a7_0",n:"Unified atomic mass unit (u)",h:"एकीकृत परमाणु द्रव्यमान इकाई",kind:"point",d:"Unit for tiny atomic masses, since the kilogram is too large. Older name: amu."}]},
    {id:"a8",n:"Isotopes and isobars",s:"8 · Isotopes",h:"समस्थानिक व समभारिक",kind:"section",topic:"atom",kids:[
      {id:"a8a",n:"Isotopes: same Z, different A",h:"समस्थानिक",kind:"section",d:"Protium, deuterium, tritium (0, 1, 2 neutrons); C-12, C-13, C-14.",kids:[
        {id:"a8a_0",n:"Hydrogen isotopes",h:"हाइड्रोजन के समस्थानिक",kind:"point",d:"Protium about 99.98%, deuterium 0.015%, tritium in traces; each has 1 proton, 1 electron."},
        {id:"a8a_1",n:"Carbon isotopes",h:"कार्बन के समस्थानिक",kind:"point",d:"C-12, C-13, C-14 have 6, 7, 8 neutrons; C-12 is the most abundant."},
        {id:"a8a_2",n:"Dalton corrected",h:"डाल्टन में सुधार",kind:"point",d:"Atoms of one element need not have the same mass."}]},
      {id:"a8b",n:"Same chemistry, different physics",h:"गुणधर्म",kind:"point",d:"Same electrons, so same chemical properties; mass, melting and boiling points differ."},
      {id:"a8c",n:"Average atomic mass",h:"औसत परमाणु द्रव्यमान",kind:"section",d:"Weighted by abundance. Cl: 35 × 75% + 37 × 25% = 35.5 u. No single atom weighs 35.5 u.",kids:[
        {id:"a8c_0",n:"Simple mean is wrong",h:"साधारण औसत गलत",kind:"point",d:"(35 + 37) ÷ 2 = 36 u ignores how common each isotope is."},
        {id:"a8c_1",n:"Weighted mean",h:"भारित औसत",kind:"point",d:"Σ (isotope mass × % abundance ÷ 100)."},
        {id:"a8c_2",n:"Meaning of 35.5 u",h:"35.5 u का अर्थ",kind:"point",d:"In 10 lakh Cl atoms, about 7.5 lakh are Cl-35 and 2.5 lakh Cl-37."},
        {id:"a8c_3",n:"Solve: bromine",h:"हल करें: ब्रोमीन",kind:"point",d:"79 × 49.7% + 81 × 50.3% = 80.006, about 80 u."}]},
      {id:"a8d",n:"Uses of isotopes",h:"उपयोग",kind:"point",d:"U-235: reactor fuel · Co-60: cancer treatment · I-131: goitre and thyroid cancer · C-14: dating fossils."},
      {id:"a8e",n:"Isobars: same A, different Z",h:"समभारिक",kind:"section",d:"Argon (18), potassium (19) and calcium (20), each with mass number 40.",kids:[
        {id:"a8e_0",n:"Different elements",h:"अलग तत्व",kind:"point",d:"Different protons and chemistry, but the same total number of nucleons."}]}]},
    {id:"a9",n:"India and atomic science",s:"9 · India",h:"भारत का योगदान",kind:"section",kids:[
      {id:"a9a",n:"Homi J. Bhabha",h:"होमी भाभा",kind:"point",d:"Father of the Indian nuclear programme; founded TIFR and BARC for peaceful use of atomic energy."},
      {id:"a9b",n:"BARC neutron scattering",h:"बार्क अनुसंधान",kind:"point",d:"Reactors such as Dhruva help study superconductors, battery materials and drug molecules."},
        {id:"a9_0",n:"Raja Ramanna",h:"राजा रमन्ना",kind:"point",d:"Key contributor to India's peaceful nuclear energy programme (Chapter 9 of the book)."}]},
    {id:"a10",n:"Exam traps — check yourself",s:"10 · Exam traps",h:"परीक्षा में सावधानी",kind:"section",kids:[
      {id:"a10a",n:"Gold foil did not find neutrons",h:"न्यूट्रॉन नहीं खोजे",kind:"point",d:"It showed the nucleus. Chadwick found the neutron 21 years later."},
      {id:"a10b",n:"Mass number is not atomic mass",h:"A ≠ परमाणु द्रव्यमान",kind:"point",d:"A is a whole count of one atom; atomic mass is a weighted average in u."},
      {id:"a10c",n:"M shell capacity is not octet",h:"18 बनाम 8",kind:"point",d:"M can hold 18, but as the outermost shell it holds at most 8."},
      {id:"a10d",n:"Helium is stable with 2",h:"हीलियम",kind:"point",d:"Its only shell K is full, so valency is 0."},
      {id:"a10e",n:"Isotope or isobar?",h:"पहचानें",kind:"point",d:"Same proton number: isotopes. Same mass number: isobars."},
      {id:"a10f",n:"Electrons do not add to A",h:"इलेक्ट्रॉन का द्रव्यमान",kind:"point",d:"Heavier electrons would change atomic mass, but not Z, A or charge."},
        {id:"a10_0",n:"Orbit is not a cloud",h:"कक्षा और अभ्र",kind:"point",d:"Bohr gives fixed paths; the modern model gives only probable regions."},
        {id:"a10_1",n:"Why electrons do not fly off",h:"इलेक्ट्रॉन छिटकते क्यों नहीं",kind:"point",d:"Attraction between the negative electron and the positive nucleus holds it."}]}
  ],
  xlinks:[["a1c","a8a","later corrected"],["a3a","a3b","tested by"],["a3b","a3c","conclusion"],["a3e","a3f","solved by"],["a2a","a3a","led to"],["a2c","a10a","not from gold foil"],["a2d","a7b","mass"],["a4d","a5c","gives valency"],["a4b","a10c","common mistake"],["a7b","a10b","compare"],["a8a","a8e","compare"],["a8c","a10b","average"],["a9a","a8d","peaceful use"]],
  lesson:{},
  kc:{0:["a1"],1:["a2"],2:["a3"],3:["a4"],4:["a6"],5:["a5"],6:["a7"],7:["a8"]},
  images:{},
  prac:{nodes:[],items:[]}
},ix7:{
  num:9,title:"Atomic Foundations of Matter",short:"Molecules",shortHi:"अणु",pages:"pp. 162–183",
  book:[
    {id:"m1",n:"Is mass lost in a change?",s:"1 · Mass in changes",h:"क्या परिवर्तन में द्रव्यमान घटता है?",kind:"section",kids:[
      {id:"m1a",n:"Physical change",h:"भौतिक परिवर्तन",kind:"point",d:"Salt dissolving or paper tearing: total mass stays the same."},
      {id:"m1b",n:"Chemical change, open vessel",h:"खुले पात्र में",kind:"point",d:"Vinegar + baking soda: CO₂ escapes, so the reading falls."},
      {id:"m1c",n:"Chemical change, closed vessel",h:"बंद पात्र में",kind:"point",d:"A balloon traps the CO₂: the reading does not change."},
      {id:"m1d",n:"No gas, open is fine",h:"गैस न बने तो",kind:"point",d:"Sodium sulfate + barium chloride → barium sulfate (white precipitate) + sodium chloride."},
      {id:"m1e",n:"Balance uncertainty",h:"तुला की अनिश्चितता",kind:"point",d:"±1 in the last digit is experimental error, not a change in mass."}]},
    {id:"m2",n:"Law of conservation of mass",s:"2 · Mass law",h:"द्रव्यमान संरक्षण नियम",kind:"section",topic:"conserve",kids:[
      {id:"m2a",n:"Statement",h:"कथन",kind:"point",d:"Matter is neither created nor destroyed in a chemical reaction."},
      {id:"m2b",n:"Lavoisier, 1789",h:"लवॉज़िए",kind:"point",d:"Proposed the law; called the father of modern chemistry."},
      {id:"m2c",n:"Mass balance",h:"द्रव्यमान संतुलन",kind:"point",d:"Total mass of reactants = total mass of products."},
      {id:"m2d",n:"Solved: CaCO₃ + HCl",h:"हल: CaCO₃ + HCl",kind:"point",d:"4.0 + 2.92 = 6.92 g; CO₂ 1.76 + water 0.72 + CaCl₂ 4.44 = 6.92 g."},
      {id:"m2e",n:"Solved: carbon burning",h:"हल: कार्बन का दहन",kind:"point",d:"12 g C + 32 g O → 44 g CO₂, so 2.4 g C gives 8.8 g CO₂."},
      {id:"m2f",n:"Test it: Zn + dilute HCl",h:"परीक्षण: Zn + HCl",kind:"point",d:"Hydrogen is formed, so use a closed set-up such as a balloon on the flask."}]},
    {id:"m3",n:"Law of constant proportion",s:"3 · Fixed ratio",h:"स्थिर अनुपात नियम",kind:"section",kids:[
      {id:"m3a",n:"Statement (Proust)",h:"कथन (प्राउस्ट)",kind:"point",d:"A compound always has its elements in a fixed ratio by mass, whatever its source or method."},
      {id:"m3b",n:"Also called",h:"अन्य नाम",kind:"point",d:"Law of definite proportions, or Proust's law."},
      {id:"m3c",n:"Water 1 : 8",h:"जल 1 : 8",kind:"point",d:"9 g of pure water from any source gives 1 g hydrogen and 8 g oxygen."},
      {id:"m3d",n:"Other examples",h:"अन्य उदाहरण",kind:"section",d:"Evidence from natural and prepared samples.",kids:[
        {id:"m3da",n:"Copper carbonate",h:"कॉपर कार्बोनेट",kind:"point",d:"Proust: same copper, carbon, oxygen proportion however prepared or found."},
        {id:"m3db",n:"Cinnabar (hingula)",h:"सिनेबार (हिंगुल)",kind:"point",d:"Red pigment: mercury 86.22%, sulfur 13.78%; heating splits it, grinding the two rebuilds it."},
        {id:"m3dc",n:"Carbon monoxide 3 : 4",h:"कार्बन मोनोऑक्साइड",kind:"point",d:"9 g carbon combines with 12 g oxygen."}]},
      {id:"m3e",n:"Solved: NaCl",h:"हल: NaCl",kind:"point",d:"Na : Cl = 23 : 35.5, so 46 g Na needs 71 g Cl."},
      {id:"m3f",n:"Compounds, not mixtures",h:"मिश्रण पर लागू नहीं",kind:"point",d:"A mixture can be made in any ratio; a compound cannot."}]},
    {id:"m4",n:"Dalton's atomic theory",s:"4 · Dalton's theory",h:"डाल्टन का परमाणु सिद्धांत",kind:"section",kids:[
      {id:"m4a",n:"John Dalton, 1808",h:"जॉन डाल्टन, 1808",kind:"point",d:"English teacher-scientist in Manchester; built the theory on the two mass laws."},
      {id:"m4b",n:"Postulate: meaning",h:"अभिगृहीत का अर्थ",kind:"point",d:"A basic assumption accepted without formal proof, from which ideas are built."},
      {id:"m4c",n:"The postulates",h:"मुख्य अभिगृहीत",kind:"section",d:"Five statements about atoms.",kids:[
        {id:"m4ca",n:"Matter is made of atoms",h:"पदार्थ परमाणुओं से",kind:"point",d:"Very tiny particles that take part in chemical reactions."},
        {id:"m4cb",n:"Indivisible",h:"अविभाज्य",kind:"point",d:"Not created or destroyed in a chemical reaction; they only rearrange."},
        {id:"m4cc",n:"Same element, same atoms",h:"एक तत्व, समान परमाणु",kind:"point",d:"Identical in mass and chemical properties."},
        {id:"m4cd",n:"Different elements differ",h:"भिन्न तत्व भिन्न",kind:"point",d:"Different masses and chemical properties."},
        {id:"m4ce",n:"Simple whole-number ratio",h:"सरल पूर्णांक अनुपात",kind:"point",d:"Atoms combine so; kind and relative number are constant in a given compound."}]},
      {id:"m4d",n:"What it explains",h:"क्या समझाता है",kind:"point",d:"Rearranged atoms keep mass; fixed atom ratios give fixed mass ratios."},
      {id:"m4e",n:"Where it was later revised",h:"बाद में सुधार",kind:"point",d:"Atoms have subatomic particles, and isotopes differ in mass (Chapter 8)."}]},
    {id:"m5",n:"Molecules and covalent bond",s:"5 · Molecules",h:"अणु और सहसंयोजक बंध",kind:"section",topic:"molecules",kids:[
      {id:"m5a",n:"Molecule",h:"अणु",kind:"point",d:"Neutral unit of two or more atoms that exists independently and shows the substance's properties."},
      {id:"m5b",n:"Why atoms combine",h:"परमाणु क्यों जुड़ते हैं",kind:"section",d:"To reach 8 valence electrons (2 for K shell); total energy falls, so it is more stable.",kids:[
        {id:"m5ba",n:"Chemical bond",h:"रासायनिक बंध",kind:"point",d:"The force that holds atoms together."},
        {id:"m5bb",n:"Two routes",h:"दो तरीके",kind:"point",d:"Sharing electrons (covalent) or transferring them (ionic)."},
        {id:"m5bc",n:"Stable atoms stay single",h:"स्थिर परमाणु अकेले",kind:"point",d:"He and Ne neither share nor transfer electrons."}]},
      {id:"m5c",n:"Covalent bond",h:"सहसंयोजक बंध",kind:"section",d:"A shared pair of electrons attracted by both nuclei.",kids:[
        {id:"m5ca",n:"H₂: single bond",h:"H₂: एकल बंध",kind:"point",d:"Each H shares 1 electron: H—H."},
        {id:"m5cb",n:"Cl₂: single bond",h:"Cl₂: एकल बंध",kind:"point",d:"Each Cl (2,8,7) shares 1: Cl—Cl."},
        {id:"m5cc",n:"O₂: double bond",h:"O₂: द्विबंध",kind:"point",d:"Each O (2,6) shares 2: O=O."},
        {id:"m5cd",n:"N₂: triple bond",h:"N₂: त्रिबंध",kind:"point",d:"Each N (2,5) shares 3: N≡N."},
        {id:"m5ce",n:"F₂: single bond",h:"F₂: एकल बंध",kind:"point",d:"Each F (2,7) shares 1: F—F."}]},
      {id:"m5d",n:"Electron-dot drawing",h:"इलेक्ट्रॉन-बिंदु संरचना",kind:"point",d:"Show only valence electrons; each shared pair sits between the two symbols."}]},
    {id:"m6",n:"Covalent compounds and their names",s:"6 · Covalent",h:"सहसंयोजक यौगिक",kind:"section",topic:"covalent",kids:[
      {id:"m6a",n:"Molecules of compounds",h:"यौगिक के अणु",kind:"section",d:"Atoms of different elements share electrons.",kids:[
        {id:"m6aa",n:"HCl",h:"HCl",kind:"point",d:"One shared pair: H—Cl."},
        {id:"m6ab",n:"H₂O",h:"H₂O",kind:"point",d:"O shares one pair with each of two H atoms."},
        {id:"m6ac",n:"NH₃ and H₂S",h:"NH₃ और H₂S",kind:"point",d:"N makes three single bonds with H; S makes two."},
        {id:"m6ad",n:"CO₂",h:"CO₂",kind:"point",d:"C makes a double bond with each O: O=C=O."}]},
      {id:"m6b",n:"Naming rules",h:"नामकरण के नियम",kind:"section",d:"Prefixes tell the number of atoms.",kids:[
        {id:"m6ba",n:"Prefixes",h:"उपसर्ग",kind:"point",d:"mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6."},
        {id:"m6bb",n:"Order and ending",h:"क्रम और अंत",kind:"point",d:"First element keeps its name; the second ends in -ide."},
        {id:"m6bc",n:"Mono and vowels",h:"mono और स्वर",kind:"point",d:"No mono on the first element; drop a/o before a vowel (monoxide, pentoxide), keep i (dioxide)."},
        {id:"m6bd",n:"Hydrogen first",h:"हाइड्रोजन पहले हो",kind:"point",d:"No prefix: H₂S is hydrogen sulfide."}]},
      {id:"m6c",n:"Names to practise",h:"नामों का अभ्यास",kind:"section",d:"Formula and name pairs.",kids:[
        {id:"m6ca",n:"CO, CO₂, CS₂",h:"CO, CO₂, CS₂",kind:"point",d:"Carbon monoxide, carbon dioxide, carbon disulfide."},
        {id:"m6cb",n:"PCl₃, SF₆",h:"PCl₃, SF₆",kind:"point",d:"Phosphorus trichloride, sulfur hexafluoride."},
        {id:"m6cc",n:"N₂O₄, N₂O₅, NO₂",h:"नाइट्रोजन के ऑक्साइड",kind:"point",d:"Dinitrogen tetroxide, dinitrogen pentoxide, nitrogen dioxide."},
        {id:"m6cd",n:"Common names",h:"प्रचलित नाम",kind:"point",d:"H₂O is water and NH₃ is ammonia."}]}]},
    {id:"m7",n:"Ionic bond by electron transfer",s:"7 · Ionic bond",h:"आयनिक बंध",kind:"section",topic:"ionic",kids:[
      {id:"m7a",n:"Lose, gain or share",h:"कौन देता, कौन लेता",kind:"point",d:"Fewer than 4 valence electrons: usually donate. More than 4: gain or share."},
      {id:"m7b",n:"Sodium becomes Na⁺",h:"सोडियम से Na⁺",kind:"point",d:"2,8,1 loses 1 electron: 11 protons, 10 electrons; a cation."},
      {id:"m7c",n:"Chlorine becomes Cl⁻",h:"क्लोरीन से Cl⁻",kind:"point",d:"2,8,7 gains 1 electron: 17 protons, 18 electrons; a chloride anion."},
      {id:"m7d",n:"Ionic bond",h:"आयनिक बंध",kind:"point",d:"Electrostatic attraction between oppositely charged ions."},
      {id:"m7e",n:"Ions",h:"आयन",kind:"point",d:"Charged particles: cations (+) and anions (−)."},
      {id:"m7f",n:"Crystal, not molecules",h:"क्रिस्टल, अणु नहीं",kind:"section",d:"Ions repeat in three dimensions.",kids:[
        {id:"m7fa",n:"Six neighbours",h:"छह पड़ोसी",kind:"point",d:"In NaCl each Na⁺ has 6 Cl⁻ around it and each Cl⁻ has 6 Na⁺."},
        {id:"m7fb",n:"Structure and lattice",h:"संरचना और जालक",kind:"point",d:"A lattice shows the ions as points, to see the arrangement."}]}]},
    {id:"m8",n:"Naming ions and ionic compounds",s:"8 · Ions",h:"आयनों के नाम और संयोजकता",kind:"section",kids:[
      {id:"m8a",n:"Naming rule",h:"नामकरण नियम",kind:"point",d:"Cation first, then anion; simple anions end in -ide (calcium oxide)."},
      {id:"m8b",n:"Cations",h:"धनायन",kind:"section",d:"Usually from metals.",kids:[
        {id:"m8ba",n:"Valency 1",h:"संयोजकता 1",kind:"point",d:"Na⁺, K⁺, Li⁺, Ag⁺, Cu⁺ (cuprous)."},
        {id:"m8bb",n:"Valency 2",h:"संयोजकता 2",kind:"point",d:"Mg²⁺, Ca²⁺, Ba²⁺, Zn²⁺, Fe²⁺ (ferrous), Cu²⁺ (cupric)."},
        {id:"m8bc",n:"Valency 3",h:"संयोजकता 3",kind:"point",d:"Al³⁺, Fe³⁺ (ferric)."}]},
      {id:"m8c",n:"Anions",h:"ऋणायन",kind:"section",d:"Usually from non-metals.",kids:[
        {id:"m8ca",n:"Valency 1",h:"संयोजकता 1",kind:"point",d:"F⁻, Cl⁻, Br⁻, I⁻."},
        {id:"m8cb",n:"Valency 2",h:"संयोजकता 2",kind:"point",d:"O²⁻, S²⁻."}]},
      {id:"m8d",n:"Polyatomic ions",h:"बहुपरमाणुक आयन",kind:"section",d:"A group of atoms carrying one charge.",kids:[
        {id:"m8da",n:"Charge 1−",h:"आवेश 1−",kind:"point",d:"Hydroxide OH⁻, nitrate NO₃⁻, hydrogencarbonate HCO₃⁻."},
        {id:"m8db",n:"Charge 2−",h:"आवेश 2−",kind:"point",d:"Carbonate CO₃²⁻, sulfate SO₄²⁻."},
        {id:"m8dc",n:"Ammonium, 1+",h:"अमोनियम",kind:"point",d:"NH₄⁺, the common polyatomic cation."}]}]},
    {id:"m9",n:"Writing chemical formulae",s:"9 · Writing formulae",h:"रासायनिक सूत्र लिखना",kind:"section",kids:[
      {id:"m9a",n:"Covalent compounds",h:"सहसंयोजक सूत्र",kind:"section",d:"Symbols, valencies, then criss-cross as subscripts.",kids:[
        {id:"m9aa",n:"Do not write 1",h:"1 नहीं लिखते",kind:"point",d:"H and Cl give HCl."},
        {id:"m9ab",n:"Examples",h:"उदाहरण",kind:"point",d:"H₂S, CCl₄, SO₂."}]},
      {id:"m9b",n:"Ionic compounds",h:"आयनिक सूत्र",kind:"section",d:"Cation first; criss-cross the charge numbers.",kids:[
        {id:"m9ba",n:"Simplest ratio",h:"सरलतम अनुपात",kind:"point",d:"Divide by the common factor: Mg₂O₂ → MgO; Ca₂(CO₃)₂ → CaCO₃."},
        {id:"m9bb",n:"No charges in formula",h:"सूत्र में आवेश नहीं",kind:"point",d:"CaCl₂, Al₂O₃; total positive equals total negative."},
        {id:"m9bc",n:"Brackets",h:"कोष्ठक",kind:"point",d:"Needed for two or more polyatomic ions: Mg(OH)₂, Al(OH)₃, Al₂(SO₄)₃."}]},
      {id:"m9c",n:"Practise",h:"अभ्यास",kind:"section",d:"Write, then check that the charges balance.",kids:[
        {id:"m9ca",n:"Nitrides and sulfide",h:"नाइट्राइड, सल्फाइड",kind:"point",d:"Mg₃N₂, Li₃N, Na₂S."},
        {id:"m9cb",n:"With groups",h:"समूह वाले",kind:"point",d:"Al(NO₃)₃, K₂SO₄, NH₄Cl, Al₂(CO₃)₃."},
        {id:"m9cc",n:"Ferric and cuprous",h:"फेरिक, क्यूप्रस",kind:"point",d:"FeCl₃, Fe₂O₃, Cu₂O."}]}]},
    {id:"m10",n:"Properties of ionic and covalent compounds",s:"10 · Ionic vs covalent",h:"आयनिक व सहसंयोजक गुण",kind:"section",kids:[
      {id:"m10a",n:"Solubility",h:"घुलनशीलता",kind:"section",d:"Which liquid dissolves it.",kids:[
        {id:"m10aa",n:"Ionic",h:"आयनिक",kind:"point",d:"NaCl, copper sulfate: generally dissolve in water, not in kerosene or petrol."},
        {id:"m10ab",n:"Covalent",h:"सहसंयोजक",kind:"point",d:"Camphor, naphthalene: not in water, but in kerosene or petrol."}]},
      {id:"m10b",n:"Electrical conductivity",h:"विद्युत चालकता",kind:"section",d:"Current needs ions that can move.",kids:[
        {id:"m10ba",n:"Solid ionic: no",h:"ठोस आयनिक: नहीं",kind:"point",d:"Ions are held in fixed positions."},
        {id:"m10bb",n:"Ionic in water: yes",h:"जलीय विलयन: हाँ",kind:"point",d:"Ions become free to move; the bulb glows."},
        {id:"m10bc",n:"Sugar: soluble, no",h:"शक्कर: घुले पर नहीं",kind:"point",d:"Covalent; dissolves but gives no ions."}]},
      {id:"m10c",n:"Melting and boiling points",h:"गलनांक, क्वथनांक",kind:"point",d:"Ionic high (strong forces between ions); covalent usually low."}]},
    {id:"m11",n:"Molecular and formula-unit mass",s:"11 · Formula mass",h:"आणविक व सूत्र इकाई द्रव्यमान",kind:"section",kids:[
      {id:"m11a",n:"Molecular mass",h:"आणविक द्रव्यमान",kind:"section",d:"Sum of atomic masses of all atoms in one molecule.",kids:[
        {id:"m11aa",n:"H₂O = 18 u",h:"H₂O = 18 u",kind:"point",d:"2 × 1 + 16."},
        {id:"m11ab",n:"CO₂ = 44 u",h:"CO₂ = 44 u",kind:"point",d:"12 + 2 × 16."},
        {id:"m11ac",n:"HNO₃ = 63 u, CH₄ = 16 u",h:"HNO₃, CH₄",kind:"point",d:"1 + 14 + 48; 12 + 4."}]},
      {id:"m11b",n:"Formula unit",h:"सूत्र इकाई",kind:"point",d:"Simplest whole-number ratio of ions in an ionic compound."},
      {id:"m11c",n:"Formula-unit mass",h:"सूत्र इकाई द्रव्यमान",kind:"section",d:"Sum of atomic masses in one formula unit.",kids:[
        {id:"m11ca",n:"Na₂O = 62 u",h:"Na₂O = 62 u",kind:"point",d:"2 × 23 + 16."},
        {id:"m11cb",n:"Ca(NO₃)₂ = 164 u",h:"Ca(NO₃)₂ = 164 u",kind:"point",d:"40 + 2 × (14 + 3 × 16)."},
        {id:"m11cc",n:"KCl 74.5 u, Mg(OH)₂ 58 u",h:"KCl, Mg(OH)₂",kind:"point",d:"39 + 35.5; 24 + 2 × (16 + 1)."},
        {id:"m11cd",n:"NH₄NO₃ 80 u, NaHCO₃ 84 u",h:"NH₄NO₃, NaHCO₃",kind:"point",d:"N 14, H 1, O 16, Na 23, C 12."}]}]},
    {id:"m12",n:"Exam traps and applications",s:"12 · Exam traps",h:"परीक्षा की चूक और उपयोग",kind:"section",kids:[
      {id:"m12a",n:"Lower reading is not lost mass",h:"कम पाठ का अर्थ",kind:"point",d:"A gas escaped; the law still holds."},
      {id:"m12b",n:"Ratio by number or mass?",h:"संख्या या द्रव्यमान?",kind:"point",d:"Dalton's simple ratio is of atoms, not of masses."},
      {id:"m12c",n:"AlOH₃ is wrong",h:"AlOH₃ गलत है",kind:"point",d:"Three hydroxide ions need brackets: Al(OH)₃."},
      {id:"m12d",n:"Atom, molecule, ion",h:"परमाणु, अणु, आयन",kind:"point",d:"O is an atom, O₂ a molecule, O²⁻ an ion."},
      {id:"m12e",n:"Na⁺ with 12 neutrons",h:"Na⁺ की गणना",kind:"point",d:"11 protons, 10 electrons: Z = 11, A = 23, configuration 2,8."},
      {id:"m12f",n:"Bonds and society",h:"बंध और समाज",kind:"point",d:"Sharing builds stability, in atoms as among people."},
      {id:"m12g",n:"Nuclear energy",h:"नाभिकीय ऊर्जा",kind:"point",d:"Splitting or joining nuclei gives power and helps medicine; Raja Ramanna served India's programme."}]}
  ],
  xlinks:[["m2a","m4d","explained by"],["m3a","m4d","explained by"],["m7d","m10b","free ions conduct"]],
  lesson:{},
  kc:{"0":["m2"],"1":["m3"],"2":["m4"],"3":["m5"],"4":["m6"],"5":["m7","m8"],"6":["m9"],"7":["m11"]},
  images:{},
  prac:{nodes:["m2"],items:[{act:"lab",n:3,label:"Practical 3 · conservation of mass"}]}
},ix9:{
  num:4,title:"Describing Motion Around Us",short:"Motion",shortHi:"गति",pages:"pp. 48–71",
  lessonClass:"motion-lesson",sectionsClass:"motion-section",lessonGlobal:"VA_MOTION_CONTENT",
  book:[
    {id:"p1",n:"Position and motion",s:"1 · Position",h:"स्थिति व गति",kind:"section",topic:"line",kids:[
      {id:"p1a",n:"Kinds of motion",h:"गति के प्रकार",kind:"point",d:"Linear (straight line), circular and oscillatory. This chapter: linear and uniform circular motion."},
      {id:"p1b",n:"Position",h:"स्थिति",kind:"section",kids:[
        {id:"p1ba",n:"Reference point (origin)",h:"निर्देश बिंदु",kind:"point",d:"A fixed point; position = distance and direction from it at an instant."},
        {id:"p1bb",n:"Sign convention",h:"चिह्न परिपाटी",kind:"point",d:"Right of origin +, left −. Choose once and do not change while solving."}]},
      {id:"p1c",n:"Rest and motion",h:"विराम व गति",kind:"point",d:"In motion if position changes with time with respect to the reference point; otherwise at rest."},
      {id:"p1d",n:"Instant and interval",h:"क्षण व समयान्तराल",kind:"point",d:"An instant is one clock reading; an interval is the time between two readings."}]},
    {id:"p2",n:"Distance and displacement",s:"2 · Distance",h:"दूरी व विस्थापन",kind:"section",topic:"line",kids:[
      {id:"p2a",n:"Distance travelled",h:"तय की गई दूरी",kind:"point",d:"Total path length. Only magnitude; SI unit metre."},
      {id:"p2b",n:"Displacement",h:"विस्थापन",kind:"point",d:"Net change in position, from first position towards the second. Needs magnitude and direction."},
      {id:"p2c",n:"Compare the two",h:"तुलना",kind:"section",kids:[
        {id:"p2ca",n:"Equal only without turning back",h:"कब समान",kind:"point",d:"In one direction, distance = magnitude of displacement; otherwise displacement is smaller, never larger."},
        {id:"p2cb",n:"Displacement can be zero",h:"शून्य विस्थापन",kind:"point",d:"Return to the start: displacement 0, distance not 0."},
        {id:"p2cc",n:"Athlete: 160 m vs 40 m",h:"उदाहरण",kind:"point",d:"Runs 100 m out and 60 m back: distance 160 m, displacement 40 m forward."}]}]},
    {id:"p3",n:"Speed and velocity",s:"3 · Velocity",h:"चाल व वेग",kind:"section",topic:"line",kids:[
      {id:"p3a",n:"Average speed",h:"औसत चाल",kind:"point",d:"Total distance ÷ time interval. No direction."},
      {id:"p3b",n:"Average velocity",h:"औसत वेग",kind:"point",d:"Displacement ÷ time interval (s/t). Has the direction of displacement."},
      {id:"p3c",n:"Uniform and non-uniform motion",h:"एकसमान व असमान गति",kind:"section",kids:[
        {id:"p3ca",n:"Uniform: equal distances",h:"एकसमान",kind:"point",d:"Equal distances in all equal time intervals; constant speed."},
        {id:"p3cb",n:"Non-uniform: unequal",h:"असमान",kind:"point",d:"Unequal distances in equal intervals; speed increasing or decreasing."}]},
      {id:"p3d",n:"Unit and rate of change",h:"मात्रक व परिवर्तन दर",kind:"point",d:"m s⁻¹ (also km h⁻¹). Velocity is the rate of change of position. 1 km h⁻¹ = 5/18 m s⁻¹."},
      {id:"p3e",n:"Velocity at an instant",h:"तात्क्षणिक वेग",kind:"point",d:"Speedometer reading is nearly its magnitude; wheel direction gives the direction."},
      {id:"p3f",n:"Worked examples",h:"हल उदाहरण",kind:"section",kids:[
        {id:"p3fa",n:"Swimmer: there and back",h:"तैराक",kind:"point",d:"50 m total in 50 s: average speed 1 m s⁻¹, average velocity 0."},
        {id:"p3fb",n:"Two postmen meet",h:"दो डाकिए",kind:"point",d:"210 yojanas, 9 + 5 per day: 15 days (Ganitakaumudi). Aryabhatiya used speed = distance ÷ time."}]}]},
    {id:"p4",n:"Average acceleration",s:"4 · Acceleration",h:"त्वरण",kind:"section",topic:"line",kids:[
      {id:"p4a",n:"Definition: a = (v − u)/t",h:"परिभाषा",kind:"point",d:"Change in velocity ÷ time interval. SI unit m s⁻²."},
      {id:"p4b",n:"Direction of acceleration",h:"त्वरण की दिशा",kind:"section",kids:[
        {id:"p4ba",n:"Speeding up: same as velocity",h:"चाल बढ़ने पर",kind:"point",d:"Acceleration points along the velocity."},
        {id:"p4bb",n:"Slowing down: opposite",h:"चाल घटने पर",kind:"point",d:"Acceleration is opposite to velocity; shown by a minus sign."},
        {id:"p4bc",n:"Turning also accelerates",h:"दिशा बदलने पर",kind:"point",d:"Change in magnitude, direction or both is acceleration."}]},
      {id:"p4c",n:"Constant acceleration",h:"एकसमान त्वरण",kind:"point",d:"Velocity changes by equal amounts in equal intervals."},
      {id:"p4d",n:"Free fall: g = 9.8 m s⁻²",h:"मुक्त पतन",kind:"point",d:"Dropped object: 0, 9.8, 19.6, 29.4 m s⁻¹ at successive seconds."},
      {id:"p4e",n:"Bus example",h:"बस का उदाहरण",kind:"point",d:"36 to 54 km h⁻¹ in 10 s: +0.5 m s⁻². Brakes, 15 m s⁻¹ to 0 in 5 s: −3 m s⁻²."}]},
    {id:"p5",n:"Plotting graphs",s:"5 · Graphs",h:"आलेख बनाना",kind:"section",topic:"line",kids:[
      {id:"p5a",n:"Axes and origin",h:"अक्ष व मूलबिंदु",kind:"point",d:"Time on X-axis, position or velocity on Y-axis; they meet at origin O."},
      {id:"p5b",n:"Scale, plot, join",h:"पैमाना",kind:"point",d:"Choose a convenient scale, mark each (time, value) pair, then join the points."},
      {id:"p5c",n:"A graph is not a route map",h:"मार्ग नहीं",kind:"point",d:"It shows how a quantity changes with time, not the path taken."}]},
    {id:"p6",n:"Position–time graph",s:"6 · x–t graph",h:"स्थिति–समय आलेख",kind:"section",topic:"line",kids:[
      {id:"p6a",n:"Shape tells the motion",h:"आकृति से गति",kind:"section",kids:[
        {id:"p6aa",n:"Flat line: at rest",h:"विराम",kind:"point",d:"Parallel to time axis: position does not change."},
        {id:"p6ab",n:"Sloping straight line",h:"एकसमान वेग",kind:"point",d:"Constant velocity."},
        {id:"p6ac",n:"Curve: velocity changing",h:"त्वरित गति",kind:"point",d:"Accelerated motion."}]},
      {id:"p6b",n:"Slope = velocity",h:"ढाल = वेग",kind:"point",d:"v = (s₂ − s₁)/(t₂ − t₁)."},
      {id:"p6c",n:"Steeper line: faster",h:"अधिक ढाल",kind:"point",d:"Object B with the steeper line has the higher velocity."}]},
    {id:"p7",n:"Velocity–time graph",s:"7 · v–t graph",h:"वेग–समय आलेख",kind:"section",topic:"line",kids:[
      {id:"p7a",n:"Shape tells the motion",h:"आकृति से गति",kind:"section",kids:[
        {id:"p7aa",n:"Flat line: a = 0",h:"शून्य त्वरण",kind:"point",d:"Constant velocity."},
        {id:"p7ab",n:"Rising straight line",h:"धनात्मक त्वरण",kind:"point",d:"Velocity increases at constant acceleration."},
        {id:"p7ac",n:"Falling straight line",h:"ऋणात्मक त्वरण",kind:"point",d:"Velocity decreases at constant acceleration."}]},
      {id:"p7b",n:"Slope = acceleration",h:"ढाल = त्वरण",kind:"point",d:"5 to 10 m s⁻¹ from 10 s to 20 s: a = 0.5 m s⁻²."},
      {id:"p7c",n:"Area under line = displacement",h:"क्षेत्रफल = विस्थापन",kind:"section",kids:[
        {id:"p7ca",n:"Rectangle: constant velocity",h:"आयत",kind:"point",d:"20 m s⁻¹ × 6 s = 120 m."},
        {id:"p7cb",n:"Trapezium: rectangle + triangle",h:"आयत + त्रिभुज",kind:"point",d:"From 5 to 10 m s⁻¹ in 10 s: 50 m + 25 m = 75 m."}]}]},
    {id:"p8",n:"Kinematic equations",s:"8 · Equations",h:"गति के समीकरण",kind:"section",topic:"line",kids:[
      {id:"p8a",n:"v = u + at",h:"पहला समीकरण",kind:"point",d:"From the definition of acceleration."},
      {id:"p8b",n:"s = ut + ½at²",h:"दूसरा समीकरण",kind:"point",d:"Area under the v–t graph: rectangle ut plus triangle ½at²."},
      {id:"p8c",n:"v² = u² + 2as",h:"तीसरा समीकरण",kind:"point",d:"Eliminate t using t = (v − u)/a."},
      {id:"p8d",n:"Two more forms",h:"अन्य रूप",kind:"point",d:"s = ½(u + v)t and s = vt − ½at²."},
      {id:"p8e",n:"Conditions of use",h:"प्रयोग की शर्तें",kind:"point",d:"Only for constant acceleration in a straight line; signs of u, v, a, s show direction."},
      {id:"p8f",n:"Braking distance",h:"ब्रेक दूरी",kind:"section",kids:[
        {id:"p8fa",n:"Double speed, four times distance",h:"चार गुनी दूरी",kind:"point",d:"a = −4 m s⁻²: from 15 m s⁻¹ stops in 28.1 m; from 30 m s⁻¹ in 112.5 m."},
        {id:"p8fb",n:"What else matters",h:"अन्य कारक",kind:"point",d:"Road wet or dry, brakes, driver's reaction time. Keep a safe distance; V2V warnings help."}]}]},
    {id:"p9",n:"Motion in a plane: circular",s:"9 · Circular",h:"वृत्तीय गति",kind:"section",topic:"circular",kids:[
      {id:"p9a",n:"Motion in a plane",h:"तल में गति",kind:"point",d:"Two dimensions: overtaking, a kicked ball, a satellite."},
      {id:"p9b",n:"One revolution",h:"एक चक्कर",kind:"point",d:"Distance 2πR, displacement 0. Average speed 2πR/T, average velocity 0."},
      {id:"p9c",n:"Uniform circular motion",h:"एकसमान वृत्तीय गति",kind:"section",kids:[
        {id:"p9ca",n:"Speed constant, velocity not",h:"चाल स्थिर, वेग नहीं",kind:"point",d:"Direction of velocity changes at every point, so the motion is accelerated."},
        {id:"p9cb",n:"Direction: along the tangent",h:"स्पर्श रेखा",kind:"point",d:"A released marble moves straight along the tangent."},
        {id:"p9cc",n:"An idealised model",h:"आदर्श मॉडल",kind:"point",d:"Useful for planets and turning vehicles."}]}]},
    {id:"p10",n:"Exam traps — check yourself",s:"10 · Exam traps",h:"परीक्षा में सावधानी",kind:"section",kids:[
      {id:"p10a",n:"Displacement is not distance",h:"विस्थापन ≠ दूरी",kind:"point",d:"Ball up and down again: displacement 0."},
      {id:"p10b",n:"Fast need not accelerate",h:"तेज़ ≠ त्वरण",kind:"point",d:"Constant velocity on a highway: acceleration 0."},
      {id:"p10c",n:"Flat line meaning differs",h:"सपाट रेखा",kind:"point",d:"On x–t it means rest; on v–t it means constant velocity."},
      {id:"p10d",n:"Convert km h⁻¹ first",h:"मात्रक बदलें",kind:"point",d:"54 km h⁻¹ = 15 m s⁻¹; 72 km h⁻¹ = 20 m s⁻¹."},
      {id:"p10e",n:"Negative acceleration sign",h:"ऋण चिह्न",kind:"point",d:"It gives direction opposite to the chosen positive, not a smaller value."}]}
  ],
  xlinks:[["p2a","p3a","gives speed"],["p2b","p3b","gives velocity"],["p3b","p4a","rate of change"],["p6b","p3b","slope"],["p7b","p4a","slope"],["p7cb","p8b","derivation"],["p4a","p8a","rearranged"],["p9cb","p4bc","direction change"],["p2cb","p10a","trap"],["p8c","p8fa","used in"]],
  lesson:{"0":["p1"],"1":["p2"],"2":["p3"],"3":["p4"],"4":["p5"],"5":["p6","p7"],"6":["p8"],"7":["p9"]},
  kc:{"0":["p2","p3","p4"],"1":["p6","p7"],"2":["p8"],"3":["p9"]},
  images:{},
  prac:{nodes:["p5"],items:[{act:"lab",n:13,label:"Practical 13 · motion graphs"}]}
},ix10:{
  num:6,title:"How Forces Affect Motion",short:"Forces",shortHi:"बल",pages:"pp. 94–115",
  lessonClass:"force-lesson",sectionsClass:"force-section",lessonGlobal:"VA_FORCE_CONTENT",
  book:[
    {id:"q1",n:"The concept of force",s:"1 · Force",h:"बल की अवधारणा",kind:"section",topic:"forces",kids:[
      {id:"q1a",n:"What a force can do",h:"बल के प्रभाव",kind:"point",d:"Start or stop an object, change its speed or direction, or change its shape."},
      {id:"q1b",n:"Magnitude and direction",h:"परिमाण व दिशा",kind:"point",d:"Both matter; change either and the effect changes. SI unit newton (N)."},
      {id:"q1c",n:"Measuring force",h:"बल का मापन",kind:"point",d:"Spring balance. A 100 g mass presses the palm with about 1 N."},
      {id:"q1d",n:"Kinds you know",h:"बलों के उदाहरण",kind:"point",d:"Friction, magnetic, electrostatic, gravitational (weight), buoyant, normal force."}]},
    {id:"q2",n:"Balanced and unbalanced forces",s:"2 · Net force",h:"संतुलित व असंतुलित बल",kind:"section",topic:"forces",kids:[
      {id:"q2a",n:"Balanced forces",h:"संतुलित बल",kind:"point",d:"Equal and opposite on one object: net force 0, no change in motion (tug of war tie)."},
      {id:"q2b",n:"Unbalanced forces",h:"असंतुलित बल",kind:"point",d:"Non-zero net force changes the motion."},
      {id:"q2c",n:"Finding the net force",h:"परिणामी बल",kind:"section",kids:[
        {id:"q2ca",n:"Same direction: add",h:"समान दिशा",kind:"point",d:"10 N + 6 N = 16 N."},
        {id:"q2cb",n:"Opposite: subtract",h:"विपरीत दिशा",kind:"point",d:"10 N − 6 N = 4 N towards the larger force."}]},
      {id:"q2d",n:"Only net force decides motion",h:"परिणामी बल ही निर्णायक",kind:"point",d:"Several forces may act; only their sum matters."}]},
    {id:"q3",n:"Force of friction",s:"3 · Friction",h:"घर्षण बल",kind:"section",topic:"forces",kids:[
      {id:"q3a",n:"Opposes motion",h:"गति का विरोध",kind:"point",d:"Acts between surfaces, opposite to the direction of motion."},
      {id:"q3b",n:"Starting to move",h:"गति आरम्भ",kind:"point",d:"A box moves only when the push exceeds friction."},
      {id:"q3c",n:"Depends on surfaces",h:"सतह पर निर्भर",kind:"point",d:"Rubber-band coins travel farther on smoother surfaces; a spring balance reads less."},
      {id:"q3d",n:"Forces on a box",h:"डिब्बे पर बल",kind:"point",d:"Push and friction (horizontal); weight and normal force (vertical, balanced). Air friction is usually small."},
      {id:"q3e",n:"Helpful friction",h:"उपयोगी घर्षण",kind:"section",kids:[
        {id:"q3ea",n:"Walking",h:"चलना",kind:"point",d:"Push the ground back; friction pushes you forward."},
        {id:"q3eb",n:"Soles and tyre treads",h:"खाँचे",kind:"point",d:"Grooves increase grip; wet floors and ice are slippery."}]},
      {id:"q3f",n:"Galileo's thought experiment",h:"गैलीलियो",kind:"point",d:"Remove all friction and a moving body keeps moving. No force is needed to keep it going."}]},
    {id:"q4",n:"Newton's first law",s:"4 · First law",h:"गति का प्रथम नियम",kind:"section",topic:"forces",kids:[
      {id:"q4a",n:"Statement",h:"कथन",kind:"point",d:"Rest stays rest and motion stays at constant velocity unless a net force acts."},
      {id:"q4b",n:"Inertia",h:"जड़त्व",kind:"point",d:"Tendency to resist a change in state of rest or uniform motion."},
      {id:"q4c",n:"Net force zero",h:"शून्य परिणामी बल",kind:"section",kids:[
        {id:"q4ca",n:"At rest: flat x–t graph",h:"विराम",kind:"point",d:"Position constant, velocity 0."},
        {id:"q4cb",n:"Moving: straight x–t line",h:"एकसमान गति",kind:"point",d:"Velocity–time graph is a flat line; acceleration 0."}]},
      {id:"q4d",n:"Box pushed against equal friction",h:"उदाहरण",kind:"point",d:"Forces balance, so it keeps moving at constant velocity."}]},
    {id:"q5",n:"Newton's second law",s:"5 · Second law",h:"गति का द्वितीय नियम",kind:"section",topic:"trolley",kids:[
      {id:"q5a",n:"Statement",h:"कथन",kind:"point",d:"Acceleration is along the net force, proportional to it and inversely proportional to mass."},
      {id:"q5b",n:"F = ma",h:"सूत्र",kind:"section",kids:[
        {id:"q5ba",n:"One newton",h:"एक न्यूटन",kind:"point",d:"Force giving 1 kg an acceleration of 1 m s⁻². 1 N = 1 kg m s⁻²."},
        {id:"q5bb",n:"More force, more acceleration",h:"बल और त्वरण",kind:"point",d:"Cart and pulley: a ∝ F for fixed mass."},
        {id:"q5bc",n:"More mass, less acceleration",h:"द्रव्यमान और त्वरण",kind:"point",d:"a ∝ 1/m for the same force."}]},
      {id:"q5c",n:"Weight: F = mg",h:"भार",kind:"point",d:"g = 9.8 m s⁻² (about 10); it does not depend on the object's mass."},
      {id:"q5d",n:"Momentum form",h:"संवेग",kind:"section",kids:[
        {id:"q5da",n:"Momentum = mass × velocity",h:"संवेग",kind:"point",d:"Same direction as velocity."},
        {id:"q5db",n:"Force = rate of change",h:"परिवर्तन की दर",kind:"point",d:"Net force is proportional to the rate of change of momentum. Enrichment."}]},
      {id:"q5e",n:"Why measured values differ",h:"प्रायोगिक अंतर",kind:"point",d:"Wheel friction and measurement error reduce the acceleration."}]},
    {id:"q6",n:"Second law in daily life",s:"6 · Applications",h:"द्वितीय नियम के उपयोग",kind:"section",topic:"trolley",kids:[
      {id:"q6a",n:"More time, less force",h:"अधिक समय, कम बल",kind:"section",kids:[
        {id:"q6aa",n:"Catching a cricket ball",h:"कैच",kind:"point",d:"Pull the hands back with the ball."},
        {id:"q6ab",n:"Airbag and seat belt",h:"एयरबैग",kind:"point",d:"Stretch the stopping time, reducing injury."},
        {id:"q6ac",n:"Packing and landing mats",h:"पैकिंग",kind:"point",d:"Bubble wrap, hay, sand bed protect the same way."}]},
      {id:"q6b",n:"Less time, more force",h:"कम समय, अधिक बल",kind:"point",d:"A coconut stops suddenly on hard ground and cracks."},
      {id:"q6c",n:"Worked problems",h:"हल प्रश्न",kind:"section",kids:[
        {id:"q6ca",n:"Barbell of 30 kg",h:"भारोत्तोलक",kind:"point",d:"30 × 9.8 = 294 N upward to hold it."},
        {id:"q6cb",n:"25 kg block, friction 50 N",h:"गुटका",kind:"point",d:"50 N push: stays. 55 N: net 5 N, a = 0.2 m s⁻², 0.4 m in 2 s."},
        {id:"q6cc",n:"1500 kg car from v–t graph",h:"कार",kind:"point",d:"a = 2, 0, −2 m s⁻² gives F = 3000 N, 0, −3000 N."}]}]},
    {id:"q7",n:"Newton's third law",s:"7 · Third law",h:"गति का तृतीय नियम",kind:"section",topic:"forces",kids:[
      {id:"q7a",n:"Statement",h:"कथन",kind:"point",d:"If one object exerts a force on a second, the second exerts an equal and opposite force on the first, at the same time."},
      {id:"q7b",n:"Features of the pair",h:"क्रिया-प्रतिक्रिया युग्म",kind:"section",kids:[
        {id:"q7ba",n:"Act on two objects",h:"दो वस्तुओं पर",kind:"point",d:"So they never cancel each other."},
        {id:"q7bb",n:"Equal force, unequal acceleration",h:"असमान त्वरण",kind:"point",d:"Masses differ, so accelerations differ."},
        {id:"q7bc",n:"Contact and non-contact",h:"सम्पर्क व असम्पर्क",kind:"point",d:"Holds for magnets, charges and gravity too."}]},
      {id:"q7c",n:"Proof with two spring balances",h:"सत्यापन",kind:"point",d:"Both show the same reading for any pull."},
      {id:"q7d",n:"Examples",h:"उदाहरण",kind:"section",kids:[
        {id:"q7da",n:"Rowing and climbing",h:"नाव व पेड़",kind:"point",d:"Paddle pushes water back, water pushes boat forward; feet push the trunk down."},
        {id:"q7db",n:"Balloon and rocket",h:"गुब्बारा व रॉकेट",kind:"point",d:"Gas goes one way, body the other. Chandrayaan-3 Vikram braked by firing along its motion."},
        {id:"q7dc",n:"Earth and fruit",h:"पृथ्वी व फल",kind:"point",d:"Same force; Earth's huge mass makes its acceleration unnoticeable."},
        {id:"q7dd",n:"Gun recoil",h:"बंदूक का धक्का",kind:"point",d:"2 N on each: 0.1 kg bullet gets 20 m s⁻², 5 kg gun 0.4 m s⁻²."}]}]},
    {id:"q8",n:"Forces on a system of objects",s:"8 · Systems",h:"वस्तुओं का निकाय",kind:"section",topic:"trolley",kids:[
      {id:"q8a",n:"Internal and external forces",h:"आंतरिक व बाह्य बल",kind:"point",d:"Forces inside the system cancel; only external forces change its motion."},
      {id:"q8b",n:"Tension in a string",h:"तनाव",kind:"point",d:"Pulls Box 1 back and Box 2 forward with equal magnitude."},
      {id:"q8c",n:"a = F / (m₁ + m₂)",h:"निकाय का त्वरण",kind:"point",d:"Treat connected boxes as one object on a frictionless surface."}]},
    {id:"q9",n:"Exam traps — check yourself",s:"9 · Exam traps",h:"परीक्षा में सावधानी",kind:"section",kids:[
      {id:"q9a",n:"Motion does not need force",h:"गति हेतु बल नहीं",kind:"point",d:"Force is needed to change velocity, not to keep it."},
      {id:"q9b",n:"Third-law pair ≠ balanced pair",h:"संतुलित नहीं",kind:"point",d:"Balanced: same object. Action–reaction: different objects."},
      {id:"q9c",n:"Constant velocity on a rough floor",h:"घर्षण",kind:"point",d:"Friction equals the applied force; net force 0."},
      {id:"q9d",n:"Colliding carts feel equal force",h:"बराबर बल",kind:"point",d:"Loaded and empty carts push each other equally."},
      {id:"q9e",n:"Mass is not weight",h:"द्रव्यमान ≠ भार",kind:"point",d:"Mass in kg; weight mg in newton."}]}
  ],
  xlinks:[["q2b","q5a","quantified by"],["q3f","q4a","led to"],["q4d","q9c","same idea"],["q2a","q9b","compare"],["q7ba","q9b","common mistake"],["q5a","q6a","applied"],["q3ea","q7a","interaction"],["q7db","q5a","uses F = ma"],["q8a","q7a","why they cancel"],["q5c","q9e","compare"]],
  lesson:{"0":["q1"],"1":["q1c"],"2":["q2"],"3":["q3"],"4":["q4"],"5":["q5"],"6":["q6"],"7":["q7"],"8":["q8"],"9":["q9"]},
  kc:{"0":["q1","q2"],"1":["q3"],"2":["q4"],"3":["q5","q6"],"4":["q7"]},
  images:{},
  prac:{nodes:["q5"],items:[{act:"lab",n:12,label:"Practical 12 · verify F = ma"}]}
},ix11:{
  num:7,title:"Work, Energy, and Simple Machines",short:"Work · Energy",shortHi:"कार्य व ऊर्जा",pages:"pp. 116–139",
  book:[
    {id:"r1",n:"Work done by a constant force",s:"1 · Work",h:"अचर बल द्वारा कार्य",kind:"section",topic:"energy",kids:[
      {id:"r1a",n:"W = F × s",h:"कार्य का सूत्र",kind:"point",d:"Force × displacement in the direction of the force. More force or more distance means more work."},
      {id:"r1b",n:"Unit: joule",h:"जूल",kind:"point",d:"1 J = 1 N × 1 m = 1 kg m² s⁻². Work has sign but no direction."},
      {id:"r1c",n:"Force–displacement graph",h:"बल–विस्थापन आलेख",kind:"point",d:"Work = area under the graph, even when force varies. 10 N × 1 m = 10 J."},
      {id:"r1d",n:"When is work zero?",h:"शून्य कार्य",kind:"section",kids:[
        {id:"r1da",n:"No force or no displacement",h:"विस्थापन शून्य",kind:"point",d:"Pushing a rigid wall: you tire, but do no work on it."},
        {id:"r1db",n:"Force perpendicular to motion",h:"लम्बवत बल",kind:"point",d:"Carrying a box while walking level."}]},
      {id:"r1e",n:"Positive and negative work",h:"धनात्मक व ऋणात्मक",kind:"section",kids:[
        {id:"r1ea",n:"Positive: same direction",h:"धनात्मक",kind:"point",d:"Pushing a wheelchair; lifting a dumbbell."},
        {id:"r1eb",n:"Negative: opposite direction",h:"ऋणात्मक",kind:"point",d:"Goalkeeper stopping a ball; lowering a dumbbell; friction."},
        {id:"r1ec",n:"Goalkeeper: −30 J",h:"उदाहरण",kind:"point",d:"200 N × (−0.15 m)."}]}]},
    {id:"r2",n:"Work–energy theorem",s:"2 · Theorem",h:"कार्य–ऊर्जा प्रमेय",kind:"section",topic:"energy",kids:[
      {id:"r2a",n:"Energy",h:"ऊर्जा",kind:"point",d:"Capacity to do work; unit joule."},
      {id:"r2b",n:"Statement",h:"कथन",kind:"point",d:"Work done on an object = change in its energy. Holds for systems and varying forces."},
      {id:"r2c",n:"Sign of work and energy",h:"चिह्न",kind:"section",kids:[
        {id:"r2ca",n:"Positive work: gains energy",h:"ऊर्जा बढ़ती है",kind:"point",d:"Thrown ball, raised flowerpot."},
        {id:"r2cb",n:"Negative work: loses energy",h:"ऊर्जा घटती है",kind:"point",d:"Striker slows while the coin speeds up (carrom)."}]},
      {id:"r2d",n:"Forms of energy",h:"ऊर्जा के रूप",kind:"section",kids:[
        {id:"r2da",n:"Mechanical, thermal, light",h:"यांत्रिक, ऊष्मीय, प्रकाश",kind:"point",d:"Motion or position; warmth; seeing."},
        {id:"r2db",n:"Electrical, sound",h:"विद्युत, ध्वनि",kind:"point",d:"Charges; vibrations."},
        {id:"r2dc",n:"Chemical, nuclear",h:"रासायनिक, नाभिकीय",kind:"point",d:"Food and fuel; atomic nuclei."},
        {id:"r2dd",n:"Conversions",h:"रूपान्तरण",kind:"point",d:"Bulb: electrical to light; bell: mechanical to sound; muscles: chemical to mechanical."}]}]},
    {id:"r3",n:"Kinetic energy",s:"3 · Kinetic",h:"गतिज ऊर्जा",kind:"section",topic:"energy",kids:[
      {id:"r3a",n:"Energy of motion",h:"गति की ऊर्जा",kind:"point",d:"Every moving object has it; an object at rest has none."},
      {id:"r3b",n:"K = ½mv²",h:"सूत्र",kind:"section",kids:[
        {id:"r3ba",n:"Derivation",h:"व्युत्पत्ति",kind:"point",d:"W = ma × s with v² = u² + 2as gives W = ½m(v² − u²)."},
        {id:"r3bb",n:"Speed doubles, K four times",h:"चार गुनी",kind:"point",d:"K depends on v²."}]},
      {id:"r3c",n:"Worked examples",h:"हल उदाहरण",kind:"section",kids:[
        {id:"r3ca",n:"Cricket ball: 184.9 J",h:"गेंद",kind:"point",d:"0.2 kg at 43 m s⁻¹."},
        {id:"r3cb",n:"Jet stopped by a wire",h:"विमान",kind:"point",d:"15000 kg, 367500 N over 100 m: speed was 70 m s⁻¹."}]}]},
    {id:"r4",n:"Potential energy",s:"4 · Potential",h:"स्थितिज ऊर्जा",kind:"section",topic:"energy",kids:[
      {id:"r4a",n:"Stored by shape or position",h:"विकृति या स्थिति से",kind:"section",kids:[
        {id:"r4aa",n:"Deformation",h:"विकृति",kind:"point",d:"Stretched gulel, bent bow, compressed spring."},
        {id:"r4ab",n:"Position in a system",h:"निकाय में स्थिति",kind:"point",d:"Separated magnets or charges; Earth and ball."}]},
      {id:"r4b",n:"U = mgh",h:"गुरुत्वीय स्थितिज ऊर्जा",kind:"section",kids:[
        {id:"r4ba",n:"From work done in lifting",h:"व्युत्पत्ति",kind:"point",d:"W = mg × h. Ground is taken as zero."},
        {id:"r4bb",n:"Higher means more",h:"ऊँचाई",kind:"point",d:"A ball dropped higher makes a deeper pit in sand."},
        {id:"r4bc",n:"Path does not matter",h:"पथ पर निर्भर नहीं",kind:"point",d:"Lift or stairs to the same height: same gain."},
        {id:"r4bd",n:"Valid near Earth only",h:"सीमा",kind:"point",d:"g decreases far from the surface."},
        {id:"r4be",n:"Ball at 10 m: 20 J",h:"उदाहरण",kind:"point",d:"0.2 kg × 10 × 10."}]}]},
    {id:"r5",n:"Conservation of mechanical energy",s:"5 · Conservation",h:"यांत्रिक ऊर्जा संरक्षण",kind:"section",topic:"energy",kids:[
      {id:"r5a",n:"Mechanical energy = K + U",h:"कुल यांत्रिक ऊर्जा",kind:"point",d:"Sum of kinetic and potential energy."},
      {id:"r5b",n:"Free fall",h:"मुक्त पतन",kind:"section",kids:[
        {id:"r5ba",n:"At the top: all potential",h:"शीर्ष पर",kind:"point",d:"U = mgh, K = 0."},
        {id:"r5bb",n:"Midway: shared",h:"बीच में",kind:"point",d:"U falls by ½mg²t², K rises by the same."},
        {id:"r5bc",n:"At the bottom: all kinetic",h:"तल पर",kind:"point",d:"K = mgh."}]},
      {id:"r5c",n:"Pendulum",h:"लोलक",kind:"point",d:"Height to speed to height again; friction and air finally stop it."},
      {id:"r5d",n:"Applications",h:"उपयोग",kind:"section",kids:[
        {id:"r5da",n:"Slide: v = √(2gh)",h:"फिसलपट्टी",kind:"point",d:"Independent of mass and shape (no friction)."},
        {id:"r5db",n:"Escape ramp: 20 m",h:"बचाव ढाल",kind:"point",d:"10000 kg truck at 20 m s⁻¹, sand force 50000 N, 30° ramp."},
        {id:"r5dc",n:"Watermill and dams",h:"घराट व बाँध",kind:"point",d:"Potential to kinetic to useful work."}]}]},
    {id:"r6",n:"Power",s:"6 · Power",h:"शक्ति",kind:"section",topic:"energy",kids:[
      {id:"r6a",n:"Rate of doing work",h:"कार्य की दर",kind:"point",d:"P = W/t. Same work in less time needs more power."},
      {id:"r6b",n:"Unit: watt",h:"वाट",kind:"point",d:"1 W = 1 J s⁻¹; 1 horsepower = 746 W."},
      {id:"r6c",n:"Worked examples",h:"हल उदाहरण",kind:"section",kids:[
        {id:"r6ca",n:"Weightlifter: 300 W",h:"भारोत्तोलक",kind:"point",d:"75 kg raised 2 m in 5 s = 1500 J ÷ 5 s."},
        {id:"r6cb",n:"Car engine: 20000 W",h:"कार",kind:"point",d:"1000 kg to 20 m s⁻¹ in 10 s = 200000 J ÷ 10 s."}]}]},
    {id:"r7",n:"Simple machines",s:"7 · Machines",h:"सरल मशीनें",kind:"section",topic:"machines",kids:[
      {id:"r7a",n:"What a machine does",h:"मशीन का कार्य",kind:"point",d:"Changes the size or direction of force; never reduces total work."},
      {id:"r7b",n:"Effort, load, advantage",h:"आयास, भार, यांत्रिक लाभ",kind:"point",d:"Mechanical advantage = load ÷ effort."},
      {id:"r7c",n:"Pulley",h:"घिरनी",kind:"section",kids:[
        {id:"r7ca",n:"Fixed pulley: MA = 1",h:"स्थिर घिरनी",kind:"point",d:"Changes direction only; pulling down is easier."},
        {id:"r7cb",n:"Movable and block systems",h:"चल घिरनी",kind:"point",d:"MA more than 1; lifts and cranes."}]},
      {id:"r7d",n:"Inclined plane",h:"आनत तल",kind:"section",kids:[
        {id:"r7da",n:"MA = L / h",h:"यांत्रिक लाभ",kind:"point",d:"F′ × L = mgh, ignoring friction."},
        {id:"r7db",n:"Gentler slope, less effort",h:"कम ढाल",kind:"point",d:"But over a longer distance: winding hill roads, ladders."},
        {id:"r7dc",n:"Ramp: MA = 1.67",h:"उदाहरण",kind:"point",d:"h 30 cm, base 40 cm, so L = 50 cm."}]},
      {id:"r7e",n:"Lever",h:"उत्तोलक",kind:"section",kids:[
        {id:"r7ea",n:"Fulcrum, load, effort",h:"आलम्ब",kind:"point",d:"A rigid bar turning about the fulcrum; each force has its arm."},
        {id:"r7eb",n:"Principle",h:"सिद्धांत",kind:"point",d:"Effort × effort arm = load × load arm; MA = effort arm ÷ load arm."},
        {id:"r7ec",n:"Class I: fulcrum in middle",h:"प्रथम श्रेणी",kind:"point",d:"Scissors, seesaw, crowbar, pliers, balance."},
        {id:"r7ed",n:"Class II: load in middle",h:"द्वितीय श्रेणी",kind:"point",d:"Wheelbarrow, bottle opener, lemon squeezer."},
        {id:"r7ee",n:"Class III: effort in middle",h:"तृतीय श्रेणी",kind:"point",d:"Tongs, tweezers, broom, oar, hammer."},
        {id:"r7ef",n:"Seesaw: 15 kg and 30 kg",h:"उदाहरण",kind:"point",d:"15 kg at 2 m balances 30 kg at 1 m."}]},
      {id:"r7f",n:"No perpetual machine",h:"सतत मशीन असम्भव",kind:"point",d:"Friction takes energy away; machines cannot create it."}]},
    {id:"r8",n:"Exam traps — check yourself",s:"8 · Exam traps",h:"परीक्षा में सावधानी",kind:"section",kids:[
      {id:"r8a",n:"Holding still is zero work",h:"कार्य शून्य",kind:"point",d:"A weightlifter holding a barbell does no work on it."},
      {id:"r8b",n:"At the highest point",h:"उच्चतम बिंदु पर",kind:"point",d:"K = 0 and U maximum, but gravity and g are not zero."},
      {id:"r8c",n:"MA > 1 saves force, not work",h:"बल बचता है, कार्य नहीं",kind:"point",d:"Smaller effort moves a larger distance."},
      {id:"r8d",n:"Work and power differ",h:"कार्य ≠ शक्ति",kind:"point",d:"Running or walking upstairs: same work, different power."},
      {id:"r8e",n:"Use the sign of work",h:"चिह्न",kind:"point",d:"Gravity: negative going up, positive coming down."}]}
  ],
  xlinks:[["r1a","r2b","transfers energy"],["r2b","r3ba","derives"],["r2b","r4ba","derives"],["r3a","r5a","part of"],["r4b","r5a","part of"],["r6a","r8d","compare"],["r7a","r8c","common mistake"],["r1db","r8a","holding still"],["r7a","r2b","work conserved"],["r7f","r5c","friction"],["r1ec","r2cb","loses energy"]],
  lesson:{},
  kc:{"0":["r1"],"1":["r2"],"2":["r3","r4"],"3":["r5"],"4":["r6"],"5":["r7"]},
  images:{},
  prac:{nodes:["r7"],items:[{act:"lab",n:9,label:"Practical 9"},{act:"lab",n:11,label:"Practical 11 · simple machines"}]}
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
  const flat=flatten(d.book,0,null,[]);
  const xlinks=(d.xlinks||[]).filter(l=>flat.some(n=>n.id===l[0])&&flat.some(n=>n.id===l[1]));
  const mod=rt.lesson||W()[d.lessonGlobal];
  const lesson=((mod&&mod.sections)||[]).map((x,i)=>({i,title:x.title||"",hi:x.hi||"",pages:x.pages||""}));
  const imageSet=new Set();let simsN=0;
  flat.forEach(n=>{if(n.att){n.att.images.forEach(x=>imageSet.add(x));if(n.att.sim)simsN++}});
  return {kp,ch,d,root:d.book,flat,byId,xlinks,lesson,
    stats:{nodes:flat.length,images:imageSet.size,sims:simsN,lessons:lesson.length,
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
  const sub=n.h||(p.depth<=1?(n.kind==="section"?kindTag(n.kind):""):"");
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
  h+=`</g><g class="cm-chapter"><rect x="14" y="${ry-32}" width="136" height="64" rx="18"/><text x="82" y="${ry-2}" text-anchor="middle">${esc(cut(m.d.short||m.ch.title,14))}</text>${m.ch.hi?`<text class="cm-s" x="82" y="${ry+18}" text-anchor="middle">${esc(cut(m.d.shortHi||m.ch.hi,18))}</text>`:""}</g></svg>`;
  return h;
}
function actBtn(cls,label,attrs){return `<button type="button" class="cm-a ${cls||""}" ${attrs}>${label}</button>`}
function infoHtml(m){
  if(!sel){
    const simNode=m.flat.find(n=>n.att&&n.att.sim);
    const prac=(m.d.prac&&m.d.prac.items)||[];
    return `<div class="cm-over"><span class="cm-kicker">CHAPTER MIND MAP · अध्याय मानचित्र</span>
<b>${esc(m.ch.title)}${m.ch.hi?" · "+esc(m.ch.hi):""}</b>
<p>Printed Chapter ${m.d.num} · “${esc(m.d.title)}” · ${esc(m.d.pages)} — the ideas to learn and revise. Click a topic to open it.</p>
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
${n.d?`<p class="cm-detail">${esc(n.d)}</p>`:""}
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
function foldAll(){folded=new Set(model.flat.filter(n=>n.kids&&n.kids.length).map(n=>n.id))}
function render(ch){
  if(!ch||!has(ch.kp))return "";
  model=build(ch.kp,ch,null);
  if(!model)return "";
  sel=null;zoom=1;folded=new Set();recall=false;shown=new Set();
  const m=model;
  foldAll();
  m.kcTexts=(ch.kc||[]).slice();
  return `<section class="cmap-int" data-cm-chapter="${esc(m.kp)}" aria-label="Chapter mind map">
<header class="cm-head"><div><b>Chapter mind map · अध्याय मानचित्र</b><small>NCERT printed Chapter ${m.d.num} “${esc(m.d.title)}” · ${esc(m.d.pages)} · key ideas for learning and revision</small></div>
<div class="cm-stats"><span>${m.root.length} branches</span><span>${m.stats.nodes} topics</span></div>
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
