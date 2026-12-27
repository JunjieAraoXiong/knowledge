# Measure Theory

Math 199 lectures, notes and presentation materials by **Junjie Xiong**. They run from the length of a set to Itô calculus and the function spaces used in AI.

## [Open the website](https://junjiearaoxiong.github.io/measure-theory/)

The website is the best way to read everything here. The figures move, and the lectures, PDFs, slides and study guide are all linked from one page. GitHub shows the HTML files as code, so use the website links below.

| Start here | What it is |
| --- | --- |
| [Home page](https://junjiearaoxiong.github.io/measure-theory/) | Links to everything in this repository |
| [All 78 lessons](https://junjiearaoxiong.github.io/measure-theory/lectures/) | The ten lectures, lesson by lesson |
| [Proof lab](https://junjiearaoxiong.github.io/measure-theory/lectures/proof-lab.html) | A study order for the lessons, and eleven key proofs explained line by line |
| [Study guide](study-guide/Math-199-Study-Guide.pdf) | A separate set of notes that starts from ordinary algebra ([sections](study-guide/#sections)) |
| [Presentation](#presentation-itô-calculus-and-stochastic-integration) | Slides, handout, lecture notes and a Python notebook |

## Lectures

Each lesson has the text, a figure you can move, exercises and solutions.

| | Lecture | Lessons | Interactive | Print |
| --- | --- | --- | --- | --- |
| 1 | Measure and integration | 01 to 08 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/01-measure-and-integration.html) | [PDF](lectures/pdf/lecture-01-measure-and-integration.pdf) |
| 2 | Vector spaces and Hilbert geometry | 09 to 16 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/02-vector-spaces-and-hilbert-geometry.html) | [PDF](lectures/pdf/lecture-02-vector-spaces-and-hilbert-geometry.pdf) |
| 3 | Fourier series and transforms | 17 to 25 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/03-fourier-series-and-transforms.html) | [PDF](lectures/pdf/lecture-03-fourier-series-and-transforms.pdf) |
| 4 | Probability and distributions | 26 to 31 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/04-probability-and-distributions.html) | [PDF](lectures/pdf/lecture-04-probability-and-distributions.pdf) |
| 5 | Conditional expectation and martingales | 32 to 39 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/05-conditional-expectation-and-martingales.html) | [PDF](lectures/pdf/lecture-05-conditional-expectation-and-martingales.pdf) |
| 6 | Markov chains, stopping and renewal | 40 to 50 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/06-markov-chains-stopping-and-renewal.html) | [PDF](lectures/pdf/lecture-06-markov-chains-stopping-and-renewal.pdf) |
| 7 | Random walks and Brownian motion | 51 to 59 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/07-random-walks-and-brownian-motion.html) | [PDF](lectures/pdf/lecture-07-random-walks-and-brownian-motion.pdf) |
| 8 | Jump processes and harmonic functions | 60 to 66 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/08-jump-processes-and-harmonic-functions.html) | [PDF](lectures/pdf/lecture-08-jump-processes-and-harmonic-functions.pdf) |
| 9 | Itô calculus | 67 to 73 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/09-ito-calculus.html) | [PDF](lectures/pdf/lecture-09-ito-calculus.pdf) |
| 10 | Lᵖ and Hilbert spaces for AI | 74 to 78 | [Open](https://junjiearaoxiong.github.io/measure-theory/lectures/10-lp-and-hilbert-spaces-for-ai.html) | [PDF](lectures/pdf/lecture-10-lp-and-hilbert-spaces-for-ai.pdf) |

On the web, each lesson gives the definition first, then the explanation in short steps, and then the pattern to reuse. The PDFs keep the original notes pages. Both have the same exercises and solutions.

The lectures use lesson numbers 01 to 78. The study guide has its own 145 lesson numbers, and the two do not match.

## Presentation: Itô calculus and stochastic integration

An introduction to stochastic integration and its connection to mathematical finance.

### Materials

| Resource | Description |
| --- | --- |
| [Slides](slide.pdf) | Main presentation: quadratic variation, Itô's lemma, stochastic integrals, and geometric Brownian motion |
| [Handout](handout.pdf) | A compact reference for key formulas and results |
| [Full lecture notes](full_lecture_stochastic_calculus.pdf) | Detailed derivations and proofs |
| [Interactive notebook](demo.ipynb) | Python demonstrations with adjustable parameters |

### Topics

- Quadratic variation and the identity `(dB)² = dt`
- Itô's lemma and two approaches to key stochastic-integral derivations
- Itô versus Stratonovich integration
- Geometric Brownian motion and the Itô correction
- Itô isometry

### Notebook demonstrations

1. **Quadratic variation:** choose $n$ intervals and compare the sum of the $n$ squared increments with $T$. The path plot marks $n+1$ points.
2. **Random-walk scaling:** visualize the connection between scaled random walks and Brownian motion
3. **Geometric Brownian motion:** toggle the Itô correction and compare the resulting paths
4. **Stock-data example:** download recent price data and visualize prices and log returns

The first three demos use simulated data. The stock-data example uses `yfinance` and requires an internet connection.

### Run the notebook

Use Python 3 with JupyterLab, NumPy, Matplotlib, and ipywidgets:

```bash
python3 -m pip install jupyterlab numpy matplotlib ipywidgets
python3 -m jupyterlab demo.ipynb
```

Install the optional stock-data dependency before running the final demo:

```bash
python3 -m pip install yfinance
```

Run the setup cell first, then the demonstration cells in order. If you skip `yfinance`, also skip the stock-data section.

### Key identities

For standard Brownian motion starting at zero:

- **Quadratic variation:** for deterministic partitions $\Pi$ of $[0,T]$ whose mesh $|\Pi|$ tends to zero, $Q_\Pi=\sum_j(\Delta B_j)^2$ converges to $T$ in $L^2$.
- **Itô's lemma:** `df(B_t) = f′(B_t) dB_t + ½ f″(B_t) dt`
- **Brownian integral:** `∫₀ᵗ B_s dB_s = ½(B_t² - t)`
- **Geometric Brownian motion:** `S_t = S_0 exp((μ - σ²/2)t + σB_t)`

### Why the error can increase in Demo 1

Let $h_j$ be the length of interval $j$ and $|\Pi|=\max_j h_j$. Rounding the sample indices can make the intervals unequal. The expected height of bar $j$ is $h_j$, and $T/n$ is the average interval length. Independence and the Gaussian fourth moment give

$$
\mathbb E[(Q_\Pi-T)^2]=2\sum_j h_j^2\le 2T|\Pi|\to0.
$$

This is a mean over paths. On the displayed path with seed 42 and $T=1$, moving from 15 to 20 intervals changes the sum from $1.050744$ to $0.840244$. The observed error increases even though the mesh gets smaller. See [lecture §10.2](full_lecture_stochastic_calculus.pdf#page=17) for the proof.
