# Measure Theory

Interactive lectures on measure theory, probability and stochastic calculus, by **Junjie Xiong**.

**[Read the lectures](https://junjiearaoxiong.github.io/measure-theory/)**

## Purpose

This project builds measure theory from first principles and follows it to where it is used: probability, stochastic processes, Itô calculus and the function spaces behind modern machine learning.

It has three aims.

- **Make the arguments clear.** Each lesson defines its terms, then works through the reasoning in short steps.
- **Make the ideas visible.** Each lesson has an interactive figure, so the reader can change a quantity and see what the theorem controls.
- **Connect theory to research.** The later lectures apply the same tools to diffusion models, kernels, optimizers and embeddings.

It is written for students who want a solid foundation in measure-theoretic probability, and for machine learning researchers who want to understand the mathematics their methods rely on.

## Lectures

There are ten lectures with 78 lessons. Each lesson has the text, an interactive figure, exercises and full solutions. The website is the best way to read them, since GitHub shows the HTML files as code.

For a first pass, [AI foundations](https://junjiearaoxiong.github.io/measure-theory/lectures/index.html#foundations) takes you through 31 lessons on integration, Hilbert spaces, probability, conditional expectation and machine learning. Follow the same continuous functions from the [uniform limit proof](https://junjiearaoxiong.github.io/measure-theory/lectures/02-vector-spaces-and-hilbert-geometry.html?path=foundations#banach) to an [interactive comparison of two norms](https://junjiearaoxiong.github.io/measure-theory/lectures/10-lp-and-hilbert-spaces-for-ai.html?path=foundations#ramps). The full course and the shorter route share your progress in this browser.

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

The web pages and the PDFs have the same exercises and solutions. The web pages explain the material in more detail.

## Further material

| Resource | Description |
| --- | --- |
| [Proof lab](https://junjiearaoxiong.github.io/measure-theory/lectures/proof-lab.html) | Eleven key proofs explained line by line, with a study order for the lessons |
| [Study guide](study-guide/Math-199-Study-Guide.pdf) | A separate set of notes that starts from ordinary algebra, with its own lesson numbers ([sections](study-guide/#sections)) |
| [Notes on stochastic calculus](full_lecture_stochastic_calculus.pdf) | Detailed derivations, from random walks to Itô's lemma |
| [Python notebook](demo.ipynb) | Simulations of quadratic variation, random-walk scaling and geometric Brownian motion |

## Running the notebook

The notebook needs Python 3 with JupyterLab, NumPy, Matplotlib and ipywidgets.

```bash
python3 -m pip install jupyterlab numpy matplotlib ipywidgets
python3 -m jupyterlab demo.ipynb
```

Run the setup cell first, then the other cells in order. The last example downloads stock prices. It also needs `yfinance` and an internet connection, and can be skipped.
