"""Recalculate selected examples from Math 199 with the Python standard library.

Run with python3 check_examples.py. Inputs are transcribed from the examples.
A numerical comparison can expose a mistake, but cannot prove a theorem.
"""
from fractions import Fraction as F
from itertools import permutations, product
from math import comb, cos, erf, exp, factorial, fsum, isclose, pi, sin, sqrt


def check(label, actual, target, tolerance=1e-10):
    if not isclose(actual, target, abs_tol=tolerance, rel_tol=tolerance):
        raise ValueError(f"{label} gave {actual}, expected {target}")
    print(f"  {label} = {float(actual):.9g}")


def integral(f, a, b, intervals=20000):
    """Composite Simpson rule with an even number of intervals."""
    step = (b - a) / intervals
    interior = fsum((4 if i % 2 else 2) * f(a + i * step)
                    for i in range(1, intervals))
    return (f(a) + interior + f(b)) * step / 3


def exit_stats(start, low, high, p_up):
    """Accumulate exit probabilities and survival tails over a finite corridor."""
    states = {start: 1.0}
    upper = mean = 0.0
    for _ in range(10000):
        survival = sum(states.values())
        if survival < 1e-15:
            return upper, mean
        mean += survival
        next_states = {}
        for i, mass in states.items():
            for j, p in ((i + 1, p_up), (i - 1, 1 - p_up)):
                if j == high:
                    upper += p * mass
                if low < j < high:
                    next_states[j] = next_states.get(j, 0) + p * mass
        states = next_states
    raise RuntimeError("Surviving mass exceeds the chosen tolerance")


def run():
    print("00  Proofs, limits and calculus")
    def error(n):
        return F(3, 4) - sum(F(1, k * (k + 2)) for k in range(1, n + 1))
    check("Last error above 0.01", error(98), F(199, 19800))
    check("First error below 0.01", error(99), F(201, 20200))
    check("Improper integral of x exp(-x)", integral(lambda x: x * exp(-x), 0, 45), 1)

    print("01  Measure and integration")
    # Split each block's mass evenly across the two outcomes for this test.
    weights = [F(1, 6), F(1, 3), F(1, 3), F(1, 6)]
    check("Integral on two blocks", sum(i*(5-i)*p for i,p in enumerate(weights, 1)), F(16, 3))
    for n in (1, 5, 50):
        check(f"Area of spike at n={n}", integral(lambda x: n, 0, 1/n), 1)

    print("M   Measure proofs")
    # Construct the actual surviving intervals, including the mass of each.
    intervals = [(F(0), F(1), F(1))]
    for level in range(1, 9):
        intervals = [(a + j*(b-a)/3, a + (j+1)*(b-a)/3, mass/2)
                     for a, b, mass in intervals for j in (0, 2)]
    check("Cantor length at level eight", sum(b-a for a,b,_ in intervals), F(2,3)**8)
    check("Cantor mass at level eight", sum(w for _,_,w in intervals), 1)
    check("Largest interval mass", max(w for _,_,w in intervals), F(1,256))
    check("Jordan positive mass", integral(lambda x: max(2*x-1, 0), 0, 1), 0.25)
    check("Total variation of signed density", integral(lambda x: abs(2*x-1), 0, 1), 0.5)
    check("Density chain rule", integral(lambda x: 2*x*1.5*x, 0, 1), 1)
    check("Stieltjes integral with a jump", integral(lambda x: x*2*x, 0, 1)+3/2, F(13,6))
    check("Polar integral of unit disk", integral(lambda r: 2*pi*r, 0, 1), pi)
    draws = [sum(i<2 for i in pair) for pair in permutations(range(5),2)]
    avg = F(sum(draws), len(draws))
    check("Hypergeometric variance", sum((x-avg)**2 for x in draws)/len(draws), F(9,25))

    print("02  Linear algebra and Hilbert spaces")
    residual = lambda x: x*x - 1/3
    check("Dot product with constant", integral(residual, -1, 1), 0)
    check("Dot product with x", integral(lambda x: residual(x)*x, -1, 1), 0)
    check("Affine fit squared error", integral(lambda x: residual(x)**2, -1, 1), F(8, 45))
    check("Closest even function error",
          integral(lambda x: ((1+x)**2 - (1+x*x))**2, -1, 1), F(8, 3))

    print("03  Fourier series and transforms")
    offset = lambda x: 0.5 + 2*sin(x)/pi
    error_energy = integral(lambda x: offset(x)**2, -pi, 0)
    error_energy += integral(lambda x: (1-offset(x))**2, 0, pi)
    check("Half-period pulse residual", error_energy, pi/2 - 4/pi)
    for t in (0, 0.5, 1.2):
        got = integral(lambda x: cos(x) + cos(2*x), t-pi/2, t+pi/2) / pi
        check(f"Filtered wave at t={t}", got, 2*cos(t)/pi)
    check("Gibbs excess relative to a unit jump",
          integral(lambda t: sin(t)/t if t else 1, 0, pi)/pi - 0.5, 0.089489872236)

    print("04  Probability and distributions")
    draws = list(permutations(range(5), 2))
    counts = [int(i<2) + int(j<2) for i, j in draws]
    average = F(sum(counts), len(counts))
    check("Expected red count", average, F(4, 5))
    check("Variance of red count", sum((k-average)**2 for k in counts)/len(counts), F(9, 25))
    # Sum over both possible coins instead of replacing the second toss by its marginal.
    for n in (1, 3, 10):
        var = sum(F(1,2)*comb(n,k)*p**k*(1-p)**(n-k)*(F(k,n)-F(1,2))**2
                  for k in range(n+1) for p in (F(1,4), F(3,4)))
        check(f"Hidden coin sample mean variance n={n}", var, F(1,16)+F(3,16*n))

    print("05  Conditional expectation and martingales")
    outcomes = list(product((0,1), repeat=2))
    for first in (0,1):
        matches = [x == y for x, y in outcomes if x == first]
        check(f"Match forecast after {first}", sum(matches)/len(matches), 0.5)
    for i, low, high, p, win, duration in [(0,-1,2,2/3,4/7,15/7), (2,0,5,0.5,2/5,6)]:
        actual, wait = exit_stats(i, low, high, p)
        check(f"Upper exit from {i}", actual, win)
        check(f"Mean wait from {i}", wait, duration)

    print("06  Markov chains, stopping and renewal")
    # Run a walk killed at 0 with a compulsory step from 3 to 2.
    for initial, expected in enumerate((5, 8, 9)):
        a, b, c = (float(initial == j) for j in range(3))
        wait = 0
        for k in range(1000):
            wait += a+b+c
            a, b, c = b/2, a/2+c, b/2
            if k == 2 and initial in (1, 2):
                check(f"Hit by step 3 from {initial+1}", 1-a-b-c, 0.25)
        check(f"Absorption time from {initial+1}", wait, expected)
    working = 1.0
    for _ in range(2):
        working = working*0.75 + (1-working)*0.5
    check("Machine working after two steps", working, 11/16)

    print("07  Random walks and Brownian motion")
    def density(z):
        return exp(-z*z/2)/sqrt(2*pi)
    check("Fourth moment", integral(lambda z: z**4*density(z), -10, 10), 3)
    check("Probability of hitting 1 by time 1",
          integral(lambda t: density(1/sqrt(t))/t**1.5 if t else 0, 0, 1),
          1-erf(1/sqrt(2)))
    # B2 and B5 use two and five independent unit-variance increments.
    coeffs = [1-2/5]*2 + [-2/5]*3
    check("Residual covariance with endpoint", sum(coeffs), 0)
    check("Conditional variance at time 2", sum(c*c for c in coeffs), 6/5)
    check("Drifted probability above 1",
          integral(lambda x: exp(x-0.5)*density(x), 1, 11), 0.5)

    print("08  Jump processes and harmonic functions")
    # Evaluate the compound mixture directly. The count has mean 6.
    def moment(order):
        return fsum(exp(-6)*6**n/factorial(n) * comb(n,k)/2**n * (4*k-n)**order
                    for n in range(60) for k in range(n+1))
    check("Sum of random marks", moment(1), 6)
    check("Variance of random sum", moment(2)-moment(1)**2, 30)
    check("Variance for six fixed marks",
          fsum(comb(6,k)*(4*k-6-6)**2 for k in range(7))/64, 24)
    check("Even count at rate four by time one",
          fsum(exp(-4)*4**k/factorial(k) for k in range(0, 60, 2)), (1+exp(-8))/2)
    check("Disk boundary mode at radius one half",
          integral(lambda v: cos(3*v)*0.75/(2*pi*(1.25-cos(v))), 0, 2*pi), 1/8)
    print("All comparisons passed.")


if __name__ == "__main__":
    run()
