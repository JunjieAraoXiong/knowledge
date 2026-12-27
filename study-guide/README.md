# Math 199 study guide

[**Read the complete guide**](Math-199-Study-Guide.pdf) · [Proof companion](Math-199-Proof-Companion.pdf) · [Measure theory route](#measure-theory-route) · [Reading list](#reading-list) · [Source checks](#source-checks) · [Editable LaTeX](source)

The complete PDF contains 332 pages. The first 172 pages retain their lesson and review numbering. The remaining 160 pages contain proof indexes and 149 pages of derivations and examples.

Start with ordinary algebra. The guide builds from proofs and calculus to Fourier analysis, probability, and random processes. Its 145 lessons include 79 foundation lessons, shown with orange numbers on the section contents pages.

1. For a first pass, work through the sections in order. Try each warm-up before looking at the explanation.
2. For a worksheet, turn to page 3 of the complete guide. The preparation column points to earlier skills. Lesson numbers match across PDFs.
3. To test what you know, try the three problems at each section checkpoint. The final review has eight mixed problems with worked solutions.

The individual PDFs are linked below. Download a PDF to use its internal navigation if the browser preview does not follow the links.

## Sections

| Section PDF | Lessons | Complete guide | Practice |
| --- | --- | --- | --- |
| [00 · Proofs, limits and calculus](sections/00-proofs-and-calculus.pdf) | 1–15 | pp. 4–20 | Read a proof, control an error and evaluate an integral. |
| [01 · Measure and integration](sections/01-measure-and-integration.pdf) | 16–30 | pp. 21–37 | Decide which sets and functions can be measured, then exchange limits safely. |
| [02 · Linear algebra and Hilbert spaces](sections/02-linear-algebra-and-hilbert-spaces.pdf) | 31–47 | pp. 38–56 | Use coordinates and perpendicular errors to find a closest point. |
| [03 · Fourier series and transforms](sections/03-fourier-analysis.pdf) | 48–64 | pp. 57–75 | Recover the frequencies in a signal and predict what a filter will remove. |
| [04 · Probability and distributions](sections/04-probability.pdf) | 65–78 | pp. 76–91 | Build a distribution from an experiment and quantify how two variables depend. |
| [05 · Conditional expectation and martingales](sections/05-conditional-expectation-and-martingales.pdf) | 79–92 | pp. 92–107 | Update a forecast and decide when a fair game can be stopped. |
| [06 · Markov chains, stopping and renewal](sections/06-markov-chains.pdf) | 93–111 | pp. 108–128 | Compute the next state, a first visit and a long-run fraction of time. |
| [07 · Random walks and Brownian motion](sections/07-brownian-motion.pdf) | 112–130 | pp. 129–149 | Pass from a scaled walk to a continuous path, then find a barrier probability. |
| [08 · Jump processes and harmonic functions](sections/08-jumps-and-harmonic-functions.pdf) | 131–145 | pp. 150–166 | Count jumps of different sizes and solve a boundary problem by averaging. |
| [09 · Formula sheets and mixed review](sections/09-mixed-review.pdf) | Review | pp. 167–172 | Use two formula sheets and solve eight problems with worked answers. |

## Measure theory route

The [measure and integration PDF](sections/01-measure-and-integration.pdf) contains the lessons, both proof sequences and the four worked problems on its last page. For a first reading, use the pages below in order. The second column gives pages within that PDF.

| Study target | Pages | Explain without looking |
| --- | --- | --- |
| Lessons 16–30 and the checkpoint | 2–17 | How can a dense set have length zero? Which limit may pass through an integral? |
| P1.1–P1.9 · Construction, extension, completion and regularity | 19–27 | Why does the cutting test produce a measure? Why do Borel and Lebesgue sets differ? |
| P1.10–P1.19 · Simple functions, convergence and approximation | 28–37 | How do monotone convergence, Fatou and dominated convergence fit together? When can Egorov or Lusin help? |
| P1.20–P1.24 · Product measures, Tonelli, Fubini and weighted sums | 38–42 | Where does integrability enter the change of order? |
| PM.1–PM.3 · Pushforwards and Lebesgue–Stieltjes measures | 44–46 | How can the Cantor function have derivative zero almost everywhere and still increase by one? |
| PM.4–PM.8 · Hahn, Jordan, Lebesgue decomposition and Radon–Nikodym | 47–51 | Construct a density, isolate singular mass and compute total variation. Defer the complex case until Lesson 37. |
| PM.9–PM.13 · Maximal averages, differentiation, bounded variation and absolute continuity | 52–56 | Which part of a distribution is lost by taking derivatives? When does integration recover the original function? |
| PM.14 · Vitali convergence | 57 | How can a sequence converge in measure and keep its integral? |
| PM.15–PM.16 · Local inverses and the Jacobian | 58–59 | Why does the determinant measure local volume change? Return here after Lessons 31–35 and 126. |
| PM.17 · Four worked tests | 60 | Try all four before reading the calculations. |

Continue with [Section 02](sections/02-linear-algebra-and-hilbert-spaces.pdf) for Hölder, Minkowski, completeness, density and duality of function spaces. Compare the construction in PM.6 with the projection argument in [P4.5](sections/04-probability.pdf). Then use [P5.1](sections/05-conditional-expectation-and-martingales.pdf) to construct conditional expectation.

For extra exercises use [Axler, Measure, Integration & Real Analysis](https://measure.axler.net/MIRA.pdf), especially 2D–2E, 3A–3B, 4A–4B, 5A–5C, 7A–7B and 9A–9B. Topic selection also draws on [Carnegie Mellon’s graduate measure course](https://www.math.cmu.edu/~gautam/sj/teaching/2020-21/720-measure/index.html) and [Florida’s analysis syllabus](https://math.ufl.edu/qualifying-exam-syllabi/maa-6616-6617-analysis/).

**Further directions.** The guide treats Lebesgue and finite Borel regularity and the Hilbert space representation theorem. Representation of positive functionals on continuous functions by Radon measures, disintegration on general spaces and the full theory of Hausdorff measures remain further courses of study. The dimension arguments here focus on Brownian paths. For those, see [Mörters and Peres, Brownian Motion, Chapter 4](https://www.mi.uni-koeln.de/~moerters/book/book.pdf#page=116).

## Proof companion

Use **Related proof** on a lesson to jump to one starting argument. Select **Proofs** for the whole section. In the complete guide and section PDFs, the lesson numbers above each proof go back to the examples. The [standalone companion](Math-199-Proof-Companion.pdf) uses the same proof labels, with the lessons in the separate guide.

| Group | Complete guide | Companion | Topics |
| --- | --- | --- | --- |
| 0 · Proofs, limits and calculus | pp. 174–184 | pp. 2–12 | Real completeness, compactness, calculus and Taylor remainders. |
| 1 · Measure and integration | pp. 185–209 | pp. 13–37 | Extension, regularity, convergence, products and the order of integration. |
| M · Densities and differentiation | pp. 210–227 | pp. 38–55 | Signed measures, Radon–Nikodym, maximal averages and the fundamental theorem. |
| 2 · Linear algebra and Hilbert spaces | pp. 228–248 | pp. 56–76 | Spectral theorems, function spaces, projection, bases and duality. |
| 3 · Fourier series and transforms | pp. 249–266 | pp. 77–94 | Approximation, Gibbs overshoot, convolution, inversion and Plancherel. |
| 4 · Probability and distributions | pp. 267–272 | pp. 95–100 | Distributions, independence, Borel–Cantelli and a second proof of the density theorem. |
| 5 · Conditional expectation and martingales | pp. 273–280 | pp. 101–108 | Conditional means, optional stopping, maximal inequalities and the strong law. |
| 6 · Markov chains, stopping and renewal | pp. 281–300 | pp. 109–128 | Returns, lattice probabilities, continuous time, renewal limits and queues. |
| 7 · Random walks and Brownian motion | pp. 301–317 | pp. 129–145 | Transform limits, path convergence, roughness, dimension and heat flow. |
| 8 · Jump processes and harmonic functions | pp. 318–332 | pp. 146–160 | Jump laws, stable limits, fractional paths, boundary problems and conformal maps. |

The starting assumptions include the ordered complete real numbers, elementary geometry, induction and ordinary set theory. The choice of representatives in the Vitali example and Zorn’s lemma for arbitrary orthonormal families are explicit inputs. Some theorems are proved in the form needed for a lesson. For instance P6.7 treats the simple lattice walk, P6.16 uses nonarithmetic positive lifetimes with finite mean, P7.5 treats independent identically distributed centered increments of finite variance after normalization, and P8.6 treats symmetric densities with a power tail.


## Source checks

Page 172 of the complete guide and page 6 of the [review](sections/09-mixed-review.pdf) explain five points worth checking against the reference material.

- Countable additivity needs pairwise disjoint sets. Taking the same interval twice shows why. See [Wan, Definition 0.2](https://www.probability.ca/jeff/ftpdir/KejinReport.pdf#page=1).
- A square-integrable variable has a finite second moment. Zero covariance tests orthogonality after centering. See [Wan, Definitions 1.3 and 1.4](https://www.probability.ca/jeff/ftpdir/KejinReport.pdf#page=7).
- In the reflection argument the unconditional upper-tail probability equals the probability of a hit times the conditional upper-tail probability. See [MIT 18.S096, lecture 17, pp. 3–4](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/3b97c6b0c282dd9dc024c4c7ffe3fba8_MIT18_S096F13_lecnote17.pdf#page=4).
- The expected number of cells intersecting the Brownian zero set suggests an exponent. An almost sure dimension result requires a separate argument. See [Igusa, Section 8.3.4](https://people.brandeis.edu/~igusa/Math56F06/Math56a_lectures.pdf#page=80).

Run [check_examples.py](check_examples.py) with Python 3 to recalculate 52 selected values by direct enumeration, numerical integration and other independent calculations. These tests use the standard library. They check particular worked examples. The proofs of the renewal limit and functional central limit theorem are in P6.13–P6.17 and P7.5.

## Reading list

The links point to the authors’ and universities’ PDFs. The codes match the reading lists on the section openers. Page numbers refer to the PDF viewer.

### 00 · Proofs, limits and calculus

- **00a** · [Hammack, Book of Proof](https://richardhammack.github.io/BookOfProof/Main.pdf). Chapters 1, 2, 4–6 and 10 for sets, logic and induction.
- **00b** · [Lebl, Basic Analysis I](https://www.jirka.org/ra/realanal.pdf). Sections 1.2–1.4 and 2.1–2.6 for bounds, limits and series.
- **00c** · [Strang, Calculus](https://ocw.mit.edu/courses/res-18-001-calculus-fall-2023/mitres_18_001_f17_full_book.pdf). Sections 4.1, 5.4–5.7, 7.1, 7.5 and 10.4 for calculus tools.

### 01 · Measure and integration

- **01a** · [Axler, Measure Integration and Real Analysis](https://measure.axler.net/MIRA.pdf). Sections 2A–2E for length, then 3A–3B and 5B for integrals.
- **00b** · [Lebl, Basic Analysis I](https://www.jirka.org/ra/realanal.pdf). Sections 5.1–5.3 and 6.1 for ordinary integrals and uniform limits.

### 02 · Linear algebra and Hilbert spaces

- **00c** · [Strang, Calculus](https://ocw.mit.edu/courses/res-18-001-calculus-fall-2023/mitres_18_001_f17_full_book.pdf). Sections 11.1–11.2 and 11.4 for vectors, projections and systems.
- **02a** · [Axler, Linear Algebra Done Right](https://linear.axler.net/LADR4e.pdf). Sections 2A–2C, 3C, 5A and 6A–6C for bases, maps and least squares.
- **01a** · [Axler, Measure Integration and Real Analysis](https://measure.axler.net/MIRA.pdf). Sections 7A–7B and 8A–8C for function spaces.

### 03 · Fourier series and transforms

- **03a** · [MIT, Fourier Series Using Complex Exponentials](https://ocw.mit.edu/courses/es-1803-differential-equations-spring-2024/mites_1803_s24_fourier_complex.pdf). Pages 1–3 for the complex series and its coefficients.
- **03b** · [MIT, Fourier Transforms and Convolution](https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/ffeff4a86a9d709cc6c394e99124c9bf_fourtran.pdf). Pages 7–10 for the transform and convolution. Check the normalization.
- **01a** · [Axler, Measure Integration and Real Analysis](https://measure.axler.net/MIRA.pdf). Sections 11A–11C for the Fourier basis and transform.

### 04 · Probability and distributions

- **04a** · [MIT, Probability Readings](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_probability.pdf). Pages 3–27 for counting and Bayes, 28–76 for laws and moments, 93–112 for joint laws.
- **01a** · [Axler, Measure Integration and Real Analysis](https://measure.axler.net/MIRA.pdf). Chapter 12 for probability measures.

### 05 · Conditional expectation and martingales

- **05c** · [MIT, Conditional Expectations](https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/c1ab69cb198badcebee42d5880784439_MIT6_436JF18_rec3.pdf). Pages 1–6 for conditional means and the tower property.
- **05a** · [MIT, Martingales I](https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/d734a5f3c245eef581b2937b53d8e6dd_MIT6_436JF18_lec25.pdf). Pages 1–4 for filtrations and examples, 6–9 for stopping.
- **05b** · [MIT, Martingales II](https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/f8ffbc1a27d17d83aaca980fc499d477_MIT6_436JF18_lec26.pdf). Pages 3–5 for stopping conditions, 6–8 for convergence.

### 06 · Markov chains, stopping and renewal

- **06a** · [MIT, Finite-State Markov Chains](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3558b08622765d26c2b0a7d2eeeac885_MIT6_262S11_chap03.pdf). Sections 3.1–3.3 for chains and 3.6 for optimal decisions.
- **06b** · [MIT, Poisson Processes](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf). Sections 2.1–2.3 for Poisson counts and waiting times.
- **06c** · [MIT, Renewal Processes](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/931ffa0940899c27f34b71ad64fd2bb0_MIT6_262S11_chap04.pdf). Sections 4.3–4.4 for renewals and time averages.
- **06d** · [MIT, Continuous-Time Markov Processes](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/39a87732501aeba518cb3cc47e7e3541_MIT6_262S11_chap06.pdf). Sections 6.3 and 6.5–6.6 for rates, birth and death, and reversibility.

### 07 · Random walks and Brownian motion

- **07a** · [MIT, Characteristic Functions and the Central Limit Theorem](https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/20b9ab92704112083d78d0af846ac13f_MIT18_175S14_Lecture15.pdf). Pages 4–6 and 10–11 for characteristic functions and the central limit theorem.
- **07b** · [MIT, Stochastic Processes I](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/f5784e4facf3de690210d17c97358eba_MIT18_S096F13_lecnote5.pdf). Pages 1–3 for walks and first visits, 5–7 for a stopping argument.
- **07c** · [MIT, Brownian Motion and Reflection](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/mit18_642_f24_lec14_1.pdf). Pages 19–32 for scaling, 33–50 for reflection and 69–74 for variation.
- **03b** · [MIT, Fourier Transforms and Convolution](https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/ffeff4a86a9d709cc6c394e99124c9bf_fourtran.pdf). Pages 1–6 for the heat equation and Gaussian smoothing.

### 08 · Jump processes and harmonic functions

- **06b** · [MIT, Poisson Processes](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf). Sections 2.2–2.3 for Poisson counts and splitting by jump type.
- **07a** · [MIT, Characteristic Functions and the Central Limit Theorem](https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/20b9ab92704112083d78d0af846ac13f_MIT18_175S14_Lecture15.pdf). Pages 4–6 for the transform of an independent sum.
- **08a** · [MIT, Harmonic Functions](https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2005/lecture1.pdf). Pages 1–4 for the Laplacian, maximum principle and mean values.

## Building the guide

The [LaTeX source](source/guide.tex) and [cover](source/cover.pdf) are self-contained. From the source directory, run the following command twice with a full TeX Live installation to resolve the page references and links.

    pdflatex -interaction=nonstopmode -halt-on-error guide.tex

The worksheet index follows the available excerpts. A standalone Worksheet 3, the complete Week 9 scan and two earlier lecture drafts were unavailable for direct comparison.
