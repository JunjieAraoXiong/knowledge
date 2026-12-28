// The static pages remain readable with scripting or browser storage disabled.
(() => {
  'use strict';
  // Stable course IDs keep existing links, recent lessons and notes usable.
  const chapters = [
    {"num": "01", "title": "Measure and integration", "file": "01-measure-and-integration.html", "pdf": "pdf/lecture-01-measure-and-integration.pdf", "description": "Length, measurable sets, the Lebesgue integral and when limits pass through it.", "lessons": [{"id": "01", "title": "Length, overlap and covers", "core": true, "covers": "Interval unions, countable covers and Lebesgue outer measure"}, {"id": "02", "title": "Why the rationals have length zero", "core": true, "covers": "Null sets, countable subadditivity and interval length"}, {"id": "03", "title": "Which sets can we measure?", "core": true, "covers": "Closure of σ-algebras under complements and countable unions"}, {"id": "04", "title": "What countable additivity buys us", "core": true, "covers": "Monotonicity, subadditivity and continuity of measures"}, {"id": "05", "title": "From outer measure to Lebesgue measure", "core": true, "covers": "Carathéodory’s criterion, Borel sets and Vitali sets"}, {"id": "06", "title": "Two ways to integrate a function", "core": true, "covers": "Riemann sums, simple functions and the Lebesgue integral"}, {"id": "07", "title": "When a limit can pass through an integral", "core": true, "covers": "Monotone convergence, Fatou’s lemma and dominated convergence"}, {"id": "08", "title": "Weighted sums and iterated integrals", "core": true, "covers": "Stieltjes integrals, the Fubini–Tonelli theorems and layer-cake identity"}]},
    {"num": "02", "title": "Vector spaces and Hilbert geometry", "file": "02-vector-spaces-and-hilbert-geometry.html", "pdf": "pdf/lecture-02-vector-spaces-and-hilbert-geometry.pdf", "description": "Banach spaces, inner products, completeness and closest points.", "lessons": [{"id": "09", "title": "From symmetries to vector spaces", "core": true, "covers": "Group actions, homomorphisms, spans and bases"}, {"id": "10", "title": "Norms, metrics and Cauchy sequences", "core": true, "covers": "Completeness, Banach spaces and the supremum norm"}, {"id": "11", "title": "How inner products give lengths", "core": true, "covers": "Orthogonality, Cauchy–Schwarz and the triangle inequality"}, {"id": "12", "title": "Using Cauchy–Schwarz", "core": true, "covers": "Angles, equality cases and constrained optimization"}, {"id": "13", "title": "Recovering inner products from norms", "core": true, "covers": "The parallelogram law and polarization identities"}, {"id": "14", "title": "Completeness of the square-integrable space", "core": true, "covers": "Mean-square limits, continuous functions and the Hilbert space L²"}, {"id": "15", "title": "Closest points and orthogonal projection", "core": true, "covers": "Closed convex sets, orthogonal complements and Riesz representation"}, {"id": "16", "title": "Coordinates in a Hilbert space", "core": true, "covers": "Gram–Schmidt, orthonormal bases and Bessel’s inequality"}]},
    {"num": "03", "title": "Fourier series and transforms", "file": "03-fourier-series-and-transforms.html", "pdf": "pdf/lecture-03-fourier-series-and-transforms.pdf", "description": "Series as projections, transforms, convolution and filters.", "lessons": [{"id": "17", "title": "Fourier series as orthogonal projections", "core": false, "covers": "Fourier coefficients, partial sums and best mean-square approximation"}, {"id": "18", "title": "Two series from Parseval’s identity", "core": false, "covers": "Sawtooth waves and sums of reciprocal squares and fourth powers"}, {"id": "19", "title": "Why a jump gives the midpoint", "core": false, "covers": "The Dirichlet kernel, Gibbs overshoot and Fejér means"}, {"id": "20", "title": "From a series to a continuous spectrum", "core": false, "covers": "Fourier transforms, frequency spacing and Plancherel’s theorem"}, {"id": "21", "title": "Symmetry and the rectangular pulse", "core": false, "covers": "Parity, Fourier cancellation and the sinc function"}, {"id": "22", "title": "A cosine heard for three cycles", "core": false, "covers": "Spectral leakage and frequency resolution in short recordings"}, {"id": "23", "title": "Shifts, scaling and differentiation", "core": false, "covers": "Fourier transform rules for Schwartz functions"}, {"id": "24", "title": "Convolution and time-invariant filters", "core": false, "covers": "Impulse responses, causality and filter stability"}, {"id": "25", "title": "How averaging changes a signal", "core": false, "covers": "Circular convolution, frequency response and mollifiers"}]},
    {"num": "04", "title": "Probability and distributions", "file": "04-probability-and-distributions.html", "pdf": "pdf/lecture-04-probability-and-distributions.pdf", "description": "Random variables, independence, bounds and laws.", "lessons": [{"id": "26", "title": "From outcomes to random variables", "core": true, "covers": "Probability spaces, Borel sets, indicators and random vectors"}, {"id": "27", "title": "Independence on coins and intervals", "core": true, "covers": "Coin tosses, complementary events and interval partitions"}, {"id": "28", "title": "Which events keep happening?", "core": true, "covers": "The Borel–Cantelli lemmas and mutual independence"}, {"id": "29", "title": "Expectation, variance and sums", "core": true, "covers": "Characteristic functions, second moments and covariance"}, {"id": "30", "title": "Probability bounds and independence", "core": true, "covers": "Markov and Chebyshev inequalities and factorization of expectations"}, {"id": "31", "title": "Laws, densities and distribution functions", "core": true, "covers": "Pushforward measures, absolute continuity and Radon–Nikodym densities"}]},
    {"num": "05", "title": "Conditional expectation and martingales", "file": "05-conditional-expectation-and-martingales.html", "pdf": "pdf/lecture-05-conditional-expectation-and-martingales.pdf", "description": "Forecasts as projections, fair games and when to stop them.", "lessons": [{"id": "32", "title": "What mean-square convergence buys you", "core": true, "covers": "Convergence in probability and laws of large numbers"}, {"id": "33", "title": "Information grows by splitting events", "core": true, "covers": "Atoms, filtrations and adapted processes"}, {"id": "34", "title": "Conditional expectation as a projection", "core": true, "covers": "Conditional densities, block averages and mean-square prediction"}, {"id": "35", "title": "How to verify a martingale", "core": true, "covers": "Conditional forecasts, fair walks and Pólya’s urn"}, {"id": "36", "title": "Stopping a fair game", "core": false, "covers": "Optional stopping, bounded deadlines and doubling strategies"}, {"id": "37", "title": "Gambler’s ruin and expected duration", "core": false, "covers": "Exit probabilities and waiting times from two martingales"}, {"id": "38", "title": "Martingale limits and maximum excursions", "core": false, "covers": "Upcrossings, uniform integrability and maximal inequalities"}, {"id": "39", "title": "How a two-branch tree represents a payoff", "core": false, "covers": "Predictable bets, payoff replication and risk-neutral pricing"}]},
    {"num": "06", "title": "Markov chains, stopping and renewal", "file": "06-markov-chains-stopping-and-renewal.html", "pdf": "pdf/lecture-06-markov-chains-stopping-and-renewal.pdf", "description": "Absorption, return, continuous time, queues and detailed balance.", "lessons": [{"id": "40", "title": "Differential equations and recurrences", "core": false, "covers": "Characteristic roots, matrix exponentials and the SIR model"}, {"id": "41", "title": "Reading a transition matrix", "core": false, "covers": "Communicating classes, stationary distributions and periodicity"}, {"id": "42", "title": "Absorption probabilities and waiting times", "core": false, "covers": "The fundamental matrix, expected visits and Leontief’s model"}, {"id": "43", "title": "When a random walk returns", "core": false, "covers": "Recurrence, transience and mean return times"}, {"id": "44", "title": "Extinction and lattice walks", "core": false, "covers": "Galton–Watson branching, fixed points and recurrence by dimension"}, {"id": "45", "title": "Continuous time and transition rates", "core": false, "covers": "Poisson processes, exponential waiting times, generators and uniformization"}, {"id": "46", "title": "Birth, death and explosion", "core": false, "covers": "Equilibrium, hitting probabilities and finite-time explosion"}, {"id": "47", "title": "When should you stop?", "core": false, "covers": "Optimal stopping, continuation values and superharmonic functions"}, {"id": "48", "title": "Renewal times and the inspection paradox", "core": false, "covers": "Renewal rates, residual lifetimes and length-biased sampling"}, {"id": "49", "title": "Arrival times and a single-server queue", "core": false, "covers": "Gamma waiting times and busy periods in M/G/1 queues"}, {"id": "50", "title": "Time reversal and detailed balance", "core": false, "covers": "Stationary flows, convergence rates and Gibbs sampling"}]},
    {"num": "07", "title": "Random walks and Brownian motion", "file": "07-random-walks-and-brownian-motion.html", "pdf": "pdf/lecture-07-random-walks-and-brownian-motion.pdf", "description": "From scaled walks to Brownian paths, reflection and the heat equation.", "lessons": [{"id": "51", "title": "Why a walk scales like the square root of time", "core": false, "covers": "Characteristic functions, the central limit theorem and Poisson limits"}, {"id": "52", "title": "Brownian motion from its covariance", "core": false, "covers": "Gaussian processes, independent increments and conditional distributions"}, {"id": "53", "title": "Building a continuous Gaussian path", "core": false, "covers": "Dyadic midpoints, Gaussian noise and uniform convergence"}, {"id": "54", "title": "How rough is a Brownian path?", "core": false, "covers": "Total variation, quadratic variation and Lévy’s characterization"}, {"id": "55", "title": "Reflection and the first time a path hits a level", "core": false, "covers": "The reflection principle, running maxima and hitting probabilities"}, {"id": "56", "title": "Zero crossings, scaling and time inversion", "core": false, "covers": "Gaussian angles, Brownian zero sets and long-time behavior"}, {"id": "57", "title": "The heat equation as a moving average", "core": false, "covers": "Gaussian kernels, frequency decay and the Brownian generator"}, {"id": "58", "title": "Returning to a ball in different dimensions", "core": false, "covers": "Harmonic functions, concentric spheres and Brownian recurrence"}, {"id": "59", "title": "Drift by changing weights", "core": false, "covers": "Exponential tilting and Gaussian changes of measure"}]},
    {"num": "08", "title": "Jump processes and harmonic functions", "file": "08-jump-processes-and-harmonic-functions.html", "pdf": "pdf/lecture-08-jump-processes-and-harmonic-functions.pdf", "description": "Jumps, stable laws, boundary values and changes of clock.", "lessons": [{"id": "60", "title": "Independent increments and jumps", "core": false, "covers": "Lévy processes, infinite divisibility and characteristic exponents"}, {"id": "61", "title": "Compound jumps and changes of rate", "core": false, "covers": "Compound Poisson processes, moments and likelihood ratios"}, {"id": "62", "title": "How infinitely many jumps can add up", "core": false, "covers": "Lévy measures, compensated jumps and the Lévy–Khintchine formula"}, {"id": "63", "title": "Stable laws and the scale of a sum", "core": false, "covers": "Heavy tails, characteristic exponents and the Cauchy distribution"}, {"id": "64", "title": "Fractional Brownian motion", "core": false, "covers": "The Hurst parameter, correlated increments and Gaussian simulation"}, {"id": "65", "title": "Harmonic functions and boundary values", "core": false, "covers": "The mean value property, Dirichlet problem and harmonic measure"}, {"id": "66", "title": "Conditioning and changing the clock", "core": false, "covers": "Doob’s h-transform and conformal time changes"}]},
    {"num": "09", "title": "Itô calculus", "file": "09-ito-calculus.html", "pdf": "pdf/lecture-09-ito-calculus.pdf", "description": "Quadratic variation, Itô’s lemma, stochastic integrals and diffusion models.", "lessons": [{"id": "67", "title": "Quadratic variation", "core": false, "covers": "Squared Brownian increments and convergence in mean square"}, {"id": "68", "title": "Itô’s lemma", "core": false, "covers": "Taylor expansion and the second derivative correction"}, {"id": "69", "title": "The integral of BdB", "core": false, "covers": "Left-endpoint sums and the correction term −t/2"}, {"id": "70", "title": "Itô and Stratonovich", "core": false, "covers": "Symmetric sums and the quadratic variation correction"}, {"id": "71", "title": "Geometric Brownian motion", "core": false, "covers": "Exponential solutions, drift correction, means and medians"}, {"id": "72", "title": "Itô isometry", "core": false, "covers": "Adapted integrands and second moments of stochastic integrals"}, {"id": "73", "title": "From Itô to diffusion models", "core": false, "covers": "The Fokker–Planck equation, reverse drift and score estimation"}]},
    {"num": "10", "title": "Lᵖ and Hilbert spaces for AI", "file": "10-lp-and-hilbert-spaces-for-ai.html", "pdf": "pdf/lecture-10-lp-and-hilbert-spaces-for-ai.pdf", "description": "How norms shape prediction, optimization, kernels and embeddings.", "lessons": [{"id": "74", "title": "What the exponent p cares about", "core": true, "covers": "Lᵖ norms, unit balls and optimal constant predictions"}, {"id": "75", "title": "Duality turns a norm into an optimizer", "core": true, "covers": "Hölder’s inequality, spectral norms and steepest descent"}, {"id": "76", "title": "Kernels: functions you can evaluate", "core": true, "covers": "Reproducing kernels, ridge regression and Gaussian processes"}, {"id": "77", "title": "Low rank: from L² to embeddings", "core": true, "covers": "Density ratios, singular vectors and spectral contrastive loss"}, {"id": "78", "title": "Is latent space a Hilbert space?", "core": true, "covers": "Changes of basis and angles in high dimensions"}]},
    {"num": "11", "title": "Construction and extension of measures", "file": "11-construction-and-extension-of-measures.html", "pdf": "pdf/lecture-11-construction-and-extension-of-measures.pdf", "description": "Uniqueness on generators, extension from an algebra and laws from distribution functions.", "lessons": [{"id": "79", "title": "When do test sets determine a measure?", "core": false, "covers": "The π–λ theorem and uniqueness of probability laws"}, {"id": "80", "title": "From an algebra to monotone limits", "core": false, "covers": "The monotone class theorem for sets"}, {"id": "81", "title": "Premeasures and countable covers", "core": false, "covers": "Outer measure construction and the limits of finite additivity"}, {"id": "82", "title": "The Carathéodory extension theorem", "core": false, "covers": "Measurable cuts and countable additivity of the extension"}, {"id": "83", "title": "When is an extension unique?", "core": false, "covers": "Finite-measure exhaustions and σ-finite premeasures"}, {"id": "84", "title": "Building a law from a distribution function", "core": false, "covers": "Lebesgue–Stieltjes measures, interval endpoints and atoms"}]},
    {"num": "12", "title": "Product measures and iterated integration", "file": "12-product-measures-and-iterated-integration.html", "pdf": "pdf/lecture-12-product-measures-and-iterated-integration.pdf", "description": "Measurable sections, product measures and proofs of Tonelli and Fubini.", "lessons": [{"id": "85", "title": "Measurable sections", "core": false, "covers": "Product σ-algebras, coordinate slices and a diagonal counterexample"}, {"id": "86", "title": "Constructing the product measure", "core": false, "covers": "Rectangle measures, section sizes and uniqueness under σ-finiteness"}, {"id": "87", "title": "Tonelli’s theorem", "core": false, "covers": "Nonnegative iterated integrals and termwise integration of series"}, {"id": "88", "title": "Fubini’s theorem", "core": false, "covers": "Absolute integrability, exceptional sections and cancellation"}, {"id": "89", "title": "When the order changes the answer", "core": false, "covers": "Double series, rectangular partial sums and non-σ-finite measures"}]},
    {"num": "13", "title": "Modes of convergence", "file": "13-modes-of-convergence.html", "pdf": "pdf/lecture-13-modes-of-convergence.pdf", "description": "Limits in measure, almost everywhere convergence, regularity and uniform integrability.", "lessons": [{"id": "90", "title": "Convergence in measure", "core": false, "covers": "Error sets, shrinking peaks and moving peaks"}, {"id": "91", "title": "Almost everywhere along a subsequence", "core": false, "covers": "The typewriter sequence and summable error bounds"}, {"id": "92", "title": "Egorov’s theorem", "core": false, "covers": "Almost uniform convergence on finite measure spaces"}, {"id": "93", "title": "Regularity of Lebesgue measure", "core": false, "covers": "Approximation by open sets and compact subsets"}, {"id": "94", "title": "Lusin’s theorem", "core": false, "covers": "Continuous restrictions of measurable functions to large compact sets"}, {"id": "95", "title": "Uniform integrability and Vitali’s theorem", "core": false, "covers": "Uniform tail bounds, truncation and convergence in L¹"}]},
    {"num": "14", "title": "Signed measures and decomposition", "file": "14-signed-measures-and-decomposition.html", "pdf": "pdf/lecture-14-signed-measures-and-decomposition.pdf", "description": "Hahn and Jordan decompositions, variation and singular continuous distributions.", "lessons": [{"id": "96", "title": "Finite signed measures", "core": false, "covers": "Signed densities, cancellation and a uniform bound on values"}, {"id": "97", "title": "Hahn decomposition", "core": false, "covers": "Positive sets, negative sets and minimum signed mass"}, {"id": "98", "title": "Jordan decomposition and total variation", "core": false, "covers": "Minimal positive and negative parts, variation over partitions"}, {"id": "99", "title": "Absolute continuity and mutual singularity", "core": false, "covers": "Null sets, uniform small-set bounds and density tests"}, {"id": "100", "title": "Lebesgue decomposition", "core": false, "covers": "Absolutely continuous and singular parts of a measure"}, {"id": "101", "title": "The Cantor distribution", "core": false, "covers": "Ternary digits, atomless measures and singular continuity"}]},
    {"num": "15", "title": "Differentiation and absolute continuity", "file": "15-differentiation-and-absolute-continuity.html", "pdf": "pdf/lecture-15-differentiation-and-absolute-continuity.pdf", "description": "Maximal averages, differentiation, bounded variation and the fundamental theorem of calculus.", "lessons": [{"id": "102", "title": "Selecting disjoint intervals", "core": false, "covers": "The finite Vitali covering lemma and interval tripling"}, {"id": "103", "title": "The maximal function", "core": false, "covers": "Weak and strong bounds for Hardy–Littlewood maximal averages"}, {"id": "104", "title": "Recovering a function from its averages", "core": false, "covers": "Lebesgue points and the differentiation theorem"}, {"id": "105", "title": "Measuring the variation of a function", "core": false, "covers": "Partitions, Jordan decomposition and measures defined by increments"}, {"id": "106", "title": "Differentiating a singular measure", "core": false, "covers": "Local densities and derivatives of distribution functions"}, {"id": "107", "title": "Absolute continuity and the fundamental theorem", "core": false, "covers": "Integrating derivatives and the Cantor function counterexample"}]},
    {"num": "16", "title": "Advanced Lᵖ spaces and duality", "file": "16-advanced-lp-spaces-and-duality.html", "pdf": "pdf/lecture-16-advanced-lp-spaces-and-duality.pdf", "description": "Completeness, approximation, bounded linear functionals and weak convergence.", "lessons": [{"id": "108", "title": "Why the p-norm obeys the triangle inequality", "core": false, "covers": "Minkowski’s inequality via Hölder’s inequality"}, {"id": "109", "title": "Completeness of Lᵖ", "core": false, "covers": "The Riesz–Fischer theorem, summable increments and essential suprema"}, {"id": "110", "title": "Approximating by smooth functions", "core": false, "covers": "Simple functions and smooth cutoffs in Lᵖ for finite p"}, {"id": "111", "title": "All bounded linear tests on Lᵖ", "core": false, "covers": "Conjugate exponents, integral representation and dual norms"}, {"id": "112", "title": "Extending a functional and finding its measure", "core": false, "covers": "The Hahn–Banach theorem and Riesz–Markov representation"}, {"id": "113", "title": "Weak and weak-star convergence", "core": false, "covers": "Duality tests, moving coordinate vectors and shrinking boundary layers"}]},
  ];

  const kind = document.body.dataset.site;
  const site = kind === 'home' ? 'lectures/' : '';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const byId = id => document.getElementById(id);
  const lessons = chapters.flatMap(c => c.lessons.map(l => ({...l, chapter:c})));
  const allById = new Map(lessons.map(l => [l.id,l]));
  // Paths reuse the same chapters, anchors and whiteboards. A stage is a
  // consecutive range within a chapter, with its own reason for studying it.
  const basics = [
    [1,8,'Build the integral from sets and learn when limits pass through it.'],
    [9,16,'Turn squared error into distance and find the closest point by projection.']
  ];
  const probability = [...basics,[26,31,'Treat an expectation as an integral against a distribution.']];
  const prediction = [...probability,[32,35,'Condition on what the model sees. Use projection to find its best prediction.']];
  const paths = {
    prediction:{
      title:'Prediction and denoising',
      question:'What does a model learn when it minimizes squared error?',
      stages:[...prediction,[74,74,'Compare the mean and median as targets for different losses.']],
      exercise:'A sensor gives the same reading for clean values 0, 0 and 6, each equally likely. Which constant minimizes squared error? Which minimizes absolute error?',
      answer:'For a prediction a, the mean squared error is (a − 2)² + 8. Its minimum is at 2. The mean absolute error is (2|a| + |6 − a|)/3, minimized at the median, 0.',
      reading:['Stanford EE 278B · Estimation by conditional expectation','https://web.stanford.edu/class/ee278b/lectures/lect02-2.pdf#page=8']
    },
    optimization:{
      title:'Losses and optimization',
      question:'Why does changing the norm change a gradient step?',
      stages:[...prediction,[74,75,'Use the dual norm to find the steepest allowed step.'],[108,109,'Prove the triangle inequality and completeness for Lᵖ.']],
      exercise:'For gradient (3, 4), minimize its dot product with a step of length at most one. Try both the Euclidean norm and the maximum norm.',
      answer:'In the Euclidean ball take (−3/5, −4/5). Cauchy–Schwarz gives the minimum −5. In the maximum-norm ball each coordinate may reach −1, giving (−1, −1) and a minimum of −7.',
      reading:['Boyd and Vandenberghe · Steepest descent, §9.4','https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=491']
    },
    kernels:{
      title:'Kernel methods',
      question:'How can finitely many examples determine a function?',
      stages:[...basics,[76,76,'Represent evaluation by an inner product and reduce kernel ridge regression to a matrix problem.']],
      exercise:'Split a candidate function into its projection onto the span of the training kernels and an orthogonal remainder. What changes if you drop the remainder?',
      answer:'The remainder has zero inner product with every training kernel, so every training prediction stays fixed. By Pythagoras, dropping it reduces the squared norm by its own squared norm. A positive ridge penalty therefore rules out any nonzero remainder.',
      reading:['MIT 9.520 · Reproducing kernels, Theorem 11','https://www.mit.edu/~9.520/spring10/scribe-notes/class03-rkhs-scribe.pdf#page=8']
    },
    embeddings:{
      title:'Embeddings and representation learning',
      question:'Which properties of an embedding survive a change of coordinates?',
      stages:[...prediction,[74,76,'Connect norms, linear tests and kernel similarity.'],[77,78,'Use low-rank approximations to build embeddings and compare their geometry.']],
      exercise:'Rotate all row embeddings by the same orthogonal matrix Q. Do their pairwise inner products change? Try stretching one axis instead.',
      answer:'The new Gram matrix is (XQ)(XQ)ᵀ = XQQᵀXᵀ = XXᵀ. Stretching one axis by 2 multiplies that coordinate’s contribution to each inner product by 4. A following linear layer can undo that stretch even though distances changed.',
      reading:['HaoChen et al. · Spectral contrastive learning, §3.2','https://proceedings.neurips.cc/paper_files/paper/2021/file/27debb435021eb68b3965290b5e24c49-Paper.pdf#page=6']
    },
    shift:{
      title:'Distribution shift',
      question:'When can training data tell us the test error?',
      stages:[...probability,[96,98,'Subtract two laws and measure how far apart they are.'],[99,100,'Check whether a density ratio exists or a test population is missing.']],
      exercise:'Two groups have training proportions (½, ½) and test proportions (¼, ¾). If their mean losses remain 2 and 6, what weights recover the test risk?',
      answer:'Divide each test proportion by its training proportion to get weights ½ and 3/2. The weighted training mean is ½ × ½ × 2 + ½ × 3/2 × 6 = 5. A group absent from training but present at test time has no such weight.',
      reading:['Sugiyama et al. · Importance weighting under covariate shift','https://www.jmlr.org/papers/volume8/sugiyama07a/sugiyama07a.pdf#page=3']
    },
    convergence:{
      title:'Convergence of expected loss',
      question:'Can errors vanish in probability while the average loss stays high?',
      stages:[...probability,[32,32,'Compare convergence in probability with convergence in mean square.'],[90,91,'Track shrinking error sets and extract a convergent subsequence.'],[95,95,'Use uniform integrability to control the contribution of rare, large losses.']],
      exercise:'At step n a model loses n with probability 1/n and zero otherwise. Does the loss go to zero in probability? What happens to its expectation?',
      answer:'For every fixed positive threshold, the chance of exceeding it is 1/n for large n. Yet the mean loss stays at n × (1/n) = 1. For any cutoff K, taking n > K leaves all of that mean above K, so uniform integrability fails.',
      reading:['UC San Diego · Uniform integrability, §11.5','https://mathweb.ucsd.edu/~bdriver/280_06-07/Lecture_Notes/N9.pdf#page=121']
    }
  };
  const routes = new Map([['all',lessons],['foundations',lessons.filter(l=>l.core)]]);
  for(const [key,p] of Object.entries(paths)) {
    routes.set(key,p.stages.flatMap(([from,to])=>lessons.filter(l=>+l.id>=from && +l.id<=to)));
  }
  // Subject folders can use the same lesson in different reading orders.
  // Retain a single copy of its actual text, citations, exercises and board.
  const subjects=(window.studySubjects || []).map((entry,i)=>{
    const key='subject-'+entry.slug;
    const groups=entry.groups.map(([title,source])=>{
      const rows=Array.isArray(source[0])
        ? source.map(([id,title,url])=>({id,title,url}))
        : lessons.filter(l=>+l.id>=source[0] && +l.id<=source[1]);
      return {title,rows};
    });
    const web=groups.flatMap(g=>g.rows).filter(l=>l.chapter);
    if(web.length)routes.set(key,web);
    return {...entry,key,groups,num:String(i+1).padStart(2,'0')};
  });
  const subjectFor=key=>subjects.find(s=>s.key===key);
  const chapter = chapters.find(c=>location.pathname.endsWith('/'+c.file));
  const defaultReader = chapter?.lessons.every(l=>l.core) ? 'foundations' : 'all';
  function readerPath(){
    const requested=new URLSearchParams(location.search).get('path');
    const target=byId(location.hash.slice(1))?.closest('section.lesson');
    if(target && routes.has(requested) && !eligible(allById.get(target.id.slice(1)),requested))return 'all';
    return routes.get(requested)?.some(l=>l.chapter===chapter)?requested:defaultReader;
  }
  const path = () => {
    if(kind==='catalog' || kind==='home') {
      const hash=location.hash.replace(/^#outline-/,'#');
      if(!hash)return 'all';
      if(routes.has(hash.slice(1)))return hash.slice(1);
      if(hash==='#topics' || /^#foundations(?:-\d+)?$/.test(hash))return 'foundations';
      const name=hash.match(/^#path-([a-z]+)(?:-\d+)?$/)?.[1];
      return routes.has(name)?name:'all';
    }
    const requested=new URLSearchParams(location.search).get('path');
    if(kind==='reader')return readingPath;
    if(kind==='lab' && requested==='ito')return 'all';
    return routes.has(requested)?requested:'foundations';
  };
  const eligible=(l,track=path())=>routes.get(track).includes(allById.get(l.id));
  const readingPath=kind==='reader'?readerPath():null;
  const rootHash=(track=path())=>'#'+(paths[track]?'path-':'')+track;
  const outlineHash=()=>path()==='all'?'#outline':'#outline-'+rootHash().slice(1);
  const folderHash=c=>subjectFor(path())?rootHash():(path()==='all'?'#folder':rootHash())+'-'+c.num;
  const indexUrl = () => (kind==='home'?'':'../')+'index.html'+rootHash();
  const trackSearch=track=>'?path='+track;

  const historyKey = 'math199-recent-v1';
  const local = 'localStorage', session = 'sessionStorage';
  function read(area,key) {
    try { return JSON.parse(window[area].getItem(key)); } catch { return null; }
  }
  function write(area,key,value) {
    try { window[area].setItem(key,JSON.stringify(value)); } catch { /* Private browsing. */ }
  }
  function visited() {
    const data = read(local,historyKey);
    return Array.isArray(data) ? data.filter(item => item && allById.has(item.id)
      && routes.has(item.path) && eligible(allById.get(item.id),item.path)) : [];
  }
  function lessonUrl(lesson,track,restore=false) {
    const query = new URLSearchParams();
    query.set('path',track);
    if (restore) query.set('resume','1');
    return site + lesson.chapter.file + (query.size ? '?' + query : '') + '#L' + lesson.id;
  }
  function makeLink(url,text,css) {
    const a = document.createElement('a');
    a.href = url;
    a.textContent = text;
    if (css) a.className = css;
    return a;
  }
  function topicGuide() {
    const guide=document.createElement('details');
    guide.className='topic-guide';
    if(kind==='home')guide.id='topics';
    const mit='https://math.mit.edu/~kehle/files/Introduction_to_functional_analysis_18_102.pdf#page=';
    const lesson=id=>{
      const l=allById.get(id);
      return '<a href="'+lessonUrl(l,l.core?'foundations':'all')+'">Lesson '+id+'</a>';
    };
    const pages=(page,end)=>'<a href="'+mit+page+'">MIT 18.102, pp. '+page+'–'+end+'</a>';
    guide.innerHTML=`
      <summary>Which math should I learn first?</summary>
      <div>
        <h3>Start with sets, limits and averages</h3>
        <p><strong>Topology.</strong> A topology specifies which sets are open. It includes the empty set and the whole space and is closed under arbitrary unions and finite intersections. On the real line, an open set contains a small interval around each of its points. For now, learn distances, open balls, continuity, compactness and Cauchy sequences. Save abstract topology for later.</p>
        <p><strong>Measure.</strong> Open sets describe nearness. A σ-algebra specifies which sets we can assign mass to. On the real line, the Borel σ-algebra is the smallest σ-algebra containing all open sets. Start with length, turn it into probability, then integrate a loss to get expected risk.</p>
        <p>${lesson('01')} · ${lesson('03')} · ${lesson('07')} · ${lesson('10')} · ${pages(4,14)} · ${pages(24,41)}</p>
        <h3>Learn Hilbert spaces for prediction</h3>
        <p>A norm gives a vector a length. A Banach space is a normed space where every Cauchy sequence has a limit in the space. A <strong>Hilbert space</strong> is complete in the norm given by an inner product. That extra structure gives us angles and perpendicularity.</p>
        <p>Take square-integrable real random variables, identifying variables equal almost surely. Their inner product is E[XY]. The squared distance between a target Y and a prediction g(X) is E[(Y − g(X))²]. Among square-integrable functions of X, the closest point to Y is E[Y | X]. The prediction error is perpendicular to every such function. This is the geometry of least squares.</p>
        <p>${lesson('11')} · ${lesson('14')} · ${lesson('15')} · ${lesson('34')} · ${pages(48,57)}</p>
        <h3>For optimization, learn duality</h3>
        <p>The <strong>continuous dual</strong> X* consists of all continuous linear maps from X to scalars. For example, (u, v) ↦ 3u + 4v gives a first-order change in loss if the gradient is (3, 4). Its dual norm is the largest absolute change over allowed unit steps. In the Euclidean ball that is 5. In the square |u|, |v| ≤ 1 it is 7.</p>
        <p>${lesson('75')} · ${lesson('111')} · ${pages(15,19)}</p>
        <h3>For embeddings, start with matrices and PCA</h3>
        <p><strong>Spectral theory</strong> asks for which scalars λ the operator T − λI lacks a bounded inverse on the whole space. For a square matrix these are its eigenvalues. In infinite dimensions the spectrum can also contain values with no eigenvector. Learn symmetric matrices and the singular value decomposition before compact operators.</p>
        <p>Try principal component analysis (PCA) with centered data whose covariance matrix has diagonal entries 4 and 1 and zero off-diagonal entries. A unit direction (cos θ, sin θ) captures variance 4 cos² θ + sin² θ. Which angle captures the most?</p>
        <label class="pca-angle">Angle <input type="range" min="0" max="90" value="45" step="1" aria-label="PCA direction in degrees"><output></output></label>
        <p>The variance is 1 + 3 cos² θ, so the first coordinate axis captures the most variance, 4. It is an eigenvector direction for the largest eigenvalue.</p>
        <p>${lesson('16')} · ${lesson('77')} · ${pages(58,67)}</p>
        <h3>For convergence proofs, add weak topologies</h3>
        <p>The <strong>weak topology</strong> on X is the coarsest topology making every member of X* continuous. A sequence converges weakly to x if every fixed continuous linear test gives values converging to its value at x. For <strong>weak-star</strong> convergence in X*, test the functionals on each fixed vector of X.</p>
        <p>In ℓ² let eₙ be 1 in coordinate n and zero elsewhere. Every continuous linear test is an inner product with a fixed square-summable vector y. For real sequences, ⟨eₙ, y⟩ = yₙ → 0, since otherwise the sum of squares would diverge. Yet ‖eₙ‖ = 1. This is weak convergence to zero without norm convergence.</p>
        <p>${lesson('112')} · ${lesson('113')} · ${pages(42,47)}</p>
        <p>Return to Brownian motion and stochastic calculus if you decide to study continuous-time diffusion models. You can follow any of the six paths above without them.</p>
      </div>`;
    const angle=guide.querySelector('input');
    const update=()=>{
      const variance=1+3*Math.cos(Number(angle.value)*Math.PI/180)**2;
      guide.querySelector('output').textContent=angle.value+'° · Variance '+variance.toFixed(2);
    };
    angle.addEventListener('input',update);
    update();
    return guide;
  }


  function pathPicker(box) {
    box.classList.add('path-picker');
    const home=kind==='home'?'':'../index.html';
    const topic=kind!=='lab' && paths[path()];
    const heading=document.createElement(kind==='lab'?'h3':'h2');
    heading.textContent=topic ? topic.title : 'AI study paths';
    const top=document.createElement('div');
    top.className='picker-heading';
    top.append(heading);
    if(topic)top.append(makeLink(home+'#foundations','Change path'));
    const prompt=document.createElement('p');
    prompt.textContent=topic?topic.question:'Start with measure and integration, then choose a question to follow.';
    box.replaceChildren(top,prompt);
    const list=document.createElement('ol');
    box.append(list);
    function row(href,name,detail){
      const li=document.createElement('li');
      const a=makeLink(href,'');
      const label=document.createElement('strong');
      const text=document.createElement('span');
      label.textContent=name;
      text.textContent=detail;
      a.append(label,text);
      li.append(a);
      list.append(li);
    }
    if(!topic){
      for(const [key,p] of Object.entries(paths))row(home+rootHash(key),p.title,p.question);
      box.append(topicGuide());
      return;
    }
    list.className='path-stages';
    for(const [from,to,reason] of topic.stages) {
      const l=allById.get(String(from).padStart(2,'0'));
      const range=from===to?'Lesson '+l.id:'Lessons '+l.id+'–'+String(to).padStart(2,'0');
      row(lessonUrl(l,path()),range,reason);
    }
    const practice=document.createElement('details');
    practice.className='path-practice';
    practice.innerHTML='<summary>Try it on the whiteboard</summary><p></p><details><summary>Show solution</summary><p></p></details>';
    practice.querySelector('p').textContent=topic.exercise;
    practice.querySelector(':scope > details > p').textContent=topic.answer;
    const source=makeLink(topic.reading[1],topic.reading[0]+' ↗','path-reading');
    box.append(practice,source);
  }
  if($('#ai-paths')){
    pathPicker($('#ai-paths'));
    window.setStudyRoute?.(path(),routes.get(path()).map(l=>l.id),paths[path()]?.title);
  }


  function refreshRecent() {
    const recent = visited();
    const list = $('#recent-list');
    list.replaceChildren();
    if (!recent.length) list.textContent = 'Open a lesson to save your place in this browser.';
    for (const item of recent) {
      const l = allById.get(item.id);
      const a = makeLink(lessonUrl(l,item.path,true),l.title);
      const tag = document.createElement('small');
      tag.textContent = 'Chapter ' + l.chapter.num + ' / Lesson ' + l.id;
      a.prepend(tag);
      list.append(a);
    }
  }

  // The writing surface is loaded only when someone asks to use it.
  let boardAssets, dockBoard;
  function loadBoard() {
    if (!boardAssets) {
      const root=kind==='home'?'assets/':'../assets/';
      const style=document.createElement('link'), js=document.createElement('script');
      style.rel='stylesheet';
      style.href=root+'board.css';
      js.src=root+'board.js';
      const load=el=>new Promise((resolve,reject)=>{
        el.onload=resolve;
        el.onerror=reject;
        document.head.append(el);
      });
      boardAssets=Promise.all([load(style),load(js)]).catch(error=>{
        boardAssets=null;
        style.remove();
        js.remove();
        throw error;
      });
    }
    return boardAssets;
  }
  function boardButton() {
    const b=document.createElement('button');
    b.type='button';
    b.className='open-board';
    b.title='Whiteboard';
    b.setAttribute('aria-label','Whiteboard');
    b.innerHTML='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M14 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8"/><path d="m9 15 1-4 8-8a2.1 2.1 0 0 1 3 3l-8 8Z"/></svg><span>Whiteboard</span>';
    b.addEventListener('click',async()=>{
      if(b.hasAttribute('aria-busy')) return;
      let lesson=kind==='reader' && allById.get(activeSection()?.id.slice(1));
      if(kind==='information'){
        const section=byId(b.dataset.prompt) || $$('section[id^="I0"]').findLast(el=>el.getBoundingClientRect().top<innerHeight/3);
        if(section)lesson={id:section.id,title:section.querySelector('h2').textContent};
      }
      const board=lesson ? {id:lesson.id,title:lesson.title} : {id:'blank',title:'Scratch paper'};
      b.setAttribute('aria-busy','true');
      try {
        await loadBoard();
        window.openMathBoard({...board,layout:dockBoard});
      } catch (error) {
        console.error(error);
        alert('The whiteboard could not open. Check your connection and try again.');
      } finally { b.removeAttribute('aria-busy'); }
    });
    return b;
  }
  if(kind!=='reader') $('.recent').before(boardButton());

  // One small, shared menu. Keep legacy route URLs working without route tabs.
  function setPathLinks() {
    const bar=$('.course-bar');
    const suffix=trackSearch(path());
    const link=name=>bar.querySelector('[data-page='+name+']');
    link('home').href=(kind==='home'?'':'../')+'index.html#subjects';
    link('home').textContent='Subjects';
    link('catalog').href=site+'index.html'+(kind==='information'?'#outline':outlineHash());
    link('sources').href=site+'sources.html'+suffix;
    link('readings').href=site+'readings.html'+suffix;
    const labPath=subjectFor(path())?'?path=all':suffix;
    link('order').href=site+'proof-lab.html'+labPath+'#order';
    link('lab').href=site+'proof-lab.html'+(subjectFor(path())?'?path=foundations':suffix);
    for(const tab of $$('.reference-tabs a'))tab.search=suffix;
    if(kind==='lab' || kind==='sources' || kind==='readings'){
      const targets=kind==='lab'?'[data-match],#order a[data-lesson],#card a[href]':'main a[href]';
      for(const a of $$(targets)){
        if(a.origin!==location.origin || a.pathname===location.pathname)continue;
        const id=a.dataset.match || a.dataset.lesson || a.hash.match(/^#(?:L|sources-)(\d+)$/)?.[1];
        const l=allById.get(id);
        const c=chapters.find(c=>a.pathname.endsWith('/'+c.file));
        if(!c)continue;
        const included=l?eligible(l):routes.get(path()).some(l=>l.chapter===c);
        a.search=included?suffix:'?path=all';
      }
      if(kind==='lab')$('nav.side .crs').href=link('catalog').href;
    }
    let page=kind==='reader'?'catalog':kind;
    if(kind==='information')page='home';
    if(kind==='home' || kind==='catalog'){
      if(['#study-guide','#area-demo','#proof-lab','#stochastic-calculus'].includes(location.hash)) page='guide';
      else if(['#models','#starred'].includes(location.hash))page=location.hash.slice(1);
      else page=kind==='catalog' && library?.isOutline()?'catalog':'home';
    }
    bar.querySelectorAll('a[aria-current]').forEach(a=>a.removeAttribute('aria-current'));
    link(page)?.setAttribute('aria-current','page');
  }
  const more=$('.recent');
  function closeMenus(){more.open=false;}
  more.addEventListener('toggle',()=>{if(more.open)refreshRecent();});
  document.addEventListener('click',e=>{
    if(!more.contains(e.target)||e.target.closest('a'))closeMenus();
  });
  document.addEventListener('focusin',e=>{if(!more.contains(e.target))closeMenus();});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && more.open){
      closeMenus();
      more.querySelector('summary').focus({preventScroll:true});
      e.preventDefault();
    }
  });
  if (kind === 'home') {
    const input = $('#rectangles');
    function rectangles() {
      const n = Number(input.value);
      const bars = [];
      let area = 0;
      for (let j=1;j<=n;j++) {
        const height = (j/n)**2;
        area += height/n;
        const r = document.createElementNS('http://www.w3.org/2000/svg','rect');
        r.setAttribute('x',39+410*(j-1)/n);
        r.setAttribute('y',197-182*height);
        r.setAttribute('width',410/n);
        r.setAttribute('height',182*height);
        bars.push(r);
      }
      $('#bars').replaceChildren(...bars);
      $('#rect-count').value = n;
      $('#area-output').textContent = 'Right sum  ' + area.toFixed(4) + '    /    Area  ⅓';
    }
    input.addEventListener('input',rectangles);
    rectangles();
  }

  // The outline is a direct index. Opening a chapter is optional.
  const fold = s => s.normalize('NFKD').replace(/π/g,'pi').replace(/σ/g,'sigma').replace(/λ/g,'lambda').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9\u3400-\u9fff]+/g,' ').trim();
  let catalog = null;
  function createCatalog() {
    const field = $('#filter-lessons');
    const filter=makeLink('','','change-scope');
    $('#outline-content h1').after(filter);
    const groups=$$('.lecs > li').map((row,i)=>{
      const c=chapters[i];
      const heading=row.querySelector('h2 a');
      heading.querySelector('.no').textContent=c.num;
      const entries=[...row.querySelectorAll('a[data-l]')].map(a=>{
        const l=allById.get(a.dataset.l);
        const label=a.querySelector('span');
        label.textContent=l.title;
        const note=document.createElement('small');
        note.textContent=l.covers;
        label.append(note);
        const corpus=fold([c.title,l.title,l.covers,a.dataset.search].join(' '));
        return {a,l,corpus};
      });
      return {row,c,heading,entries};
    });
    // Include guide pages and the information notes in the searchable index.
    // Their own short labels keep original lesson numbers unambiguous.
    for(const topic of subjects){
      const records=topic.groups.flatMap(g=>g.rows).filter(l=>l.url);
      if(!records.length)continue;
      const row=document.createElement('li');
      row.innerHTML='<div><h2><a><span class="no"></span><span></span></a></h2></div><ol></ol>';
      const heading=row.querySelector('h2 a');
      heading.querySelector('.no').textContent=records[0].id[0];
      heading.lastChild.textContent=topic.title;
      const entries=records.map(l=>{
        const li=document.createElement('li');
        const a=makeLink('../'+l.url,'');
        a.dataset.l=l.id;
        a.innerHTML='<b></b><span></span>';
        a.firstChild.textContent=l.id;
        a.lastChild.textContent=l.title;
        if(l.url.includes('.pdf')){
          a.title=l.title+' (PDF)';
          a.setAttribute('aria-label',l.id+' '+a.title);
        }
        li.append(a);
        row.querySelector('ol').append(li);
        return {a,l,corpus:fold([topic.title,l.id,l.title].join(' '))};
      });
      const before=groups.find(g=>+g.c.num===(topic.slug==='information'?5:1));
      before.row.before(row);
      groups.push({row,c:topic,heading,entries});
    }
    const example=$('#integral-example'), models=$('.space-directory');
    const state=()=>({query:field.value,example:example.open,models:models?.open});
    function render(){
      const text=fold(field.value), words=text.split(' ');
      const number=text.match(/^(?:(?:lesson|l|第)\s*)?0*(\d+)\s*课?$/);
      const part=text.match(/^(?:chapter|lecture|第)\s*0*(\d+)\s*章?$/);
      let visible=false;
      filter.href=path()==='all'?'#outline-foundations':'#outline';
      filter.textContent=path()==='all'?'AI lessons':'All lessons';
      $('#outline-content h1').textContent=subjectFor(path())?.title || paths[path()]?.title || 'Lessons';
      for(const {row,c,heading,entries} of groups){
        heading.href=c.key?'../index.html#'+c.key:folderHash(c);
        let found=false;
        for(const {a,l,corpus} of entries) {
          const match=number?+number[1]===+l.id:part?+part[1]===+c.num:words.every(w=>corpus.includes(w));
          const show=match && (l.url?(path()==='all'||path()===c.key):eligible(l));
          a.closest('li').hidden=!show;
          if(!l.url)a.href=lessonUrl(l,path());
          if(show) found=true;
        }
        row.hidden=!found;
        if(found)visible=true;
      }
      $('#matches').textContent=visible?'':'No lessons found. Try another topic or lesson number.';
      example.hidden=!!text;
      if(models) models.hidden=!!text;
    }
    field.addEventListener('input',render);
    field.addEventListener('keydown',e=>{
      if(e.key==='Enter'&&!e.isComposing){
        const matches=$$('.lecs>li:not([hidden]) li:not([hidden])>a[data-l]');
        if(matches.length===1)matches[0].click();
      }
    });
    const restore=s=>{
      field.value=typeof s?.query==='string'?s.query:'';
      example.open=!!s?.example;
      if(models)models.open=!!s?.models;
      render();
    };
    return {state,restore};
  }
  if(kind==='catalog') catalog=createCatalog();


  // Keep the lecture as one continuous document. Explicit jumps add history
  // entries. Reading by scrolling changes the trail and the saved location only.
  const sections = kind==='reader' ? $$('section.lesson').filter(s=>eligible(allById.get(s.id.slice(1)))) : [];
  const linkTo = (l,track) => l.chapter === chapter && track===path() ? '#L'+l.id : lessonUrl(l,track);
  const activeSection = () => sections.findLast(el => el.getBoundingClientRect().top <= Math.max(110,innerHeight*.33));
  const narrow = matchMedia('(max-width:1020px)');
  let activeId = '';
  function lessonArt(lesson) {
    const n = +lesson.id, k = n % 3, ink = 'var(--diagram)', gold = 'var(--highlight)';
    let art = '';
    const line = (d, color = ink, opacity = 1, fill = 0) => {
      art += `<path d="${d}" stroke="${color}" opacity="${opacity}" fill="${color}" fill-opacity="${fill}"/>`;
    };
    const ghost = d => line(d, ink, .3);
    const mark = (x,y,r=3.5,color=gold) => {
      art += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="none"/>`;
    };
    const series = (m,fn) => Array.from({length:m},(_,i)=>fn(i)).join(' ');
    const curve = fn => 'M' + series(41,i=>`${10+3*i},${Math.round(fn(i/40))}`);
    const axis = 'M9 79H131M19 88V12';
    const wave = 'M10 70C39 73 35 20 64 23S97 74 130 38';
    const walk = 'M10 64l8 -10 6 6 8 -21 6 10 7 -6 6 21 4 -7 5 11 8 -23 5 7 6 -26 7 8 5 -14 5 23 6 -8 5 17 8 -23 7 9 8 -16';
    switch (+lesson.chapter.num) {
      case 1:
        if (n === 1) {
          ghost('M10 76H130M22 70V82M64 70V82M89 70V82M118 70V82');
          line('M22 53V31H89V53ZM64 65V43H118V65Z',ink,1,.09);
          line('M64 43H89V53H64Z',gold,1,.4);
          mark(22,76); mark(118,76);
        } else if (n === 2) {
          ghost('M10 50H130');
          [19,44,69,94,119].forEach((x,i)=>{
            const w=[9,5,17,7,4][i];
            line(`M${x-w} 50a${w} ${w} 0 0 1 ${2*w} 0`);
            mark(x,50,2.8);
          });
          ghost('M52 60V68H86V60M14 60V64H24V60M111 60V64H127V60');
        } else if (n === 3) {
          line('M46 50a31 31 0 1 0 62 0a31 31 0 1 0 -62 0M16 50a31 31 0 1 0 62 0a31 31 0 1 0 -62 0',ink,1,.06);
          line('M62 23A31 31 0 0 1 62 77A31 31 0 0 1 62 23Z',gold,1,.23);
          mark(120,27);
        } else if (n === 4) {
          [1,2,4,8].forEach((m,j)=>line(series(m,i=>`M${12+116*i/m} ${28+17*j}v-8h${116/m-4}v8Z`),j===2?gold:ink,1,.12));
        } else if (n === 5) {
          ghost('M18 37h45v39H18ZM54 14h42v42H54ZM88 32h36v51H88ZM53 54h36v30H53Z');
          line('M27 60C24 32 58 50 67 28S91 55 108 48S112 83 78 72S31 92 27 60Z',ink,1,.09);
          mark(68,28); mark(108,48);
        } else if (n === 6) {
          ghost(axis);
          line('M20 79V64H36V39H52V24H68V31H84V52H100V57H116V79Z',ink,.7,.12);
          line(wave,gold);
        } else if (n === 7) {
          ghost(axis);
          [1,2,4,8].forEach((a,i)=>line(curve(t=>75-60*(1-Math.exp(-a*t))),i===3?gold:ink,.35+i*.21));
          mark(10,75);
        } else {
          ghost('M15 58L73 26L126 51L68 83Z');
          for(let i=0;i<5;i++) line(`M${15+i*14} ${62-i*8}l53 25v${-6-i*4}l-53 -25Z`,i===2?gold:ink,.87,.11);
        }
        break;
      case 2: {
        const x=74+9*k;
        ghost('M15 83H129M28 89V12');
        line(`M28 83L${x} 22V83M${x-9} 83v-9h9`);
        line(`M28 83H${x}`,gold);
        mark(x,22); mark(x,83);
        break;
      }
      case 3:
        ghost('M9 50H131');
        [1,3,5].forEach(j=>line(curve(t=>50-28*Math.sin((2+k)*Math.PI*t*j)/j),ink,.35));
        line(curve(t=>50-[1,3,5].reduce((s,j)=>s+28*Math.sin((2+k)*Math.PI*t*j)/j,0)),gold);
        break;
      case 4: {
        const bell=t=>79-60*Math.exp(-(18+8*k)*(t-.5)**2);
        const d=curve(bell);
        line(d+'V79H10Z',ink,.35,.18); line(d);
        line('M10 79H130M70 79V19',ink,.65);
        mark(70,19); mark(70,79);
        break;
      }
      case 5:
        line('M13 50L48 29L84 19L120 10M13 50L48 71L84 81L120 90M48 29L84 50L120 29M48 71L84 50L120 71M48 29L84 19L120 29M48 71L84 81L120 71',ink,.5);
        line(['M13 50L48 29L84 50L120 71','M13 50L48 71L84 50L120 29','M13 50L48 29L84 19L120 29'][k],gold);
        [[13,50],[48,29],[48,71],[84,19],[84,50],[84,81]].forEach(([x,y])=>mark(x,y,3.4,ink));
        mark(120,k?29:71); break;
      case 6:
        line('M33 63L59 30M50 33L59 30L58 39M81 30L107 63M98 60L107 63V54M101 73H39L46 67M39 73L46 79');
        [[26,73],[70,20],[114,73]].forEach(([x,y],i)=>{
          line(`M${x-12} ${y}a12 12 0 1 0 24 0a12 12 0 1 0 -24 0`,i===k?gold:ink,1,.1);
          mark(x,y,3,i===k?gold:ink);
        }); break;
      case 7:
        ghost('M10 64H130M10 20H130');
        line(walk); mark(91,20); mark(130,22); break;
      case 8:
        if(n>=65) {
          line('M33 50a37 37 0 1 0 74 0a37 37 0 1 0 -74 0',ink,1,.06);
          line('M52 18A37 37 0 0 1 100 28',gold);
          line('M60 64l12 -8 -6 -12 12 4 -1 -14 12 -16'); mark(89,18);
        } else {
          ghost(axis);
          line('M10 72H38M38 51H61M61 62H82M82 35H107M107 15H130');
          [[38,51],[61,62],[82,35],[107,15]].forEach(([x,y])=>mark(x,y));
        } break;
      case 9:
        ghost('M10 83H130M10 64L32 39L51 64L79 26L102 35L130 22');
        line('M10 83V64H32V39H51V64H79V26H102V35H130V83Z',ink,.56,.11);
        line(walk,gold); break;
      case 10:
        line('M70 12L108 50L70 88L32 50ZM32 50a38 38 0 1 0 76 0a38 38 0 1 0 -76 0M32 12H108V88H32Z',ink,.72,.04);
        line('M70 50L97 23',gold); mark(97,23); break;
      case 11:
        line('M18 15H122V85H18ZM59 15V85M59 47H122M88 47V85M18 65H59M88 66H122M102 66V85');
        line(['M18 15H59V65H18Z','M59 47H88V85H59Z','M88 47H122V66H88Z'][k],gold,1,.23); break;
      case 12:
        ghost(series(6,i=>`M${20+i*20} 15V85M20 ${15+i*14}H120`));
        line('M20 85V15H120V85ZM20 85Q41 19 120 15',ink,1,.05);
        line(`M${40+20*k} 15V85M20 ${71-14*k}H120`,gold);
        mark(40+20*k,71-14*k,4,ink); break;
      case 13:
        ghost(axis);
        [1,2,4,8].forEach((p,i)=>line(curve(t=>79-63*t**p),i===k+1?gold:ink,.85));
        mark(130,16); break;
      case 14:
        ghost('M10 50H130');
        line('M10 50C28 50 27 9 50 16S64 50 79 50Z',ink,1,.15);
        line('M79 50C95 50 91 86 111 83S119 50 130 50Z',gold,1,.17);
        mark(79,50); break;
      case 15:
        ghost(axis); line(wave);
        line('M24 75L65 11',gold); mark(44,44);
        ghost('M44 44V79H82V44Z'); break;
      case 16:
        ghost('M10 48L50 88M20 12L97 89M45 10L122 87');
        line('M40 50a30 30 0 1 0 60 0a30 30 0 1 0 -60 0',ink,1,.08);
        line('M70 50L91 29M70 8L131 69',gold);
        mark(91,29); mark(70,50,3,ink); break;
    }
    return `<svg aria-hidden="true" viewBox="0 0 140 100" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">${art}</svg>`;
  }

  // Use the same order for the pager and end-of-lesson previews.
  const routeFor = l => !l || eligible(l) ? routes.get(path()) : lessons;
  const arrow = '<svg class="turn-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M4 12H20M13 5l7 7-7 7"/></svg>';
  const bookIcon = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 5h1m4 0h9M3 10h1m4 0h9M3 15h1m4 0h9"/></svg>';
  function destination(current,delta) {
    const order=routeFor(current);
    const target=current ? order[order.indexOf(current)+delta] :
      delta>0 && order.find(l=>l.chapter===chapter);
    if (target) return {
      href:linkTo(target,order===lessons?'all':path()),
      label:(delta<0?'Previous':'Next')+' · Lesson '+target.id,
      title:target.title, illustration:lessonArt(target)
    };
    const overview=current && delta<0;
    return {
      href:overview?'#start':indexUrl(),
      label:overview?'Lecture '+chapter.num:'Directory',
      title:overview?'Chapter overview':subjectFor(path())?.title || paths[path()]?.title || 'Chapters',
      illustration:bookIcon
    };
  }
  function preview(current,delta) {
    const d=destination(current,delta);
    const a=makeLink(d.href,'',delta<0?'lesson-card previous':'lesson-card following');
    const label=document.createElement('small');
    label.textContent=d.label;
    label.insertAdjacentHTML(delta<0?'afterbegin':'beforeend',arrow);
    const title=document.createElement('strong');
    title.textContent=d.title;
    a.append(label,title);
    a.insertAdjacentHTML('beforeend',d.illustration);
    return a;
  }
  function installCards(section) {
    const lesson=allById.get(section.id.slice(1));
    const row=section.querySelector('.path-nav') || document.createElement('nav');
    row.className='path-nav';
    row.setAttribute('aria-label','Lesson '+lesson.id+' navigation');
    row.replaceChildren(preview(lesson,-1),preview(lesson,1));
    section.append(row);
  }
  // The control stays in the sticky toolbar even when the outline is closed.
  // Phones open a temporary menu. Desktop preferences belong to each view.
  function setupContents(trail) {
    const lab=kind==='lab';
    const side=$('nav.side'), list=side.querySelector('details');
    const key='math199-contents-'+kind;
    const button=document.createElement('button');
    button.type='button';
    button.id='contents-toggle';
    side.id='contents-panel';
    side.setAttribute('aria-label',lab?'Proofs':'Chapter contents');
    button.setAttribute('aria-controls',side.id);
    button.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M10 4v16M6 9h1M6 12h1M6 15h1" stroke-linecap="round"/></svg><span>Contents</span>';
    trail.querySelector('.rail').prepend(button);
    let preferred=read(local,key);
    if(typeof preferred!=='boolean') preferred=!lab;
    document.body.classList.add('has-contents');
    function display(open) {
      side.hidden=!open;
      side.parentElement.classList.toggle('contents-closed',!open);
      list.open=open;
      button.setAttribute('aria-expanded',String(open));
      button.title=open?'Hide contents':'Show contents';
      button.setAttribute('aria-label',button.title);
      if(open) {
        const current=side.querySelector('a[aria-current]');
        if(current) {
          const panel=narrow.matches?list:side;
          const y=current.getBoundingClientRect().top-panel.getBoundingClientRect().top;
          if(y<0||y+current.offsetHeight>panel.clientHeight)panel.scrollTop+=y-panel.clientHeight/2;
        }
      }
    }
    function sync() {
      const landing=lab && !$('#start').hidden;
      trail.hidden=landing;
      document.documentElement.classList.toggle('with-trail',!landing);
      display(!landing&&!narrow.matches&&preferred&&!side.parentElement.dataset.board);
      if(lab){
        const title=$('.view:not([hidden]) h2')?.textContent;
        $('#trail-title').textContent=title||'';
      }
    }
    sync();
    narrow.addEventListener('change',sync);
    if(lab) {
      addEventListener('hashchange',sync);
      addEventListener('popstate',sync);
    }
    function keepPlace(change){
      // Keep the paragraph (or interactive proof step) in place after reflow.
      const main=$('.wrap main');
      const blocks=main.querySelectorAll('h1,h2,h3,h4,.fig,.st,p,li,.ln,summary,tr,canvas');
      const ref=Array.from(blocks).find(el=>{
        const r=el.getBoundingClientRect();
        return r.height>0 && r.bottom>90 && r.top<innerHeight;
      });
      const before=ref?.getBoundingClientRect().top;
      const y=scrollY;
      change();
      if(ref && y>0)scrollTo({top:y+ref.getBoundingClientRect().top-before,behavior:'instant'});
      if(!lab)updateTrail();
      queueSave();
    }
    dockBoard=position=>{
      const wrap=side.parentElement;
      keepPlace(()=>{
        if(position)wrap.dataset.board=position;
        else delete wrap.dataset.board;
        sync();
      });
    };
    button.addEventListener('click',()=>{
      const open=side.hidden;
      const closeBoard=$('#math-board [data-tool="close"]');
      if(closeBoard)closeBoard.click();
      if(narrow.matches){display(open);return;}
      keepPlace(()=>display(open));
      preferred=open;
      write(local,key,open);
    });
    document.addEventListener('click',e=>{
      if(!narrow.matches || side.hidden || button.contains(e.target))return;
      if(!side.contains(e.target) || e.target.closest('a'))display(false);
    });
    document.addEventListener('keydown',e=>{
      if(e.key!=='Escape'||e.defaultPrevented||side.hidden)return;
      if(!narrow.matches && !side.contains(e.target) && e.target!==button)return;
      button.focus({preventScroll:true});
      button.click();
    });
    document.addEventListener('focusin',e=>{
      if(narrow.matches&&!side.hidden && !side.contains(e.target) && !trail.contains(e.target))display(false);
    });
    addEventListener('pageshow',e=>{
      if(!e.persisted)return;
      const saved=read(local,key);
      if(typeof saved==='boolean')preferred=saved;
      sync();
    });
  }
  function initProofToolbar(){
    const trail=document.createElement('nav');
    trail.className='trail';
    trail.setAttribute('aria-label','Proof navigation');
    trail.innerHTML='<div class="rail"><a id="proof-index" href="#start">Proof lab</a><span aria-hidden="true">/</span><span id="trail-title"></span></div>';
    $('.wrap').before(trail);
    setupContents(trail);
    const relocate=()=>{
      const board=$('.open-board');
      if(trail.hidden)more.before(board);
      else trail.querySelector('.rail').append(board);
    };
    relocate();
    addEventListener('popstate',relocate);
    addEventListener('hashchange',relocate);
  }
  function updateTrail() {
    const el=activeSection();
    const id=el?.id.slice(1) || '';
    if (id === activeId) return;
    activeId=id;
    const lesson = allById.get(id);
    const label = $('#trail-title');
    label.textContent=lesson?'Lesson '+id+' · '+lesson.title:chapter.title;
    label.title=label.textContent;
    const board=$('.open-board');
    board.title=lesson?'Whiteboard for lesson '+id:'Whiteboard';
    board.setAttribute('aria-label',board.title);
    for (const [a,delta] of [[$('#prev-step'),-1],[$('#next-step'),1]]) {
      const d=destination(lesson,delta);
      a.href=d.href;
      a.dataset.tip=d.label+' · '+d.title;
      a.setAttribute('aria-label',a.dataset.tip);
    }
    for (const a of $$('nav.side a[data-l]')) {
      const target=a.dataset.l;
      if (target===id) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    }
    $('#short-title').textContent=lesson?'Lesson '+id:'Overview';
  }

  function initReader() {
    const intro = $('main header');
    const first = routes.get(path()).find(l=>l.chapter===chapter);
    // A filtered chapter keeps its original numbers and links. References to
    // material outside the chosen route can still open the full chapter.
    if(path()!=='all'){
      $('main > .next')?.remove();
      for(const s of $$('section.lesson'))s.hidden=!sections.includes(s);
      for(const a of $$('nav.side a[data-l], .opening .map a[href^="#L"]')){
        const l=allById.get(a.dataset.l || a.hash.slice(2));
        if(l && !eligible(l))a.closest('li,tr').hidden=true;
      }
      for(const a of $$('main a[href]')) {
        if(a.origin!==location.origin)continue;
        if(a.pathname===location.pathname){
          if(byId(a.hash.slice(1))?.closest('section.lesson[hidden]'))a.search='?path=all';
          continue;
        }
        const target=allById.get(a.hash.match(/^#(?:L|sources-)(\d+)$/)?.[1]);
        if(target && eligible(target) && a.pathname.endsWith('/'+target.chapter.file))a.search=trackSearch(path());
        if(/\/(proof-lab|sources|readings)\.html$/.test(a.pathname))a.search=trackSearch(path());
      }
    }
    const menu = $('nav.side .lt');
    menu.replaceChildren(makeLink('#start',chapter.title));
    const folderUrl='../index.html'+folderHash(chapter);
    const trail=document.createElement('nav');
    trail.className='trail';
    trail.setAttribute('aria-label','Reading position');
    trail.innerHTML='<div class="rail"><a id="chapter-top"></a><span aria-hidden="true">/</span><span id="trail-title"></span><span id="short-title"></span><div class="step-links"><a id="prev-step">'+arrow+'</a><a id="next-step">'+arrow+'</a></div></div>';
    $('.wrap').before(trail);
    const subject=subjectFor(path());
    $('#chapter-top').textContent=subject?'Subject '+subject.num:'Chapter '+chapter.num;
    $('#chapter-top').href=folderUrl;
    $('#chapter-top').title=subject?'Return to '+subject.title:'Open chapter folder';
    $('nav.side .crs').remove();
    const extra=$('nav.side .pn');
    extra.replaceChildren();
    if(subject)extra.prepend(makeLink(indexUrl(),subject.title));
    if(paths[path()])extra.prepend(makeLink(indexUrl(),paths[path()].title));
    if(chapter.lessons.length!==sections.length)extra.append(makeLink(chapter.file+'?path=all','Full chapter'));
    if(!extra.childElementCount)extra.remove();
    $('.step-links').before(boardButton());
    setupContents(trail);
    const actions=document.createElement('div');
    actions.className='actions';
    const jump=makeLink('#L'+first.id,'Start lesson '+first.id,'primary-action');
    actions.append(jump,makeLink('#prerequisites','Prerequisites'));
    intro.append(actions);
    const ai = $$('.opening h2').find(h=>h.textContent.trim()==='Where AI uses this');
    const pre = $$('.opening h2').find(h=>h.textContent.trim()==='Before you start');
    if(pre){
      pre.id='prerequisites';
      if(chapter.lessons.length!==sections.length)pre.textContent='Prerequisites for the full chapter';
    }
    if (ai && pre) {
      const note=document.createElement('details');
      note.className='ai-note';
      const caption=document.createElement('summary');
      caption.textContent=ai.textContent;
      note.append(caption);
      ai.before(note);
      while (ai.nextElementSibling && ai.nextElementSibling!==pre) note.append(ai.nextElementSibling);
      ai.remove();
    }
    for (const section of sections) installCards(section);
    activeId=null;
    updateTrail();
    let frame=0;
    addEventListener('scroll',()=>{frame ||= requestAnimationFrame(()=>{frame=0;updateTrail();});},{passive:true});
    addEventListener('resize',updateTrail);
  }
  if(kind==='reader' && chapter)initReader();
  if(kind==='lab')initProofToolbar();
  const library = (kind==='home'||kind==='catalog') && window.createCourseLibrary ?
    window.createCourseLibrary({chapters,lessons,allById,lessonArt,lessonUrl,makeLink,fold,site,kind,path,read,write,eligible,rootHash,folderHash,paths,pathPicker,subjects}) : null;
  // Persist layout relative to a specific paragraph, so reopening a disclosure
  // or changing viewport size does not move the reader to a different lesson.
  const details = kind==='reader' ? $$('main details') : [];
  const posKey = (p,id) => 'math199-place-v1:'+p+':'+id;
  const folderKey = () => 'math199-outline-v2:'+path();
  const fragment = () => {
    try {return byId(decodeURIComponent(location.hash.slice(1)));} catch {return null;}
  };
  function capture() {
    const state = {y:scrollY,hash:location.hash};
    if (library && !library.isOutline()) state.library=library.state();
    else if (catalog) state.folder=catalog.state();
    if (kind==='sources') state.sources={lecture:$('#lecture').value, query:$('#q').value};
    if (kind==='reader') {
      const section = activeSection();
      state.sourcesAtEnd=true;
      state.open=details.flatMap((item,i)=>item.open?[i]:[]);
      if (section && scrollY>=section.offsetTop-140) {
        state.id=section.id.slice(1);
        const children=[...section.children];
        // At the end of a lesson the exercise above the cards can reflow when
        // its math fonts load. Keep the visible navigation itself in place.
        const cards=section.querySelector('.path-nav');
        const bounds=cards?.getBoundingClientRect();
        const block=bounds && bounds.top<innerHeight*.7 && bounds.bottom>100 ? cards :
          children.findLast(el=>el.getBoundingClientRect().top<=115 && el.getClientRects().length);
        state.block=children.indexOf(block);
        state.top=(block || section).getBoundingClientRect().top;
      }
    }
    const side = $('nav.side');
    if (side && !narrow.matches) state.side=side.scrollTop;
    return state;
  }
  let restoring=true, pending=0, token=0;
  function remember() {
    clearTimeout(pending);
    if (restoring || document.visibilityState==='prerender') return;
    const state=capture();
    try { history.replaceState({...history.state,math199:state},''); } catch { /* May be disabled for file URLs. */ }
    if (state.library && (!location.hash || /^#(all|starred|models|foundations|subject|path-|folder-|foundations-|lecture-)/.test(location.hash))) {
      write(session,library.key(),state);
    } else if (state.folder) write(session,folderKey(),state);
    if (state.id) {
      const track=eligible(allById.get(state.id))?path():'all';
      write(local,posKey(track,state.id),state);
      const entries=visited();
      if (entries[0]?.id!==state.id || entries[0]?.path!==track) {
        write(local,historyKey,[{id:state.id,path:track}, ...entries.filter(v=>v.id!==state.id || v.path!==track)].slice(0,6));
      }
    }
  }
  function queueSave() {
    if (restoring) return;
    clearTimeout(pending);
    pending=setTimeout(remember,120);
  }
  function moveTo(state) {
    const section = state.id && byId('L'+state.id);
    let y=state.y;
    if (section && Number.isFinite(state.top)) {
      const anchor=section.children[state.block] || section;
      y=scrollY+anchor.getBoundingClientRect().top-state.top;
    }
    if (Number.isFinite(y)) scrollTo({top:y,behavior:'instant'});
    if ($('nav.side') && !narrow.matches && Number.isFinite(state.side)) $('nav.side').scrollTop=state.side;
  }
  function position(isArrival) {
    const visit=++token;
    clearTimeout(pending);
    restoring=true;
    const url=new URL(location.href);
    let state=history.state?.math199;
    if (state?.hash!==location.hash) state=null;
    const browsing=library && !library.isOutline();
    let destination=browsing && /^#(lecture-\d+|lectures)$/.test(location.hash) ? null : fragment();
    if (!state && browsing && location.hash && location.hash!=='#topics' && !destination) {
      state=read(session,library.key());
    }
    if (library) library.restore(state?.library);
    if(kind==='home' && location.hash==='#topics'){
      destination=byId('topics');
      if(!state)destination.open=true;
    }
    if (!state && catalog && !browsing && !destination) {
      const previous=read(session,folderKey());
      if (isArrival) state=previous;
      else if (previous) state={folder:previous.folder,y:0};
    }
    if (kind==='sources' && (state || isArrival || location.hash!=='#catalog')) {
      $('#lecture').value=state?.sources?.lecture || '';
      $('#q').value=state?.sources?.query || '';
      $('#q').dispatchEvent(new Event('input'));
    }
    if (kind==='reader' && url.searchParams.get('resume')==='1') {
      const id=url.hash.slice(2);
      if (chapter.lessons.some(l=>l.id===id)) state ||= read(local,posKey(path(),id));
      url.searchParams.delete('resume');
      try { history.replaceState(history.state,'',url); } catch { }
    }
    if (catalog && !browsing) catalog.restore(state?.folder);
    if (browsing && !isArrival && document.activeElement===document.body) library.focusPath();
    // Old bookmarks recorded each reference disclosure as the second block.
    // Translate those indices once so a saved proof still opens at the same line.
    if(kind==='reader' && state && !state.sourcesAtEnd && Array.isArray(state.open)){
      const wasOpen=new Set(state.open);
      const original=[...details];
      for(const section of $$('section.lesson')){
        const refs=section.querySelector('.proof-sources');
        const first=original.findIndex(d=>section.contains(d));
        if(!refs || first<0)continue;
        original.splice(original.indexOf(refs),1);
        original.splice(first,0,refs);
        if('L'+state.id===section.id && state.block>0){
          const end=[...section.children].indexOf(refs);
          if(state.block<=end)state.block=state.block===1?end:state.block-1;
        }
      }
      state.open=details.flatMap((d,i)=>wasOpen.has(original.indexOf(d))?[i]:[]);
      state.sourcesAtEnd=true;
    }
    if (Array.isArray(state?.open)) {
      const expanded=new Set(state.open);
      details.forEach((d,i)=>d.open=expanded.has(i));
    }
    setPathLinks();
    refreshRecent();
    const to=destination;
    if (!state && to) {
      for (let d=to.closest('details'); d; d=d.parentElement.closest('details')) d.open=true;
    }
    // Canvases and video posters occupy real height after the math fonts load.
    // Wait for that layout, but never fight a reader who has already moved.
    const draw=()=>{
      if (visit!==token || !restoring) return;
      if (state) moveTo(state);
      else if (kind==='lab' || ((library || catalog) && !to)) scrollTo({top:0,behavior:'instant'});
      else if (to) to.scrollIntoView({block:'start',behavior:'instant'});
      else if (!location.hash) scrollTo({top:0,behavior:'instant'});
      if (kind==='reader') updateTrail();
    };
    draw();
    (document.fonts?.ready || Promise.resolve()).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if (visit!==token || !restoring) return;
      draw();
      restoring=false;
      remember();
    })));
  }
  if ('scrollRestoration' in history) history.scrollRestoration='manual';
  function userMoved() {
    if (restoring) {restoring=false; queueSave();}
  }
  for (const e of ['pointerdown','keydown','wheel','touchmove']) addEventListener(e,userMoved,{passive:true});
  addEventListener('scroll',queueSave,{passive:true});
  document.addEventListener('toggle',queueSave,true);
  document.addEventListener('input',queueSave);
  document.addEventListener('click',e=>{
    if (e.target.closest('a[href]')) remember();
    else queueSave();
    if (kind==='lab') requestAnimationFrame(setPathLinks);
  },true);
  function saveOnLeave() {
    // A departing document may have already relaid out its figures. Prefer
    // the position saved at the click if the reader hasn't moved since then.
    const last=history.state?.math199;
    if (kind==='reader' && last?.y===scrollY && last.hash===location.hash &&
        last.open?.join()===details.flatMap((d,i)=>d.open?[i]:[]).join()) return;
    remember();
  }
  addEventListener('pagehide',saveOnLeave);
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) saveOnLeave();
  });
  addEventListener('storage',e=>{if(!e.key||e.key===historyKey)refreshRecent();});
  addEventListener('pageshow',e=>{
    refreshRecent();
    if (e.persisted) position(false);
  });
  let address=location.href;
  // Keep short jumps spatially connected. Crossfade long jumps so a reader
  // needn't watch several screens of equations fly by. Leave Back to position().
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('click',e=>{
    if (kind!=='reader' || reducedMotion.matches || e.defaultPrevented || e.button!==0 ||
        e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a=e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.origin!==location.origin || a.pathname!==location.pathname ||
        a.search!==location.search || !/^#(L\d+|start)$/.test(a.hash)) return;
    const target=byId(a.hash.slice(1));
    if (!target || !a.closest('.lesson-card,.step-links,nav.side,.trail,main header,.opening')) return;
    const offset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const distance=target.getBoundingClientRect().top-offset;
    const short=Math.abs(distance)<innerHeight*1.45;
    if (!short && !document.startViewTransition) return;
    e.preventDefault();
    const url=a.href;
    // A second click, a manual scroll, or Back can cancel a turn.
    const turn=++token;
    restoring=true;
    clearTimeout(pending);
    const jump=()=>{
      if (turn!==token || !restoring) return;
      try {
        if (location.href!==url || Math.abs(distance)>1) history.pushState(null,'',url);
        else history.replaceState(null,'',url);
      } catch {
        restoring=false;
        location.assign(url);
        return;
      }
      address=location.href;
      position(false);
      if (!a.closest('.step-links') && (!a.closest('nav.side') || narrow.matches)) {
        const heading=target.querySelector('h2,h1') || target;
        heading.tabIndex=-1;
        heading.focus({preventScroll:true});
      }
    };
    if (short) {
      const initial=scrollY, time=performance.now();
      const frame=now=>{
        if (turn!==token || !restoring) return;
        const t=Math.min(1,Math.max(0,(now-time)/245));
        scrollTo({top:initial+distance*t*t*(3-2*t),behavior:'instant'});
        if (t===1) jump(); else requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    } else {
      document.startViewTransition(jump);
    }
  });


  addEventListener('popstate',()=>{position(false);address=location.href;});
  addEventListener('hashchange',()=>{
    if (location.href!==address) {position(false);address=location.href;}
  });
  position(true);
  address=location.href;
})();
