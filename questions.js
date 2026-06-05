// AP Chemistry Diagnostic Test - Questions, Answer Key & Topic Mapping

const QUESTIONS = [
  {
    id: 1,
    text: "Which of the following is the correctly balanced equation for the reaction of aluminum hydroxide with sulfuric acid?",
    options: [
      "Al(OH)<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → AlSO<sub>4</sub> + 3H<sub>2</sub>O",
      "2Al(OH)<sub>3</sub> + 3H<sub>2</sub>SO<sub>4</sub> → Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 6H<sub>2</sub>O",
      "Al(OH)<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Al(SO<sub>4</sub>) + 3H<sub>2</sub>O",
      "2Al(OH)<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → Al<sub>2</sub>SO<sub>4</sub> + 6H<sub>2</sub>O"
    ],
    answer: 1,
    topic: 5
  },
  {
    id: 2,
    text: "What is the standard entropy change (ΔS°) for the transformation H<sub>2</sub>O(<i>l</i>) ⇌ H<sub>2</sub>O(<i>g</i>) at 100°C? The heat of vaporization of water is 43,900 J mol<sup>−1</sup>.",
    options: [
      "43,900 J mol<sup>−1</sup> K<sup>−1</sup>",
      "439 J mol<sup>−1</sup> K<sup>−1</sup>",
      "373 J mol<sup>−1</sup> K<sup>−1</sup>",
      "118 J mol<sup>−1</sup> K<sup>−1</sup>"
    ],
    answer: 3,
    topic: 11
  },
  {
    id: 3,
    text: "Which of the following is a correct representation of the ground state valence <i>p</i> electrons in an atom of sulfur?",
    options: [
      "(A) ↑↓ | ↑ | ↑ — (two paired, one up, one up, one empty)",
      "(B) ↑↓ | ↑↓ | — (two paired, two paired, one empty)",
      "(C) ↑↑ | ↑ | ↑ — (two up same orbital, one up, one up)",
      "(D) ↓↓ | ↓ | ↓ — (all spin down)"
    ],
    answer: 0,
    topic: 1
  },
  {
    id: 4,
    text: "A liquid element that is a dark-colored, nonconducting substance at room temperature is",
    options: ["Mercury", "Bromine", "Iodine", "Bismuth"],
    answer: 1,
    topic: 2
  },
  {
    id: 5,
    text: "A large positive value for the standard Gibbs free-energy change (ΔG°) for a reaction means",
    options: [
      "The reaction is thermodynamically favored with virtual complete conversion of reactants to products",
      "An extremely fast chemical reaction",
      "A reaction with a very large increase in entropy",
      "None of the above"
    ],
    answer: 3,
    topic: 11
  },
  {
    id: 6,
    text: "A metal is reacted with HCl to produce hydrogen gas. If 0.0623 gram of metal produces 28.3 mL of hydrogen at STP, the mass of the metal that reacts with one mole of hydrochloric acid is",
    options: ["493 g", "98.6 g", "49.3 g", "24.7 g"],
    answer: 3,
    topic: 6
  },
  {
    id: 7,
    text: "An element in its ground state",
    options: [
      "Has its electrons in the highest possible energy levels",
      "Must be a solid",
      "Has its electrons in the lowest possible energy levels",
      "Has no electrons in excited states"
    ],
    answer: 2,
    topic: 2
  },
  {
    id: 8,
    text: "Which of the following pairs would be the best choice for preparing a buffer solution?",
    options: [
      "NaCl and HCl",
      "HC<sub>2</sub>H<sub>3</sub>O<sub>2</sub> and KC<sub>2</sub>H<sub>3</sub>O<sub>2</sub>",
      "NaBr and KBr",
      "HIO<sub>3</sub> and KClO<sub>3</sub>"
    ],
    answer: 1,
    topic: 13
  },
  {
    id: 9,
    text: "Which of the following is universally true for a thermodynamically favored reaction?",
    options: [
      "ΔG° < 0",
      "ΔH° < 0",
      "ΔS° > 0",
      "ΔH° < 0 and ΔS° > 0"
    ],
    answer: 0,
    topic: 11
  },
  {
    id: 10,
    text: "Which of the following molecules has more than one possible Lewis structure (resonance structures)?",
    options: ["CO<sub>2</sub>", "SO<sub>3</sub>", "CCl<sub>4</sub>", "H<sub>2</sub>O"],
    answer: 1,
    topic: 4
  },
  {
    id: 11,
    text: "Which of the following elements is expected to be radioactive?",
    options: ["Bismuth (Z=83)", "Lead (Z=82)", "Americium (Z=95)", "Tin (Z=50)"],
    answer: 2,
    topic: 2
  },
  {
    id: 12,
    text: "What are the units for reaction rate?",
    options: [
      "L<sup>2</sup> mol<sup>−2</sup> s<sup>−1</sup>",
      "mol L<sup>−1</sup> s<sup>−1</sup>",
      "L mol<sup>−1</sup> s<sup>−1</sup>",
      "It depends on the particular reaction"
    ],
    answer: 1,
    topic: 10
  },
  {
    id: 13,
    text: "Which of the following is NOT a good measure of relative intermolecular attractive forces?",
    options: ["Heat of fusion", "Boiling point", "Vapor pressure", "Heat of vaporization"],
    answer: 0,
    topic: 7
  },
  {
    id: 14,
    text: "Which of the following is expected to be the least soluble in water?",
    options: ["NaBr", "NiSO<sub>3</sub>", "CrCl<sub>3</sub>", "Mn(NO<sub>3</sub>)<sub>2</sub>"],
    answer: 1,
    topic: 3
  },
  {
    id: 15,
    text: "The net ionic equation expected when solutions of NH<sub>4</sub>Br and AgNO<sub>3</sub> are mixed together is",
    options: [
      "Ag<sup>+</sup>(aq) + Br<sup>−</sup>(aq) → AgBr(s)",
      "NH<sub>4</sub><sup>+</sup>(aq) + Ag<sup>+</sup>(aq) → Ag(NH<sub>4</sub>)<sub>2</sub><sup>3+</sup>(aq)",
      "Br<sup>−</sup>(aq) + NO<sub>3</sub><sup>−</sup>(aq) → NO<sub>3</sub>Br(aq)",
      "NH<sub>4</sub>Br(aq) + NO<sub>3</sub><sup>−</sup>(aq) → NH<sub>4</sub>NO<sub>3</sub>(aq) + Br<sup>−</sup>(aq)"
    ],
    answer: 0,
    topic: 4
  },
  {
    id: 16,
    text: "Less than 1/1000 of the mass of any atom is contributed by",
    options: [
      "The electrons",
      "The electrons and neutrons",
      "The electrons and protons",
      "The protons and neutrons"
    ],
    answer: 0,
    topic: 1
  },
  {
    id: 17,
    text: "Which of the following contains the largest number of moles of the indicated metal?",
    options: [
      "1.0 g of aluminum",
      "1.0 g of sodium",
      "1.0 g of lithium",
      "1.0 g of silver"
    ],
    answer: 2,
    topic: 5
  },
  {
    id: 18,
    text: "Which of the following diagrams represents a potential energy diagram of an endothermic reaction?",
    options: [
      "Diagram A — Products higher than reactants, one activation hump",
      "Diagram B — Products higher than reactants, two activation humps",
      "Diagram C — Products lower than reactants, one activation hump",
      "Diagram D — Products lower than reactants, narrow activation hump"
    ],
    answer: 0,
    topic: 10
  },
  {
    id: 19,
    text: "The molecule with a tetrahedral shape is",
    options: ["PCl<sub>4</sub>F", "BF<sub>3</sub>", "CO<sub>2</sub>", "CBr<sub>4</sub>"],
    answer: 3,
    topic: 4
  },
  {
    id: 20,
    text: "According to the kinetic molecular theory of gases,",
    options: [
      "The average kinetic energy of a gas particle is directly related to the Kelvin temperature",
      "Ideal gas particles do not attract or repel each other",
      "The atoms or molecules of an ideal gas have no volume",
      "(A), (B), and (C) are all part of the theory"
    ],
    answer: 3,
    topic: 6
  },
  {
    id: 21,
    text: "Of the following, the most important experimental information used to deduce the structure of the atom was",
    options: [
      "The density of each element",
      "The specific heat capacity",
      "The emission spectrum of the elements, particularly hydrogen",
      "The X rays emitted from each element"
    ],
    answer: 2,
    topic: 1
  },
  {
    id: 22,
    text: "The units for R, the ideal gas law equation constant, may be",
    options: [
      "L atm mol<sup>−1</sup> K<sup>−1</sup>",
      "J mol<sup>−1</sup> K<sup>−1</sup>",
      "cal mol<sup>−1</sup> K<sup>−1</sup>",
      "All of the above"
    ],
    answer: 3,
    topic: 7
  },
  {
    id: 23,
    text: "Which of the following is an acid anhydride (when dissolved in water produces an acidic solution)?",
    options: ["Na<sub>2</sub>O", "CaO", "SO<sub>2</sub>", "K<sub>2</sub>O"],
    answer: 2,
    topic: 13
  },
  {
    id: 24,
    text: "Which of the following is NOT part of the definition of standard state as applied to redox reactions?",
    options: [
      "All ions at 1 M concentration",
      "Gases at 1 atm pressure",
      "Temperature at 25°C",
      "None — all of these define standard state"
    ],
    answer: 3,
    topic: 12
  },
  {
    id: 25,
    text: "100 g each of ethanoic acid (CH<sub>3</sub>COOH, M = 60 g/mol) and ethyl alcohol (CH<sub>3</sub>CH<sub>2</sub>OH, M = 44 g/mol) are reacted. What is the theoretical yield of ethyl ethanoate (M = 88 g/mol)?",
    options: ["100 g", "147 g", "88 g", "136 g"],
    answer: 1,
    topic: 5
  },
  {
    id: 26,
    text: "What is the molar solubility of Fe(OH)<sub>3</sub> in pure water? K<sub>sp</sub> = 1.6 × 10<sup>−39</sup>",
    options: [
      "1.6 × 10<sup>−18</sup> M",
      "8.8 × 10<sup>−11</sup> M",
      "2.64 × 10<sup>−10</sup> M",
      "1.6 × 10<sup>−10</sup> M"
    ],
    answer: 0,
    topic: 9
  },
  {
    id: 27,
    text: "When Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> (dichromate ion) reacts to form Cr<sup>3+</sup>, what is the oxidation state of chromium in the dichromate ion and does reduction or oxidation occur?",
    options: [
      "+3, reduction",
      "+12, reduction",
      "+6, reduction",
      "+6, oxidation"
    ],
    answer: 2,
    topic: 12
  },
  {
    id: 28,
    text: "Given electronegativity values H=2.1, C=2.5, N=3.0, O=3.5, which of the following covalent single bonds is the most polar?",
    options: ["C−H", "O−H", "N−H", "O−C"],
    answer: 1,
    topic: 4
  },
  {
    id: 29,
    text: "When CuCl<sub>2</sub>(aq) + Na<sub>2</sub>CO<sub>3</sub>(aq) → what is the correct name and formula for the precipitate?",
    options: [
      "Copper(I) carbonate, Cu<sub>2</sub>CO<sub>3</sub>",
      "Copper(II) carbonate, Cu<sub>2</sub>CO<sub>3</sub>",
      "Copper(I) carbonate, CuCO<sub>3</sub>",
      "Copper(II) carbonate, CuCO<sub>3</sub>"
    ],
    answer: 3,
    topic: 3
  },
  {
    id: 30,
    text: "Which of the following molecules is expected to have the highest normal boiling point?",
    options: [
      "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>",
      "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH",
      "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>Cl",
      "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>Br"
    ],
    answer: 1,
    topic: 7
  },
  {
    id: 31,
    text: "Which is correct about the calcium atom?",
    options: [
      "It contains 20 protons and neutrons",
      "It contains 20 protons and 20 electrons",
      "It contains 20 protons, neutrons, and electrons",
      "All atoms of calcium have a mass of 40.078 u"
    ],
    answer: 1,
    topic: 1
  },
  {
    id: 32,
    text: "What is the theoretical yield of iron when 2.00 grams of carbon is reacted with 26.0 grams of Fe<sub>2</sub>O<sub>3</sub>? (2Fe<sub>2</sub>O<sub>3</sub> + 3C → 4Fe + 3CO<sub>2</sub>)",
    options: ["5.8 g", "12.4 g", "30.6 g", "74.6 g"],
    answer: 1,
    topic: 5
  },
  {
    id: 33,
    text: "Why do vinegar and vegetable oil not mix to form solutions?",
    options: [
      "The attractive forces in vinegar are much stronger than those in vegetable oil",
      "Organic compounds rarely dissolve in water",
      "Attractive forces in vinegar are mainly hydrogen bonding, while those in vegetable oil are due to instantaneous dipoles",
      "The unfavorably large endothermic process of separating the molecules makes a solution thermodynamically unfavored"
    ],
    answer: 3,
    topic: 8
  },
  {
    id: 34,
    text: "Which of the following reactions is associated with the normal definition of K<sub>b</sub>?",
    options: [
      "Zn(H<sub>2</sub>O)<sub>6</sub><sup>2+</sup>(aq) ⇌ [Zn(H<sub>2</sub>O)<sub>5</sub>OH]<sup>+</sup>(aq) + H<sup>+</sup>(aq)",
      "CN<sup>−</sup>(aq) + H<sup>+</sup>(aq) ⇌ HCN(aq)",
      "F<sup>−</sup>(aq) + H<sub>2</sub>O(l) ⇌ HF(aq) + OH<sup>−</sup>(aq)",
      "Cr<sup>3+</sup>(aq) + 6H<sub>2</sub>O(l) ⇌ Cr(H<sub>2</sub>O)<sub>6</sub><sup>3+</sup>(aq)"
    ],
    answer: 2,
    topic: 13
  },
  {
    id: 35,
    text: "Which of the following salts is expected to produce an alkaline solution when one mole is dissolved in one liter of water?",
    options: ["NaClO<sub>4</sub>", "CaCl<sub>2</sub>", "NH<sub>4</sub>Br", "Na<sub>2</sub>S"],
    answer: 3,
    topic: 13
  },
  {
    id: 36,
    text: "A 50.0 mL aliquot of Al(OH)<sub>3</sub> is titrated with 0.0500 molar H<sub>2</sub>SO<sub>4</sub>. The endpoint is reached when 35.0 mL of H<sub>2</sub>SO<sub>4</sub> has been added. What is the molarity of the Al(OH)<sub>3</sub> solution?",
    options: [
      "(0.0500)(35.0)(2) / (50.0)(3)",
      "(0.0500)(35.0)(3) / (50.0)(2)",
      "(0.0500)(50.0)(3) / (35.0)(2)",
      "(50.0)(3) / (0.0500)(35.0)(2)"
    ],
    answer: 0,
    topic: 8
  },
  {
    id: 37,
    text: "When collecting a gas over water, it is important to",
    options: [
      "Set the temperature at 0°C",
      "Be sure the gas does not burn",
      "Wait until the barometer reads 760",
      "Correct for the vapor pressure of water"
    ],
    answer: 3,
    topic: 6
  },
  {
    id: 38,
    text: "How much heat, q, is needed to raise the temperature of 35.5 g of olive oil from 25.0°C to 75.0°C? The specific heat of olive oil is 2.0 J/g°C.",
    options: ["5.33 kJ", "3.55 kJ", "0.888 kJ", "0.282 kJ"],
    answer: 1,
    topic: 11
  },
  {
    id: 39,
    text: "Sulfur dioxide reacts with oxygen to form sulfur trioxide. K<sub>p</sub> = 3.0 × 10<sup>22</sup> at a certain temperature. If the initial partial pressure of SO<sub>3</sub> is 0.789 atm with no SO<sub>2</sub> or O<sub>2</sub> present, what is the equilibrium partial pressure of O<sub>2</sub>?",
    options: [
      "0.789 atm",
      "1.73 × 10<sup>−8</sup> atm",
      "3.46 × 10<sup>−8</sup> atm",
      "0.395 atm"
    ],
    answer: 1,
    topic: 9
  },
  {
    id: 40,
    text: "Straight-chain hydrocarbons have boiling points that increase as the number of carbons increases. This is because",
    options: [
      "Longer chains have stronger covalent bonds",
      "Longer chains have more polar C−H bonds",
      "Longer chains have more London dispersion forces",
      "Longer chains form stronger hydrogen bonds"
    ],
    answer: 2,
    topic: 7
  },
  {
    id: 41,
    text: "A compound contains 51.9% C, 4.86% H, and 43.2% Br by mass. What is its empirical formula?",
    options: ["C<sub>4</sub>H<sub>4</sub>Br", "C<sub>8</sub>H<sub>9</sub>Br", "C<sub>4</sub>H<sub>4.5</sub>Br<sub>0.5</sub>", "C<sub>2</sub>H<sub>2</sub>Br"],
    answer: 1,
    topic: 5
  },
  {
    id: 42,
    text: "Which of the following would be expected to have the lowest vapor pressure at room temperature?",
    options: [
      "Water (H<sub>2</sub>O)",
      "Ethanol (C<sub>2</sub>H<sub>5</sub>OH)",
      "Glycerol (C<sub>3</sub>H<sub>8</sub>O<sub>3</sub>)",
      "Diethyl ether (C<sub>4</sub>H<sub>10</sub>O)"
    ],
    answer: 2,
    topic: 8
  },
  {
    id: 43,
    text: "In an electrochemical cell, oxidation occurs at the",
    options: ["Cathode", "Anode", "Salt bridge", "Both electrodes"],
    answer: 1,
    topic: 12
  },
  {
    id: 44,
    text: "For the reaction A + B ⇌ C + D, if the concentrations of all species are equal to 1 M, the reaction will proceed",
    options: [
      "In the forward direction if K > 1",
      "In the reverse direction if K > 1",
      "In the forward direction regardless of K",
      "At equilibrium since all concentrations are equal"
    ],
    answer: 0,
    topic: 9
  },
  {
    id: 45,
    text: "A reaction is found to be first order in reactant A and second order in reactant B. If the concentration of B is doubled while A remains constant, the rate will",
    options: [
      "Double",
      "Quadruple",
      "Increase by a factor of 8",
      "Remain unchanged"
    ],
    answer: 1,
    topic: 10
  }
];

const ANSWER_KEY = QUESTIONS.map(q => ({ id: q.id, answer: q.answer }));

const TOPIC_MAP = {
  1:  { name: "Structure of the Atom",        questions: [3, 21, 31, 16] },
  2:  { name: "Periodic Table",               questions: [4, 7, 11] },
  3:  { name: "Ionic Compounds & Reactions",  questions: [14, 29] },
  4:  { name: "Covalent Compounds",           questions: [10, 15, 19, 28] },
  5:  { name: "Stoichiometry",                questions: [1, 17, 25, 32, 41] },
  6:  { name: "Gases",                        questions: [6, 20, 37] },
  7:  { name: "Liquids and Solids",           questions: [13, 22, 30, 40] },
  8:  { name: "Solutions",                    questions: [33, 36, 42] },
  9:  { name: "Equilibrium",                  questions: [26, 39, 44] },
  10: { name: "Kinetics",                     questions: [12, 18, 45] },
  11: { name: "Thermodynamics",               questions: [2, 5, 9, 38] },
  12: { name: "Redox & Electrochemistry",     questions: [24, 27, 43] },
  13: { name: "Acids and Bases",              questions: [8, 23, 34, 35] }
};