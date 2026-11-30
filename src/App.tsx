import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Atom, ArrowRight, Award, BookOpen, ChevronDown, Flame,
  Menu, Play, RotateCcw, Search, Sparkles, Target, Trophy, X,
} from 'lucide-react';
import { elements, familyColors, familyLabels, ElementData, Family } from './data/elements';
import {
  Difficulty, generateQuizQuestions, QuizQuestion, quizDifficultyDescriptions,
} from './data/quiz';

const familyDescriptions: Record<Family, { text: string; traits: string; samples: string }> = {
  alkali: { text: 'Soft, highly reactive metals with one valence electron.', traits: 'Reactive · Soft · Conductive', samples: 'Li  Na  K' },
  alkaline: { text: 'Reactive metals that readily form compounds with two outer electrons.', traits: 'Silvery · Reactive · Divalent', samples: 'Be  Mg  Ca' },
  transition: { text: 'Versatile metals with useful alloys, catalysts and colourful compounds.', traits: 'Strong · Conductive · Malleable', samples: 'Fe  Cu  Au' },
  'post-transition': { text: 'Softer metals found near the edge of the metal and metalloid boundary.', traits: 'Soft · Lower melting · Metallic', samples: 'Al  Sn  Pb' },
  metalloid: { text: 'Elements with properties between metals and nonmetals.', traits: 'Semiconducting · Brittle', samples: 'B  Si  Ge' },
  nonmetal: { text: 'Elements essential to life and common chemical reactions.', traits: 'Insulating · Varied states', samples: 'C  N  O' },
  halogen: { text: 'Highly reactive nonmetals that commonly form salts.', traits: 'Reactive · Electronegative', samples: 'F  Cl  Br' },
  noble: { text: 'Stable, mostly unreactive gases with complete outer shells.', traits: 'Inert · Gaseous · Stable', samples: 'He  Ne  Ar' },
  lanthanide: { text: 'Rare-earth metals central to magnets, optics and electronics.', traits: 'Magnetic · Metallic · Shiny', samples: 'La  Nd  Eu' },
  actinide: { text: 'Heavy, radioactive metals used in research and nuclear science.', traits: 'Radioactive · Dense', samples: 'Th  U  Pu' },
};

const navItems = [
  ['Home', 'home'], ['Learn', 'learn'], ['Periodic Table', 'table'],
  ['Discover', 'discover'], ['Quiz', 'quiz'],
] as const;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFamily, setActiveFamily] = useState<Family | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ElementData | null>(null);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="app">
      <nav className="nav">
        <button className="brand" onClick={() => jumpTo('home')} aria-label="Atomverse home">
          <span className="brand-mark"><Atom size={22} /></span>
          <span>ATOM<span>VERSE</span></span>
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(([label, id]) => (
            <button key={id} onClick={() => jumpTo(id)}>{label}</button>
          ))}
        </div>
        <button className="nav-cta" onClick={() => jumpTo('quiz')}>Start Quiz <ArrowRight size={16} /></button>
        <button className="menu-btn" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="particle p1" /><div className="particle p2" /><div className="particle p3" />
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <Sparkles size={15} /> Interactive chemistry, reimagined
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }}>
              Explore the <span>Elements.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }}>
              Journey through 118 elements. Discover patterns, unlock scientific ideas, and challenge what you know.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .24 }}>
              <button className="button primary" onClick={() => jumpTo('table')}>Explore Periodic Table <ArrowRight size={18} /></button>
              <button className="button secondary" onClick={() => jumpTo('quiz')}><Play size={17} fill="currentColor" /> Start Quiz</button>
            </motion.div>
            <motion.div className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>
              <div><strong>118</strong><span>Elements</span></div>
              <div><strong>18</strong><span>Groups</span></div>
              <div><strong>7</strong><span>Periods</span></div>
            </motion.div>
          </div>
          <motion.div className="hero-orbit" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}>
            <div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" />
            <div className="atom-core"><div /></div>
            <motion.div className="electron e1" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}><i /></motion.div>
            <motion.div className="electron e2" animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}><i /></motion.div>
            <motion.div className="float-element fe1" animate={{ y: [0,-8,0] }} transition={{ repeat: Infinity, duration: 4 }}>6<span>C</span><small>Carbon</small></motion.div>
            <motion.div className="float-element fe2" animate={{ y: [0,9,0] }} transition={{ repeat: Infinity, duration: 5 }}>79<span>Au</span><small>Gold</small></motion.div>
            <motion.div className="float-element fe3" animate={{ y: [0,-6,0] }} transition={{ repeat: Infinity, duration: 4.5 }}>8<span>O</span><small>Oxygen</small></motion.div>
          </motion.div>
          <button className="scroll-indicator" onClick={() => jumpTo('learn')}><span /> Scroll to explore</button>
        </section>

        <section id="learn" className="section intro-section">
          <div className="section-heading">
            <span className="section-kicker">01 · Foundations</span>
            <h2>One table. A map of matter.</h2>
            <p>Every known element is organised to reveal patterns in behaviour, structure and reactivity.</p>
          </div>
          <div className="intro-layout">
            <div className="atom-visual">
              <div className="atom-title">A simple atomic model</div>
              <div className="nucleus"><span /></div>
              <div className="shell shell-a"><i /></div><div className="shell shell-b"><i /></div>
              <p>Illustrative model — electrons occupy probability regions, not fixed paths.</p>
            </div>
            <div className="concept-grid">
              {[
                ['Atomic number', '01', 'The number of protons in an atom’s nucleus. It identifies the element.'],
                ['Chemical symbol', 'C', 'A short, international name for an element, often based on English or Latin.'],
                ['Atomic mass', '12.011', 'The average mass of an element’s naturally occurring atoms.'],
                ['Groups', '18', 'Vertical columns. Elements often share similar properties and valence electrons.'],
                ['Periods', '7', 'Horizontal rows. Moving across a period shows changing element behaviour.'],
                ['Valence electrons', 'e⁻', 'Electrons in the outer shell that influence bonding and reactivity.'],
              ].map(([title, value, text]) => (
                <motion.article className="concept-card" key={title} whileHover={{ y: -5 }}>
                  <div className="concept-value">{value}</div><h3>{title}</h3><p>{text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section families-section">
          <div className="section-heading">
            <span className="section-kicker">02 · Element families</span>
            <h2>Elements with shared personalities</h2>
          </div>
          <div className="family-grid">
            {(Object.keys(familyLabels) as Family[]).map(family => (
              <motion.article className="family-card" key={family}
                whileHover={{ y: -7 }} onClick={() => { setActiveFamily(family); jumpTo('table'); }}>
                <div className="family-line" style={{ background: familyColors[family] }} />
                <div className="family-top">
                  <span style={{ color: familyColors[family] }}>{familyLabels[family].slice(0,2).toUpperCase()}</span>
                  <button aria-label={`Explore ${familyLabels[family]}`}><ArrowRight size={17} /></button>
                </div>
                <h3>{familyLabels[family]}</h3>
                <p>{familyDescriptions[family].text}</p>
                <div className="family-meta"><span>{familyDescriptions[family].traits}</span><strong>{familyDescriptions[family].samples}</strong></div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="table" className="section table-section">
          <div className="table-heading">
            <div className="section-heading"><span className="section-kicker">03 · Interactive explorer</span><h2>The periodic table</h2></div>
            <div className="table-tools">
              <label className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search elements..." /></label>
              <button className="filter-reset" onClick={() => { setActiveFamily('all'); setSearch(''); }}>Reset</button>
            </div>
          </div>
          <PeriodicTable activeFamily={activeFamily} setActiveFamily={setActiveFamily} search={search} onSelect={setSelected} />
          <div className="family-legend">
            {(Object.keys(familyLabels) as Family[]).map(family => (
              <button key={family} className={activeFamily === family ? 'active' : ''} onClick={() => setActiveFamily(activeFamily === family ? 'all' : family)}>
                <i style={{ background: familyColors[family] }} />{familyLabels[family]}
              </button>
            ))}
          </div>
        </section>

        <section id="discover" className="section discover-section">
          <div className="section-heading centered">
            <span className="section-kicker">04 · Discovery</span>
            <h2>Interesting chemistry facts</h2>
          </div>
          <div className="fact-grid">
            {[
              ['01', 'The heaviest natural element', 'Uranium (92) is the heaviest element found naturally in significant quantities on Earth.', 'U'],
              ['02', 'Carbon has many personalities', 'Diamond and graphite are both made from carbon, but their atoms form very different structures.', 'C'],
              ['03', 'Liquid at room temperature', 'Only two elements are liquid near room temperature: bromine and mercury.', 'Br'],
              ['04', 'A rare atomic clock', 'Cesium-133 defines the SI second with extraordinary precision.', 'Cs'],
            ].map(([num,title,text,symbol]) => (
              <motion.article className="fact-card" key={num} whileHover={{ y: -6 }}>
                <span className="fact-number">{num}</span>
                <div className="fact-symbol">{symbol}</div>
                <h3>{title}</h3><p>{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section modules-section">
          <div className="section-heading">
            <span className="section-kicker">05 · Learning modules</span>
            <h2>Build your chemistry confidence</h2>
          </div>
          <LearningModules />
        </section>

        <section id="quiz" className="section quiz-section">
          <Quiz />
        </section>

        <Progress />
      </main>

      <footer>
        <div className="footer-brand"><div className="brand"><span className="brand-mark"><Atom size={22} /></span><span>ATOM<span>VERSE</span></span></div><p>Making the elements accessible, memorable and exciting.</p></div>
        <div className="footer-links">
          <div><strong>Explore</strong><button onClick={() => jumpTo('table')}>Periodic Table</button><button onClick={() => jumpTo('learn')}>Learn Basics</button></div>
          <div><strong>Practice</strong><button onClick={() => jumpTo('quiz')}>Take a Quiz</button><button onClick={() => jumpTo('discover')}>Discover Facts</button></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Atomverse</span><span>Designed for curious minds</span></div>
      </footer>

      <AnimatePresence>
        {selected && <ElementModal element={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}

function PeriodicTable({ activeFamily, setActiveFamily, search, onSelect }: {
  activeFamily: Family|'all'; setActiveFamily: (v: Family|'all') => void; search: string; onSelect: (e: ElementData) => void;
}) {
  const inMainTable = (e: ElementData) => e.n <= 56 || (e.n >= 72 && e.n <= 88) || (e.n >= 104);
  const position = (e: ElementData) => {
    if (e.n >= 57 && e.n <= 71) return { gridRow: 9, gridColumn: e.n - 55 };
    if (e.n >= 89 && e.n <= 103) return { gridRow: 10, gridColumn: e.n - 87 };
    if (!e.group) return {};
    return { gridRow: e.period, gridColumn: e.group };
  };
  const visibleElements = elements.filter(inMainTable).concat(elements.filter(e => e.n >= 57 && e.n <= 71), elements.filter(e => e.n >= 89 && e.n <= 103));
  const matches = (e: ElementData) => (
    (!search || `${e.name} ${e.s} ${e.n}`.toLowerCase().includes(search.toLowerCase())) &&
    (activeFamily === 'all' || activeFamily === e.family)
  );

  return (
    <div className="table-scroll">
      <div className="periodic-grid">
        {visibleElements.map(element => {
          const dimmed = !matches(element);
          return (
            <motion.button
              key={element.n}
              className={`element-cell ${dimmed ? 'dimmed' : ''}`}
              style={{ ...position(element), '--family': familyColors[element.family] } as unknown as React.CSSProperties}
              onClick={() => onSelect(element)}
              whileHover={{ scale: 1.13, zIndex: 20 }}
              title={`${element.name} — ${element.mass}`}
            >
              <span className="element-number">{element.n}</span>
              <strong>{element.s}</strong>
              <span className="element-name">{element.name}</span>
              <span className="element-mass">{element.mass}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function ElementModal({ element, onClose }: { element: ElementData; onClose: () => void }) {
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [onClose]);

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div className="element-modal" initial={{ opacity: 0, scale: .92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .95 }}
        onMouseDown={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
        <div className="modal-symbol" style={{ '--family': familyColors[element.family] } as React.CSSProperties}>
          <span>{element.n}</span><strong>{element.s}</strong><small>{element.mass}</small>
        </div>
        <div className="modal-info">
          <span style={{ color: familyColors[element.family] }}>{familyLabels[element.family]}</span>
          <h2>{element.name}</h2>
          <p>{element.fact}</p>
          <dl>
            <div><dt>Electron configuration</dt><dd>{element.configuration}</dd></div>
            <div><dt>State at room temperature</dt><dd>{element.state}</dd></div>
            <div><dt>Electronegativity</dt><dd>{element.electronegativity}</dd></div>
            <div><dt>Discovered</dt><dd>{element.discovered}</dd></div>
            <div><dt>Common uses</dt><dd>{element.uses}</dd></div>
          </dl>
        </div>
      </motion.div>
    </motion.div>
  );
}

function LearningModules() {
  const [open, setOpen] = useState(0);
  const modules = [
    { icon: Atom, title: 'Atoms & atomic structure', level: 'Foundation', copy: 'Explore protons, neutrons and electrons—the particles that define matter.', steps: ['Read about atomic number', 'Compare two atoms', 'Complete a 3-question check'] },
    { icon: Target, title: 'Periodic patterns', level: 'Intermediate', copy: 'Discover why properties change in predictable directions across the table.', steps: ['Study group trends', 'Compare atomic sizes', 'Predict an element family'] },
    { icon: Flame, title: 'Bonding & reactivity', level: 'Advanced', copy: 'Understand how valence electrons connect elements into compounds.', steps: ['Review valence electrons', 'Explore ionic bonding', 'Identify the most reactive family'] },
  ];
  return (
    <div className="modules-list">
      {modules.map((mod, i) => {
        const Icon = mod.icon;
        return (
          <article className={`module-card ${open === i ? 'open' : ''}`} key={mod.title}>
            <button className="module-head" onClick={() => setOpen(open === i ? -1 : i)}>
              <div className="module-icon"><Icon /></div>
              <div><span>{mod.level}</span><h3>{mod.title}</h3></div>
              <ChevronDown />
            </button>
            <AnimatePresence initial={false}>
              {open === i && <motion.div className="module-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                <p>{mod.copy}</p><ol>{mod.steps.map(step => <li key={step}>{step}</li>)}</ol>
                <button onClick={() => document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' })}>Start practice <ArrowRight size={16} /></button>
              </motion.div>}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}

function Quiz() {
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!finished) return;
    const saved = Number(localStorage.getItem('atomverse-best') || 0);
    const difficultyBestKey = `atomverse-best-${difficulty.toLowerCase()}`;
    const difficultyBest = Number(localStorage.getItem(difficultyBestKey) || 0);
    if (score > saved) localStorage.setItem('atomverse-best', String(score));
    if (score > difficultyBest) localStorage.setItem(difficultyBestKey, String(score));
    window.dispatchEvent(new Event('atomverse-progress-updated'));
  }, [finished, score, difficulty]);

  const choose = (option: string) => {
    if (answer !== null) return;
    setAnswer(option);
    if (option === questions[index].answer) setScore(s => s + 1);
  };
  const next = () => {
    if (index >= questions.length - 1) setFinished(true);
    else { setIndex(i => i + 1); setAnswer(null); }
  };
  const start = () => {
    setQuestions(generateQuizQuestions(difficulty));
    setIndex(0);
    setAnswer(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
  };
  const changeDifficulty = (next: Difficulty) => {
    if (next === difficulty) return;
    setDifficulty(next);
    if (started) {
      setQuestions(generateQuizQuestions(next));
      setIndex(0);
      setAnswer(null);
      setScore(0);
      setFinished(false);
    }
  };
  const restart = () => {
    setQuestions(generateQuizQuestions(difficulty));
    setIndex(0);
    setAnswer(null);
    setScore(0);
    setFinished(false);
  };

  if (!started) return (
    <div className="quiz-wrap">
      <div className="quiz-intro">
        <span className="section-kicker">06 · Knowledge check</span>
        <h2>Choose your challenge.</h2>
        <p>Every quiz draws from a broad question bank and mixes topics at your selected level.</p>
        <div className="difficulty-description">{quizDifficultyDescriptions[difficulty]}</div>
      </div>
      <div className="quiz-card quiz-setup">
        <span className="quiz-number">PERSONALIZE YOUR QUIZ</span>
        <h3>How deep do you want to go?</h3>
        <DifficultyPicker selected={difficulty} onSelect={changeDifficulty} />
        <button className="button primary start-quiz" onClick={start}>Start {difficulty} quiz <ArrowRight size={17} /></button>
      </div>
    </div>
  );
  if (finished) return (
    <div className="quiz-card result-card">
      <div className="trophy"><Trophy size={38} /></div><span className="section-kicker">{difficulty} quiz complete</span>
      <h2>{score >= 8 ? 'Exceptional work!' : score >= 5 ? 'Strong progress!' : 'Keep exploring!'}</h2>
      <p>You answered <strong>{score} of {questions.length}</strong> questions correctly on {difficulty} difficulty.</p>
      <button className="button primary" onClick={restart}><RotateCcw size={17} /> Try another quiz</button>
      <button className="button secondary" onClick={() => { setStarted(false); setFinished(false); }}>Choose another difficulty</button>
    </div>
  );

  const q = questions[index];
  return (
    <div className="quiz-wrap">
      <div className="quiz-intro">
        <span className="section-kicker">06 · Knowledge check</span>
        <h2>{difficulty} challenge</h2>
        <p>{quizDifficultyDescriptions[difficulty]}</p>
        <div className="change-difficulty"><span>Change difficulty · starts a fresh quiz</span><DifficultyPicker selected={difficulty} onSelect={changeDifficulty} compact /></div>
        <div className="quiz-progress-meta"><span>Question {index + 1} of {questions.length}</span><strong>{score} correct</strong></div>
        <div className="quiz-progress"><i style={{ width: `${((index + (answer ? 1 : 0)) / questions.length) * 100}%` }} /></div>
      </div>
      <div className="quiz-card">
        <div className="quiz-meta"><span className="quiz-number">Q{String(index + 1).padStart(2,'0')}</span><span className="question-category">{q.category}</span><span className="difficulty-badge">{difficulty}</span></div>
        <h3>{q.prompt}</h3>
        <div className="answer-grid">
          {q.options.map((option, i) => {
            let cls = '';
            if (answer) {
              if (option === q.answer) cls = 'correct';
              else if (option === answer) cls = 'incorrect';
            }
            return <button key={option} className={cls} onClick={() => choose(option)}><span>{String.fromCharCode(65+i)}</span>{option}</button>;
          })}
        </div>
        {answer && <motion.div className="answer-feedback" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <p><strong>{answer === q.answer ? 'Correct!' : 'Not quite.'}</strong> {q.note}</p>
          <button onClick={next}>{index === questions.length - 1 ? 'See results' : 'Next question'} <ArrowRight size={16} /></button>
        </motion.div>}
      </div>
    </div>
  );
}

function DifficultyPicker({ selected, onSelect, compact = false }: {
  selected: Difficulty; onSelect: (difficulty: Difficulty) => void; compact?: boolean;
}) {
  return (
    <div className={`difficulty-picker ${compact ? 'compact' : ''}`} role="group" aria-label="Quiz difficulty">
      {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map(level => (
        <button key={level} className={selected === level ? 'selected' : ''} aria-pressed={selected === level} onClick={() => onSelect(level)}>
          <strong>{level}</strong>
          {!compact && <span>{level === 'Easy' ? 'Foundations' : level === 'Medium' ? 'Core knowledge' : 'Deep dive'}</span>}
        </button>
      ))}
    </div>
  );
}

function Progress() {
  const [best, setBest] = useState(0);
  useEffect(() => {
    const updateBest = () => setBest(Number(localStorage.getItem('atomverse-best') || 0));
    updateBest();
    window.addEventListener('atomverse-progress-updated', updateBest);
    return () => window.removeEventListener('atomverse-progress-updated', updateBest);
  }, []);
  const achievements = [
    { icon: BookOpen, title: 'First discovery', text: 'Open an element detail', done: true },
    { icon: Target, title: 'Knowledge seeker', text: 'Complete a quiz', done: best > 0 },
    { icon: Award, title: 'Chemistry scholar', text: 'Score 8 or more', done: best >= 8 },
    { icon: Trophy, title: 'Element master', text: 'Score a perfect 10', done: best >= 10 },
  ];
  return (
    <section className="section progress-section">
      <div className="section-heading"><span className="section-kicker">07 · Your journey</span><h2>Progress & achievements</h2></div>
      <div className="progress-layout">
        <div className="score-panel">
          <div className="score-ring" style={{ background: `conic-gradient(var(--cyan) 0 ${best * 10}%, rgba(148,163,184,.12) ${best * 10}% 100%)` }}><div><strong>{best}</strong><span>/ 10</span></div></div>
          <div><span>Personal best</span><h3>{best >= 8 ? 'Excellent mastery' : best > 0 ? 'Great start' : 'Ready to begin'}</h3><p>{best > 0 ? 'Your latest score is saved on this device.' : 'Complete a quiz to start your progress.'}</p></div>
        </div>
        <div className="achievement-grid">
          {achievements.map(A => { const Icon = A.icon; return (
            <article className={A.done ? 'done' : ''} key={A.title}><div><Icon /></div><h3>{A.title}</h3><p>{A.text}</p><span>{A.done ? 'Unlocked' : 'Locked'}</span></article>
          ); })}
        </div>
      </div>
    </section>
  );
}

export default App;
