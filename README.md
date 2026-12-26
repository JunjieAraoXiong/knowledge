# Itô Calculus and Stochastic Integration

Presentation materials by **Junjie Xiong** for Math 199, introducing stochastic integration and its connection to mathematical finance.

For the course notes, open the [complete study guide](study-guide/Math-199-Study-Guide.pdf) or [choose a section](study-guide/#sections). The presentation materials are listed below.

## Materials

| Resource | Description |
| --- | --- |
| [Slides](slide.pdf) | Main presentation: quadratic variation, Itô's lemma, stochastic integrals, and geometric Brownian motion |
| [Handout](handout.pdf) | A compact reference for key formulas and results |
| [Full lecture notes](full_lecture_stochastic_calculus.pdf) | Detailed derivations and proofs |
| [Interactive notebook](demo.ipynb) | Python demonstrations with adjustable parameters |

## Topics

- Quadratic variation and the identity `(dB)² = dt`
- Itô's lemma and two approaches to key stochastic-integral derivations
- Itô versus Stratonovich integration
- Geometric Brownian motion and the Itô correction
- Itô isometry

## Notebook demonstrations

1. **Quadratic variation:** choose $n$ intervals and compare the sum of the $n$ squared increments with $T$. The path plot marks $n+1$ points.
2. **Random-walk scaling:** visualize the connection between scaled random walks and Brownian motion
3. **Geometric Brownian motion:** toggle the Itô correction and compare the resulting paths
4. **Stock-data example:** download recent price data and visualize prices and log returns

The first three demos use simulated data. The stock-data example uses `yfinance` and requires an internet connection.

## Run the notebook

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

## Key identities

For standard Brownian motion starting at zero:

- **Quadratic variation:** for deterministic partitions $\Pi$ of $[0,T]$ whose mesh $|\Pi|$ tends to zero, $Q_\Pi=\sum_j(\Delta B_j)^2$ converges to $T$ in $L^2$.
- **Itô's lemma:** `df(B_t) = f′(B_t) dB_t + ½ f″(B_t) dt`
- **Brownian integral:** `∫₀ᵗ B_s dB_s = ½(B_t² - t)`
- **Geometric Brownian motion:** `S_t = S_0 exp((μ - σ²/2)t + σB_t)`

## Why the error can increase in Demo 1

Let $h_j$ be the length of interval $j$ and $|\Pi|=\max_j h_j$. Rounding the sample indices can make the intervals unequal. The expected height of bar $j$ is $h_j$, and $T/n$ is the average interval length. Independence and the Gaussian fourth moment give

$$
\mathbb E[(Q_\Pi-T)^2]=2\sum_j h_j^2\le 2T|\Pi|\to0.
$$

This is a mean over paths. On the displayed path with seed 42 and $T=1$, moving from 15 to 20 intervals changes the sum from $1.050744$ to $0.840244$. The observed error increases even though the mesh gets smaller. See [lecture §10.2](full_lecture_stochastic_calculus.pdf#page=17) for the proof.
