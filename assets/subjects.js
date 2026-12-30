// The subject order is independent of the original, permanent lesson IDs.
// Each web range [first, last] reuses the notes and citations.
// A guide or supplement can instead give its own [label, title, destination, optional search terms].
(() => {
  const guide=(section,first,titles)=>titles.map((title,i)=>{
    const id='G'+String(first+i).padStart(2,'0');
    return [id,title,'study-guide/'+section+'.html#'+id,'study guide'];
  });
  const real=(first,...titles)=>guide('00',first,titles);
  const proofs=real(1,'Reading a mathematical claim','Sets and intervals','Three ways to prove a claim','Functions and inverse images','Which sets can we list?');
  const practice=['B01','From Math 55 and CS 70 to Math 104','study-guide/proof-practice.html',
    'math55 cs70 math104 proof practice counterexample strong induction limits epsilon N convergence'];
  const limits=real(6,'Supremum, infimum and compactness','Limits and Cauchy sequences','How to combine limits','When an infinite sum has a value');
  const linear=guide('02',31,[
    'Vectors and simultaneous equations','Span, independence and bases',
    'Linear maps and their matrices','Undoing and repeating a matrix',
    'Eigenvectors and repeated updates','Perpendicular directions and least squares',
    'Complex numbers as plane coordinates'
  ]);
  const info=(n,title)=>['I0'+n,title,'lectures/information-theory.html#I0'+n];
  const hdp=(n,title,terms)=>['H'+n,title,'lectures/high-dimensional-probability.html#H'+n,
    'Roman Vershynin UCI high-dimensional probability HDP lecture '+n+' '+terms];
  const mit='https://math.mit.edu/~kehle/files/Introduction_to_functional_analysis_18_102.pdf#page=';
  // These folders reuse published notes. Planned topics are plain text until a lesson exists.
  const probability=guide('04',65,['Counting equally likely outcomes','Conditional probability and Bayes’ rule',
    'From point masses to densities','Averaging a score and its square']);
  window.studyCourses = [
    {
      slug:'math55',code:'Math 55',title:'Discrete Mathematics',
      notes:[...proofs,practice],
      planned:['Logic and proof writing','Relations and equivalence classes','Counting arguments','Graphs and trees'],
      source:'https://math.berkeley.edu/courses/overview/lowerdivcourses/math55'
    },
    {
      slug:'cs70',code:'CS 70',title:'Discrete Mathematics and Probability Theory',
      notes:[proofs[0],proofs[2],practice,proofs[4],...probability.slice(0,2)],
      planned:['Induction on graphs','Invariants and stable matching','Discrete probability problems'],
      source:'https://www.eecs70.org/'
    },
    {
      slug:'eecs126',code:'EECS 126',title:'Probability and Random Processes',
      notes:[...probability,...guide('04',72,['Covariance and correlation']),...guide('06',98,['Reading a transition matrix'])],
      planned:['Random vectors','Estimation and detection','Markov chains and Poisson processes'],
      source:'https://www2.eecs.berkeley.edu/Courses/EECS126/'
    },
    {
      slug:'eecs127',code:'EECS 127',title:'Optimization Models in Engineering',
      notes:[linear[0],linear[2],linear[5],...guide('02',45,['Closest points and orthogonal projection','Projecting onto a constraint'])],
      planned:['Convex sets and functions','Linear and quadratic programs','Optimality conditions and duality'],
      source:'https://www2.eecs.berkeley.edu/Courses/EECS127/'
    },
    {
      slug:'math104',code:'Math 104',title:'Introduction to Analysis',
      notes:[practice,...limits],
      planned:['Metric spaces and compactness','Continuity and differentiation','Riemann integration','Uniform convergence'],
      source:'https://math.berkeley.edu/~tataru/104.html'
    }
  ];
  window.studySubjects = [
    {
      slug:'real',title:'Real Analysis',art:'10',
      question:'What does it mean to approach a limit?',
      groups:[
        ['Proofs and sets',[...proofs,practice]],
        ['Limits and convergence',limits],
        ['Continuity, derivatives and integration',real(10,'Exponentials, logarithms and angles','Continuity and derivatives','What a derivative tells us','From rectangles to antiderivatives','Integrals and infinite intervals','How small is the error?')]
      ],
      reading:['MIT 18.102 · Topological and metric spaces',mit+'4']
    },
    {
      slug:'linear',title:'Linear Algebra',art:'09',
      question:'How do vectors and transformations describe structure?',
      groups:[
        ['Matrices and transformations',linear],
        ['Vector spaces and inner products',[9,13]]
      ],
      reading:['Study guide · Linear algebra and Hilbert spaces','study-guide/02.html']
    },
    {
      slug:'measure',review:['31', '32'],title:'Measure Theory',art:'01',
      question:'How do we assign size to complicated sets?',
      groups:[
        ['Measure and integration',[1,8]],['Construction and extension',[79,84]],
        ['Product measures and iterated integrals',[85,89]],['Modes of convergence',[90,95]],
        ['Signed measures and decomposition',[96,101]],['Differentiation and absolute continuity',[102,107]]
      ],
      reading:['MIT 18.102 · Measure theory and integration',mit+'24']
    },
    {
      slug:'probability',review:['07', '14', '15'],title:'Probability Theory',art:'26',
      question:'How do we describe uncertainty mathematically?',
      groups:[['Random variables and distributions',[26,31]],['Convergence and conditional expectation',[32,34]]],
      reading:['Stat 110 · Multinomial and Cauchy','https://junjiearaoxiong.github.io/stat110/html/lecture20']
    },
    {
      slug:'information',title:'Information Theory',art:'29',
      question:'How much uncertainty does a prediction remove?',
      groups:[
        ['Measuring uncertainty',[info(1,'Self-information and entropy'),info(2,'Conditional entropy and mutual information')]],
        ['Learning a distribution',[info(3,'KL divergence and cross-entropy'),info(4,'From logits to log loss')]]
      ],
      reading:['Probability · Expectation, variance and sums','lectures/04-probability-and-distributions.html?path=subject-probability#L29']
    },
    {
      slug:'functional',review:['07', '34', '98'],title:'Functional Analysis',art:'15',
      question:'What happens when functions become vectors?',
      groups:[['Hilbert spaces and projection',[14,16]],['Norms and optimization',[74,75]],['Banach spaces, duality and weak convergence',[108,113]]],
      reading:['MIT 18.102 · Duality, Hilbert spaces and operators',mit+'42']
    },
    {
      slug:'harmonic',review:['15', '16'],title:'Harmonic Analysis',art:'17',
      question:'How can we decompose a function into simpler parts?',
      groups:[['Fourier series',[17,19]],['Transforms, convolution and filters',[20,25]]],
      reading:['Study guide · Fourier series and transforms','study-guide/03.html']
    },
    {
      slug:'stochastic',review:['23', '34'],title:'Stochastic Processes',art:'51',
      question:'How does randomness evolve over time?',
      groups:[['Martingales and stopping',[35,39]],['Markov chains and renewal',[40,50]],['Random walks and Brownian motion',[51,59]],['Jumps and harmonic functions',[60,66]],['Optional · Stochastic calculus',[67,73]]],
      reading:['Study guide · Conditional expectation and martingales','study-guide/05.html']
    },
    {
      slug:'ai',review:['15', '31', '34'],title:'Mathematical Foundations of AI',art:'77',
      question:'How do models learn functions from data?',
      groups:[['Losses and optimization',[74,75]],['Kernels, approximation and embeddings',[76,78]]],
      reading:['Information theory · From logits to log loss','lectures/information-theory.html#I04']
    },
    {
      slug:'high-dimensional-probability',title:'High-Dimensional Probability',art:'78',
      question:'Which features of a learned representation would survive a new sample?',
      overview:['Which lectures should I watch? Start with 22 →','lectures/high-dimensional-probability.html#watch-guide'],
      groups:[
        ['Roman Vershynin · Five lectures for embeddings',[
          hdp(15,'Gaussian thin shells and random projections','concentration Johnson Lindenstrauss JL distance dimension reduction'),
          hdp(22,'From covariance to PCA','principal component analysis latent space autoencoder variance eigenvectors'),
          hdp(23,'Estimating covariance from samples','epsilon nets operator norm sample size rank'),
          hdp(24,'When does PCA recover the same direction?','stability perturbation eigengap Davis Kahan eigenvectors'),
          hdp(33,'Effective rank and eigenfaces','dimension spectrum low dimensional data')
        ]],
        ['Related lessons on embeddings',[77,78]]
      ],
      reading:['Vershynin · All 41 lectures and problem sets','https://webapps.math.uci.edu/~rvershyn/teaching/hdp/hdp.html']
    }
  ];
})();
