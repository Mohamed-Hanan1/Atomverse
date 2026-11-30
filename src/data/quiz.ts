import { elements, familyLabels, ElementData } from './elements';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type QuizCategory =
  | 'Identification'
  | 'Properties'
  | 'Periodic trends'
  | 'Element families'
  | 'Everyday chemistry'
  | 'History'
  | 'Atomic structure'
  | 'Reasoning';

export interface QuizQuestion {
  prompt: string;
  options: string[];
  answer: string;
  note: string;
  category: QuizCategory;
  difficulty: Difficulty;
}

type QuestionSeed = Omit<QuizQuestion, 'difficulty'>;

const question = (
  category: QuizCategory,
  prompt: string,
  answer: string,
  wrong: string[],
  note: string,
): QuestionSeed => ({ category, prompt, answer, options: [answer, ...wrong], note });

const easyBank: QuestionSeed[] = [
  question('Identification', 'What is the chemical symbol for oxygen?', 'O', ['Ox', 'Og', 'On'], 'Oxygen has atomic number 8.'),
  question('Identification', 'Which element has the symbol Na?', 'Sodium', ['Nitrogen', 'Neon', 'Nickel'], 'Na comes from the Latin name natrium.'),
  question('Identification', 'What is the atomic number of carbon?', '6', ['8', '12', '14'], 'A carbon atom contains 6 protons.'),
  question('Identification', 'Which element has the symbol Fe?', 'Iron', ['Fluorine', 'Francium', 'Fermium'], 'Fe comes from the Latin word ferrum.'),
  question('Identification', 'Which is the correct symbol for gold?', 'Au', ['Ag', 'Gd', 'Go'], 'Au comes from the Latin aurum.'),
  question('Identification', 'Which element is number 1 on the periodic table?', 'Hydrogen', ['Helium', 'Lithium', 'Oxygen'], 'Hydrogen has one proton.'),
  question('Identification', 'Which element has the symbol He?', 'Helium', ['Hydrogen', 'Hafnium', 'Holmium'], 'Helium is element 2.'),
  question('Identification', 'Which element is represented by Cl?', 'Chlorine', ['Calcium', 'Carbon', 'Cobalt'], 'Chlorine is element 17.'),
  question('Identification', 'Which element has the symbol K?', 'Potassium', ['Krypton', 'Calcium', 'Copper'], 'K comes from kalium, another name for potassium.'),
  question('Identification', 'Which element is number 26?', 'Iron', ['Copper', 'Zinc', 'Cobalt'], 'Iron has 26 protons.'),

  question('Properties', 'Which element is a liquid metal at room temperature?', 'Mercury', ['Iron', 'Aluminium', 'Copper'], 'Mercury is liquid at typical room temperature.'),
  question('Properties', 'Which element is a gas that makes up most of Earth’s atmosphere?', 'Nitrogen', ['Oxygen', 'Argon', 'Carbon dioxide'], 'About 78% of dry air is nitrogen.'),
  question('Properties', 'Which element is the lightest?', 'Hydrogen', ['Helium', 'Lithium', 'Carbon'], 'Hydrogen has the smallest atomic number and lowest atomic mass.'),
  question('Properties', 'Which element is a reddish-brown liquid near room temperature?', 'Bromine', ['Chlorine', 'Iodine', 'Mercury'], 'Bromine is the only nonmetal that is liquid near room temperature.'),
  question('Properties', 'Which metal is commonly used in electrical wiring?', 'Copper', ['Sulfur', 'Calcium', 'Neon'], 'Copper conducts electricity very well and is ductile.'),
  question('Properties', 'Which description best fits helium at room temperature?', 'A gas', ['A liquid metal', 'A brittle solid', 'A liquid nonmetal'], 'Helium is a gas under ordinary room conditions.'),

  question('Element families', 'Which family includes helium and neon?', 'Noble gases', ['Halogens', 'Alkali metals', 'Lanthanides'], 'Noble gases occupy group 18.'),
  question('Element families', 'Which family is found in group 1 (except hydrogen)?', 'Alkali metals', ['Noble gases', 'Halogens', 'Transition metals'], 'Group 1 metals are highly reactive and have one outer electron.'),
  question('Element families', 'Fluorine and chlorine belong to which family?', 'Halogens', ['Noble gases', 'Alkaline earth metals', 'Actinides'], 'Halogens are group 17 elements.'),
  question('Element families', 'Which family includes magnesium and calcium?', 'Alkaline earth metals', ['Alkali metals', 'Halogens', 'Noble gases'], 'Magnesium and calcium are in group 2.'),
  question('Element families', 'Silicon is commonly classified as a…', 'Metalloid', ['Noble gas', 'Alkali metal', 'Halogen'], 'Metalloids have a mixture of metallic and nonmetallic properties.'),
  question('Element families', 'Which family is known for being mostly unreactive gases?', 'Noble gases', ['Alkali metals', 'Halogens', 'Actinides'], 'Their outer electron shells are generally full.'),

  question('Everyday chemistry', 'Which element is essential for bones and teeth?', 'Calcium', ['Neon', 'Argon', 'Bromine'], 'Calcium compounds provide much of the mineral structure in bones and teeth.'),
  question('Everyday chemistry', 'Which element is used in many rechargeable batteries?', 'Lithium', ['Helium', 'Sulfur', 'Argon'], 'Lithium-ion batteries move lithium ions between electrodes.'),
  question('Everyday chemistry', 'Which element is a major component of glass and computer chips?', 'Silicon', ['Gold', 'Bromine', 'Helium'], 'Silicon dioxide is used in glass; purified silicon is used in electronics.'),
  question('Everyday chemistry', 'Which gas do plants take in during photosynthesis?', 'Carbon dioxide', ['Helium', 'Hydrogen', 'Neon'], 'Plants use carbon dioxide as a carbon source; the gas contains carbon and oxygen.'),
  question('Everyday chemistry', 'Which element is used to galvanize steel and help protect it from rust?', 'Zinc', ['Neon', 'Iodine', 'Helium'], 'A zinc coating helps protect steel from corrosion.'),
  question('Everyday chemistry', 'Which element is used in pencil “lead” (graphite)?', 'Carbon', ['Lead', 'Tin', 'Silicon'], 'Pencil cores are graphite, a form of carbon, not metallic lead.'),

  question('Atomic structure', 'Which subatomic particle has a positive electric charge?', 'Proton', ['Electron', 'Neutron', 'Photon'], 'Protons carry a positive charge and reside in the nucleus.'),
  question('Atomic structure', 'Where are protons and neutrons found?', 'In the nucleus', ['In electron shells only', 'Outside the atom', 'Between atoms'], 'The nucleus is the dense central region of an atom.'),
  question('Atomic structure', 'What does an element’s atomic number tell you?', 'Its number of protons', ['Its number of neutrons', 'Its number of isotopes', 'Its number of electron shells'], 'The proton count defines the element.'),
  question('Atomic structure', 'In a neutral atom, the number of electrons is equal to the number of…', 'Protons', ['Neutrons', 'Isotopes', 'Electron shells'], 'Equal positive and negative charges make the atom neutral.'),
  question('Atomic structure', 'Which subatomic particle has a negative charge?', 'Electron', ['Proton', 'Neutron', 'Nucleus'], 'Electrons carry a negative charge.'),
  question('Atomic structure', 'Which particles are found in an ordinary atomic nucleus?', 'Protons and neutrons', ['Electrons and protons', 'Electrons and photons', 'Neutrons and electrons only'], 'Electrons occupy regions around the nucleus.'),

  question('History', 'Who published a famous periodic table in 1869?', 'Dmitri Mendeleev', ['Niels Bohr', 'Marie Curie', 'Isaac Newton'], 'Mendeleev arranged elements to reveal repeating properties and left gaps for predicted elements.'),
  question('History', 'The name helium comes from a Greek word for what?', 'The Sun', ['The Moon', 'Earth', 'Fire'], 'Helium was first identified in the Sun’s spectrum; helios means Sun.'),
  question('History', 'Which scientist is closely associated with the discovery of radium and polonium?', 'Marie Curie', ['Ada Lovelace', 'Rosalind Franklin', 'Dorothy Hodgkin'], 'Marie Curie and Pierre Curie investigated radioactivity and discovered polonium and radium.'),
  question('History', 'Which element was first isolated by Hennig Brand in the 17th century?', 'Phosphorus', ['Neon', 'Aluminium', 'Uranium'], 'Brand isolated phosphorus while investigating urine.'),
];

const mediumBank: QuestionSeed[] = [
  question('Identification', 'An element has 17 protons. Which element is it?', 'Chlorine', ['Sulfur', 'Argon', 'Potassium'], 'Atomic number 17 identifies chlorine.'),
  question('Identification', 'Which element has the electron configuration [Ne] 3s²?', 'Magnesium', ['Sodium', 'Aluminium', 'Silicon'], 'The [Ne] core plus two 3s electrons gives magnesium, atomic number 12.'),
  question('Identification', 'Which element has an average atomic mass closest to 24.3?', 'Magnesium', ['Sodium', 'Aluminium', 'Silicon'], 'Magnesium’s standard atomic mass is about 24.305.'),
  question('Identification', 'Which element is in period 3 and group 17?', 'Chlorine', ['Fluorine', 'Sulfur', 'Argon'], 'Chlorine lies in period 3 and group 17.'),
  question('Identification', 'Which element has the configuration 1s² 2s² 2p⁶ 3s¹?', 'Sodium', ['Neon', 'Magnesium', 'Aluminium'], 'This configuration contains 11 electrons, so a neutral atom is sodium.'),

  question('Properties', 'Which element has the highest electronegativity on the Pauling scale?', 'Fluorine', ['Oxygen', 'Chlorine', 'Nitrogen'], 'Fluorine attracts bonding electrons more strongly than any other element.'),
  question('Properties', 'Which element is the best electrical conductor among the pure metals?', 'Silver', ['Copper', 'Gold', 'Aluminium'], 'Silver has the highest electrical conductivity at room temperature.'),
  question('Properties', 'Which statement about silicon is most accurate?', 'It is a semiconductor', ['It is a noble gas', 'It is a liquid metal at room temperature', 'It is the most reactive alkali metal'], 'Silicon’s conductivity can be controlled, making it useful in electronics.'),
  question('Properties', 'Which element has a melting point close to 30 °C and can melt in a warm hand?', 'Gallium', ['Tungsten', 'Iron', 'Sodium'], 'Gallium melts at about 29.8 °C.'),
  question('Properties', 'Which element is a liquid nonmetal near room temperature?', 'Bromine', ['Mercury', 'Iodine', 'Chlorine'], 'Bromine is a liquid nonmetal; mercury is a liquid metal.'),
  question('Properties', 'Which element is exceptionally dense and is often cited as the densest naturally occurring element?', 'Osmium', ['Lithium', 'Sodium', 'Magnesium'], 'Osmium has a density of about 22.6 g/cm³ under standard conditions.'),
  question('Properties', 'Which metal has the highest melting point?', 'Tungsten', ['Mercury', 'Aluminium', 'Tin'], 'Tungsten melts at about 3422 °C.'),
  question('Properties', 'Which element has a normal boiling point closest to −196 °C?', 'Nitrogen', ['Oxygen', 'Argon', 'Hydrogen'], 'Nitrogen boils at about −196 °C at standard pressure.'),

  question('Periodic trends', 'Across a typical period from left to right, atomic radius generally…', 'Decreases', ['Increases', 'Stays exactly constant', 'Changes randomly with no pattern'], 'Increasing nuclear charge pulls electrons in the same main shell closer overall.'),
  question('Periodic trends', 'Down a group, atoms generally gain…', 'Additional occupied electron shells', ['Fewer protons', 'A smaller nucleus', 'No electrons'], 'Each step down a group adds another principal electron shell.'),
  question('Periodic trends', 'Which direction does first ionization energy generally increase across a period?', 'From left to right', ['From right to left', 'From bottom to top only', 'It never changes'], 'Across a period, stronger effective nuclear attraction generally makes electron removal harder.'),
  question('Periodic trends', 'Which element is larger in atomic radius: sodium or chlorine?', 'Sodium', ['Chlorine', 'They are exactly the same', 'Not enough information: they are in different periods'], 'Across period 3, atomic radius generally decreases from sodium toward chlorine.'),
  question('Periodic trends', 'Which element is more electronegative: oxygen or sulfur?', 'Oxygen', ['Sulfur', 'They have identical electronegativity', 'Neither can attract bonding electrons'], 'Electronegativity generally decreases down group 16.'),
  question('Periodic trends', 'Metallic character generally increases in which direction?', 'Down and to the left', ['Up and to the right', 'Only toward the noble gases', 'It is identical throughout the table'], 'Elements lower and farther left tend to lose electrons more readily.'),

  question('Element families', 'Why do sodium and potassium often show similar chemistry?', 'They each have one outer-shell electron', ['They have the same number of protons', 'They are in the same period', 'They are both noble gases'], 'Both are group 1 elements with one valence electron.'),
  question('Element families', 'What do halogens commonly form when they gain one electron?', 'A 1− ion', ['A 1+ ion', 'A 2+ ion', 'A neutral noble gas atom'], 'Group 17 elements often gain one electron to complete an outer shell.'),
  question('Element families', 'Which pair are both alkaline earth metals?', 'Calcium and barium', ['Sodium and potassium', 'Fluorine and chlorine', 'Iron and copper'], 'Calcium and barium both belong to group 2.'),
  question('Element families', 'Which element belongs to the actinide series?', 'Uranium', ['Neodymium', 'Hafnium', 'Bromine'], 'Uranium is an actinide in period 7.'),
  question('Element families', 'Which description best fits transition metals?', 'They often form ions with different charges', ['They are all gases', 'They have completely filled outer shells and never react', 'They all have one valence electron'], 'Many transition metals have variable oxidation states and form coloured compounds.'),

  question('Everyday chemistry', 'Which element is essential in hemoglobin for oxygen transport?', 'Iron', ['Neon', 'Gold', 'Bromine'], 'Iron in hemoglobin helps bind and transport oxygen.'),
  question('Everyday chemistry', 'Which element is widely used as the semiconductor in computer chips?', 'Silicon', ['Argon', 'Calcium', 'Bromine'], 'Highly purified silicon is the basis of most conventional integrated circuits.'),
  question('Everyday chemistry', 'Which element is used as a contrast agent compound in some X-ray imaging?', 'Barium', ['Helium', 'Neon', 'Lithium'], 'Barium sulfate is used for certain gastrointestinal X-ray studies.'),
  question('Everyday chemistry', 'Which element is commonly alloyed with iron to help make stainless steel corrosion-resistant?', 'Chromium', ['Helium', 'Sodium', 'Phosphorus'], 'Chromium helps create a protective oxide layer on stainless steel.'),
  question('Everyday chemistry', 'Which element is used in many smoke detectors?', 'Americium', ['Argon', 'Aluminium', 'Sulfur'], 'Americium-241 is used in many ionization-type smoke detectors.'),

  question('Atomic structure', 'How many electrons does a neutral aluminium atom have?', '13', ['10', '14', '27'], 'A neutral atom has one electron per proton; aluminium’s atomic number is 13.'),
  question('Atomic structure', 'How many valence electrons does a neutral chlorine atom have?', '7', ['1', '2', '8'], 'Chlorine is in group 17 and has seven outer-shell electrons.'),
  question('Atomic structure', 'What changes when a neutral atom becomes a positive ion?', 'It loses one or more electrons', ['It gains protons', 'Its atomic number decreases', 'Its nucleus disappears'], 'A positive ion has fewer electrons than protons.'),
  question('Atomic structure', 'Isotopes of the same element differ in their number of…', 'Neutrons', ['Protons', 'Element symbols', 'Atomic numbers'], 'Isotopes share a proton count but have different neutron counts.'),
  question('Atomic structure', 'Which is the electron configuration of neon?', '1s² 2s² 2p⁶', ['1s² 2s² 2p⁵', '1s² 2s² 2p⁶ 3s¹', '1s² 2s² 2p⁴'], 'Neon has 10 electrons and a full second shell.'),

  question('History', 'Which scientist established atomic number as the organising principle of the modern periodic table?', 'Henry Moseley', ['Dmitri Mendeleev', 'John Newlands', 'Antoine Lavoisier'], 'Moseley’s X-ray work showed that atomic number, not atomic mass, orders elements.'),
  question('History', 'What was Mendeleev especially notable for doing when arranging his table?', 'Leaving gaps and predicting undiscovered elements', ['Ordering elements by the alphabet', 'Discovering all the noble gases', 'Using electron orbitals'], 'Mendeleev predicted properties of elements that had not yet been discovered.'),
  question('History', 'Who discovered the noble gas argon with Lord Rayleigh?', 'William Ramsay', ['Niels Bohr', 'Henry Moseley', 'John Dalton'], 'Ramsay and Rayleigh identified argon in 1894.'),
  question('History', 'The symbol W for tungsten is connected to which historical name?', 'Wolfram', ['Wolfsbane', 'Wolframium', 'Westphalia'], 'Tungsten is also called wolfram, giving it the symbol W.'),

  question('Reasoning', 'An atom has 12 protons and 10 electrons. What is its charge?', '2+', ['2−', 'Neutral', '12+'], 'It has two more protons than electrons, so its net charge is +2.'),
  question('Reasoning', 'Which pair is most likely to have similar chemical properties?', 'Lithium and sodium', ['Lithium and neon', 'Carbon and argon', 'Fluorine and calcium'], 'Lithium and sodium are both group 1 alkali metals.'),
  question('Reasoning', 'An element forms a stable 2− ion and lies in group 16. Which is a plausible element?', 'Sulfur', ['Sodium', 'Aluminium', 'Neon'], 'Group 16 nonmetals commonly gain two electrons to form 2− ions.'),
];

const hardBank: QuestionSeed[] = [
  question('Identification', 'An element has configuration [Ar] 3d⁵ 4s¹. Which element is it?', 'Chromium', ['Manganese', 'Iron', 'Vanadium'], 'Chromium is a well-known configuration exception with a half-filled 3d subshell.'),
  question('Identification', 'Which element has the configuration [Kr] 4d¹⁰ 5s¹?', 'Silver', ['Palladium', 'Cadmium', 'Rhodium'], 'Silver has a filled 4d subshell and one 5s electron.'),
  question('Identification', 'An element is a period-4 group-11 metal used in wiring. Identify it.', 'Copper', ['Nickel', 'Zinc', 'Gallium'], 'Copper is in group 11, period 4, and is highly conductive.'),
  question('Identification', 'Which element has 74 protons and is known for an exceptionally high melting point?', 'Tungsten', ['Tantalum', 'Rhenium', 'Osmium'], 'Atomic number 74 is tungsten, a refractory metal.'),
  question('Identification', 'Which element is a halogen with atomic number 53 and a solid state near room temperature?', 'Iodine', ['Bromine', 'Astatine', 'Tellurium'], 'Iodine is element 53 and is a dark solid that can form violet vapour.'),

  question('Properties', 'Which pairing is correct for an element and its notable property?', 'Tungsten — very high melting point', ['Mercury — highest melting point', 'Lithium — densest natural element', 'Helium — liquid at room temperature'], 'Tungsten has the highest melting point among metals, about 3422 °C.'),
  question('Properties', 'Why is graphite electrically conductive while diamond is an electrical insulator?', 'Graphite has delocalized electrons that can move through its layers', ['Diamond contains no carbon atoms', 'Graphite is a metal', 'Diamond has more protons'], 'In graphite, each carbon has a delocalized electron; diamond bonds use all four valence electrons.'),
  question('Properties', 'Which element is a gas at room temperature and has the greatest electronegativity?', 'Fluorine', ['Chlorine', 'Oxygen', 'Nitrogen'], 'Fluorine is a pale-yellow gas and the most electronegative element.'),
  question('Properties', 'Which element has the lowest normal boiling point?', 'Helium', ['Hydrogen', 'Neon', 'Nitrogen'], 'Helium boils at about 4.2 K at standard pressure; it does not freeze at 1 atm.'),
  question('Properties', 'Which statement about bromine and mercury is correct?', 'Both are liquids near room temperature, but bromine is a nonmetal', ['Both are liquid metals', 'Bromine is a noble gas and mercury is a halogen', 'Mercury is a liquid nonmetal'], 'Bromine is a liquid halogen; mercury is a liquid metal.'),
  question('Properties', 'Why does silver outperform copper as a conductor in pure form, even though copper is more common in wiring?', 'Silver has slightly higher electrical conductivity, while copper is far less costly', ['Silver has no electrons', 'Copper is a nonmetal', 'Silver is a semiconductor'], 'Silver is the best elemental conductor, but copper is much more economical and practical.'),

  question('Periodic trends', 'Which is the best general explanation for the decrease in atomic radius across a period?', 'Effective nuclear charge rises while added electrons enter the same main shell', ['The number of protons falls', 'New inner shells are added each step', 'Atoms lose all their valence electrons'], 'The stronger effective attraction pulls the electron cloud closer across a period.'),
  question('Periodic trends', 'Which atom is expected to have the greatest first ionization energy?', 'Neon', ['Sodium', 'Magnesium', 'Aluminium'], 'Noble gas neon has a compact, stable valence shell; sodium readily loses its outer electron.'),
  question('Periodic trends', 'Which element is expected to have the greatest metallic character?', 'Cesium', ['Fluorine', 'Oxygen', 'Neon'], 'Metallic character generally increases down and to the left; cesium is near that region.'),
  question('Periodic trends', 'Why does fluorine attract bonding electrons more strongly than iodine?', 'Fluorine’s valence shell is closer to its nucleus with less shielding', ['Fluorine has more occupied shells', 'Iodine has fewer protons', 'Fluorine is a metal'], 'Fluorine’s compact valence shell experiences a stronger effective attraction.'),
  question('Periodic trends', 'Which comparison is consistent with the general group trend?', 'Potassium has a larger atomic radius than sodium', ['Sodium has more occupied shells than potassium', 'Potassium has fewer protons than sodium', 'The two atoms must have equal radius'], 'Potassium is below sodium in group 1 and has an additional occupied shell.'),
  question('Periodic trends', 'For main-group elements, which statement best describes electronegativity across a period?', 'It generally increases toward the halogens', ['It generally falls toward the halogens', 'It is highest for alkali metals', 'It is exactly constant'], 'Electronegativity generally increases across a period, peaking at fluorine (excluding noble-gas conventions).'),

  question('Element families', 'Why do alkali metals become more reactive down group 1?', 'Their outer electron is farther from the nucleus and more shielded', ['They gain more valence electrons', 'Their nuclei have fewer protons', 'They become noble gases'], 'The outer electron becomes easier to remove down the group.'),
  question('Element families', 'Which pair consists of lanthanides?', 'Neodymium and europium', ['Uranium and thorium', 'Hafnium and tantalum', 'Bromine and iodine'], 'Neodymium and europium are f-block lanthanides.'),
  question('Element families', 'Which statement distinguishes actinides from lanthanides most broadly?', 'Many actinides are radioactive and several are synthetic', ['All actinides are gases', 'Lanthanides have no f electrons', 'Actinides are group 18 elements'], 'Actinides are heavy radioactive elements; many beyond uranium are made synthetically.'),
  question('Element families', 'Which group-14 element is a metalloid widely used in semiconductor technology?', 'Silicon', ['Tin', 'Lead', 'Carbon'], 'Silicon is a metalloid whose conductivity can be controlled by doping.'),

  question('Everyday chemistry', 'Why is chromium added to iron in stainless steel?', 'It forms a thin protective oxide layer that slows corrosion', ['It makes iron radioactive', 'It removes all carbon from the alloy', 'It makes the alloy a noble gas'], 'Chromium-rich oxide passivates the steel surface.'),
  question('Everyday chemistry', 'Which lanthanide is a key ingredient in many powerful permanent magnets?', 'Neodymium', ['Lanthanum', 'Lutetium', 'Promethium'], 'Neodymium-iron-boron magnets are very strong permanent magnets.'),
  question('Everyday chemistry', 'Which element is used in tantalum capacitors because it forms a useful stable oxide dielectric?', 'Tantalum', ['Bromine', 'Neon', 'Sodium'], 'Tantalum capacitors use a thin tantalum oxide layer.'),
  question('Everyday chemistry', 'Which element is used in some medical imaging as a contrast agent, despite the free element being highly reactive?', 'Iodine', ['Sodium', 'Fluorine', 'Phosphorus'], 'Iodinated compounds are used as contrast agents in medical imaging.'),
  question('Everyday chemistry', 'Which element is essential in DNA’s phosphate backbone?', 'Phosphorus', ['Argon', 'Iron', 'Neon'], 'Phosphate groups form part of the structural backbone of DNA.'),

  question('Atomic structure', 'What is the ground-state electron configuration of iron (atomic number 26)?', '[Ar] 3d⁶ 4s²', ['[Ar] 3d⁸', '[Ar] 3d⁵ 4s³', '[Ne] 3s² 3p⁶'], 'Iron has 26 electrons: the argon core plus 3d⁶ 4s².'),
  question('Atomic structure', 'A neutral sulfur-32 atom has 16 protons. How many neutrons does its nucleus contain?', '16', ['32', '8', '18'], 'Mass number 32 equals protons plus neutrons; 32 − 16 = 16.'),
  question('Atomic structure', 'What is the electron configuration of a chloride ion, Cl⁻?', '1s² 2s² 2p⁶ 3s² 3p⁶', ['1s² 2s² 2p⁶ 3s² 3p⁵', '1s² 2s² 2p⁶ 3s¹', '1s² 2s² 2p⁵'], 'A chlorine atom gains one electron, giving the same 18-electron configuration as argon.'),
  question('Atomic structure', 'Why do elements in the same main-group column often have similar bonding behaviour?', 'They have similar valence-shell electron arrangements', ['They have the same number of neutrons', 'They have identical atomic masses', 'Their nuclei have equal charge'], 'Valence electrons are central to bonding and many chemical properties.'),
  question('Atomic structure', 'What happens to the identity of an atom if its number of protons changes?', 'It becomes a different element', ['Only its isotope changes', 'Only its ion charge changes', 'Nothing changes'], 'Changing proton number changes the atomic number and therefore the element.'),

  question('History', 'Which contribution is correctly matched to its scientist?', 'Henry Moseley — ordering elements by atomic number', ['John Newlands — discovery of radium', 'Dmitri Mendeleev — electron configuration notation', 'Marie Curie — discovery of argon'], 'Moseley’s measurements established atomic number as the basis for ordering.'),
  question('History', 'What did Mendeleev’s successful predictions demonstrate?', 'Periodic patterns could reveal properties of elements not yet discovered', ['Atomic number was already known precisely', 'All elements had been discovered', 'Elements should be ordered alphabetically'], 'He left gaps and predicted properties later confirmed for new elements.'),
  question('History', 'Which element name honors Poland, Marie Curie’s birthplace?', 'Polonium', ['Francium', 'Germanium', 'Americium'], 'Marie Curie named polonium after Poland.'),
  question('History', 'Which scientist isolated fluorine in 1886 after difficult and dangerous experiments?', 'Henri Moissan', ['William Ramsay', 'Henry Moseley', 'Dmitri Mendeleev'], 'Moissan isolated elemental fluorine and later received the Nobel Prize in Chemistry.'),
  question('History', 'What key ordering change made the modern periodic table more reliable than mass-based ordering?', 'Elements are ordered by atomic number', ['Elements are ordered by melting point', 'Elements are ordered by discovery date', 'Elements are ordered by density'], 'Atomic number resolves anomalies that arise when ordering only by atomic mass.'),

  question('Reasoning', 'Element X is in group 2 and period 3. Which description best fits X?', 'A metal with two valence electrons', ['A noble gas with a full outer shell', 'A halogen with seven valence electrons', 'A nonmetal in the f block'], 'Group 2, period 3 identifies magnesium.'),
  question('Reasoning', 'An element has a high melting point, conducts electricity as a solid, and forms positive ions. Which broad classification is most likely?', 'Metal', ['Noble gas', 'Halogen', 'Molecular nonmetal'], 'Electrical conductivity and cation formation are common metallic properties.'),
  question('Reasoning', 'A neutral atom has 18 electrons and 20 neutrons. Which isotope is it?', 'Argon-38', ['Calcium-38', 'Chlorine-38', 'Potassium-38'], 'Eighteen electrons in a neutral atom means 18 protons (argon); 18 + 20 gives mass number 38.'),
  question('Reasoning', 'Element A is more reactive than element B; both are group 1 metals, and A is lower in the group. What best explains this?', 'A’s valence electron is easier to remove', ['A has a full valence shell', 'A has fewer electron shells', 'B has a lower nuclear charge'], 'Greater distance and shielding make the outer electron easier to remove down group 1.'),
];

const familyQuestion = (element: ElementData): QuestionSeed =>
  question(
    'Element families',
    `Which family does ${element.name} belong to?`,
    familyLabels[element.family],
    Object.entries(familyLabels).filter(([key]) => key !== element.family).slice(0, 3).map(([, label]) => label),
    `${element.name} is classified among the ${familyLabels[element.family].toLowerCase()}.`,
  );

const generatedQuestions = (difficulty: Difficulty): QuestionSeed[] => {
  const generated: QuestionSeed[] = [];

  if (difficulty === 'Easy') {
    const familiarNumbers = [1, 2, 3, 6, 7, 8, 10, 11, 12, 17, 18, 19, 20, 26, 29, 47, 79, 80, 92];
    for (const number of familiarNumbers) {
      const element = elements[number - 1];
      const alternatives = elements.filter(candidate => candidate.n !== element.n);
      generated.push(question(
        'Identification',
        `What is the symbol for ${element.name}?`,
        element.s,
        alternatives.filter(candidate => candidate.s !== element.s).slice((number * 3) % 70, (number * 3) % 70 + 3).map(candidate => candidate.s),
        `${element.name} has atomic number ${element.n}.`,
      ));
      generated.push(question(
        'Identification',
        `Which element has atomic number ${element.n}?`,
        element.name,
        [elements[(number + 10) % 118].name, elements[(number + 24) % 118].name, elements[(number + 40) % 118].name],
        `${element.name} contains ${element.n} protons.`,
      ));
      generated.push(familyQuestion(element));
    }
  }

  if (difficulty === 'Medium') {
    const targets = elements.filter(element => element.group && element.n <= 86 && element.family !== 'lanthanide' && element.family !== 'actinide');
    for (const element of targets) {
      generated.push(question(
        'Identification',
        `Which element is in group ${element.group}, period ${element.period}?`,
        element.name,
        [elements[(element.n + 9) % 118].name, elements[(element.n + 23) % 118].name, elements[(element.n + 41) % 118].name],
        `${element.name} is in group ${element.group}, period ${element.period}.`,
      ));
      generated.push(question(
        'Atomic structure',
        `Which electron configuration is listed for ${element.name}?`,
        element.configuration,
        [elements[(element.n + 7) % 118].configuration, elements[(element.n + 19) % 118].configuration, elements[(element.n + 31) % 118].configuration],
        `${element.name} has atomic number ${element.n}; the listed configuration is ${element.configuration}.`,
      ));
    }
    const electronegative = elements.filter(element => element.electronegativity !== '—');
    for (const element of electronegative) {
      const value = Number(element.electronegativity);
      if (!Number.isFinite(value)) continue;
      if (electronegative.filter(candidate => Number(candidate.electronegativity) === value).length > 1) continue;
      const options = electronegative
        .filter(candidate => candidate.n !== element.n && Number(candidate.electronegativity) !== value)
        .sort((a, b) => Math.abs(Number(a.electronegativity) - value) - Math.abs(Number(b.electronegativity) - value))
        .slice(0, 3)
        .map(candidate => candidate.name);
      if (options.length === 3) generated.push(question(
        'Properties',
        `Which element has a Pauling electronegativity of about ${element.electronegativity}?`,
        element.name,
        options,
        `${element.name} has a listed Pauling electronegativity of ${element.electronegativity}.`,
      ));
    }
    const masses = elements
      .map(element => ({ element, value: Number(element.mass) }))
      .filter(item => Number.isFinite(item.value))
      .sort((a, b) => a.value - b.value);
    for (const { element, value } of masses) {
      const distractors = masses
        .filter(item => item.element.n !== element.n)
        .sort((a, b) => Math.abs(a.value - value) - Math.abs(b.value - value))
        .slice(0, 3)
        .map(item => item.element.name);
      if (distractors.length === 3) generated.push(question(
        'Identification',
        `Which element has a standard atomic mass closest to ${element.mass} u?`,
        element.name,
        distractors,
        `${element.name} has an atomic mass of ${element.mass} u.`,
      ));
    }
  }

  if (difficulty === 'Hard') {
    const candidates = elements.filter(element => element.n >= 21 && element.n <= 86 && element.group !== null);
    for (const element of candidates) {
      generated.push(question(
        'Reasoning',
        `Identify the element: it is in period ${element.period}, group ${element.group}, and belongs to the ${familyLabels[element.family].toLowerCase()}.`,
        element.name,
        [elements[(element.n + 11) % 118].name, elements[(element.n + 27) % 118].name, elements[(element.n + 43) % 118].name],
        `${element.name} matches all three clues: period ${element.period}, group ${element.group}, ${familyLabels[element.family].toLowerCase()}.`,
      ));
      generated.push(question(
        'Identification',
        `Which element has atomic number ${element.n} and the symbol ${element.s}?`,
        element.name,
        [elements[(element.n + 6) % 118].name, elements[(element.n + 18) % 118].name, elements[(element.n + 34) % 118].name],
        `${element.s} is the symbol for ${element.name}, element ${element.n}.`,
      ));
    }
    const configured = elements.filter(element => element.n > 10 && element.n < 87);
    for (const element of configured) {
      generated.push(question(
        'Atomic structure',
        `A neutral atom has the electron configuration ${element.configuration}. Which element is it?`,
        element.name,
        [elements[(element.n + 8) % 118].name, elements[(element.n + 20) % 118].name, elements[(element.n + 36) % 118].name],
        `${element.configuration} is the listed configuration for ${element.name}.`,
      ));
    }
  }

  return generated;
};

function shuffle<T>(values: T[], random: () => number): T[] {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function generateQuizQuestions(
  difficulty: Difficulty,
  count = 10,
  random: () => number = Math.random,
): QuizQuestion[] {
  const curated = difficulty === 'Easy' ? easyBank : difficulty === 'Medium' ? mediumBank : hardBank;
  const pool = [...curated, ...generatedQuestions(difficulty)]
    .map(seed => ({ ...seed, difficulty }))
    .filter(seed => new Set(seed.options).size === 4 && seed.options.includes(seed.answer));

  const byCategory = new Map<QuizCategory, QuizQuestion[]>();
  for (const categoryQuestion of pool) {
    const categoryPool = byCategory.get(categoryQuestion.category) ?? [];
    categoryPool.push(categoryQuestion);
    byCategory.set(categoryQuestion.category, categoryPool);
  }

  const categoryPools = [...byCategory.values()].map(categoryPool => shuffle(categoryPool, random));
  const selected: QuizQuestion[] = [];
  while (selected.length < count && categoryPools.some(categoryPool => categoryPool.length > 0)) {
    for (const categoryPool of shuffle(categoryPools, random)) {
      const candidate = categoryPool.pop();
      if (candidate) selected.push({ ...candidate, options: shuffle(candidate.options, random) });
      if (selected.length === count) break;
    }
  }
  return selected;
}

export const quizDifficultyDescriptions: Record<Difficulty, string> = {
  Easy: 'Foundations · familiar elements, symbols and concepts',
  Medium: 'Core knowledge · properties, patterns and atomic structure',
  Hard: 'Deep dive · detailed trends, configurations and reasoning',
};

