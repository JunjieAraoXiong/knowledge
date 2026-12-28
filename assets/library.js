'use strict';
// Shared single-click chapter browser. The ordinary HTML directory and all
// lecture links remain available without scripts, including from local files.
window.createCourseLibrary = function({
  chapters, lessons, allById, lessonArt, lessonUrl, makeLink, fold, site, kind, path, read, write, eligible, rootHash, folderHash, paths, pathPicker, subjects
}) {
  const questions = {
  "01": "How little can a cover of a set cost?",
  "02": "How can a dense set have length zero?",
  "03": "Which sets must join once two are in?",
  "04": "When does size pass to a limit of sets?",
  "05": "Which sets cut others at no extra cost?",
  "06": "Why slice the range instead of the domain?",
  "07": "How can area escape while values converge?",
  "08": "What do we gain by summing in another order?",
  "09": "When does the order of two operations matter?",
  "10": "When must a sequence settle down?",
  "11": "What is left after removing one direction?",
  "12": "When does the inequality become an equality?",
  "13": "Can lengths alone tell you the angle?",
  "14": "Where do limits of functions live?",
  "15": "Why is there exactly one closest point?",
  "16": "When do the coefficients hold the whole vector?",
  "17": "Which finite sum of tones is closest to f?",
  "18": "How is the energy of f split among its modes?",
  "19": "What do partial sums do at and beside a jump?",
  "20": "What happens to the tones as the period grows?",
  "21": "Which parts of the integral cancel?",
  "22": "How well can a short recording separate two tones?",
  "23": "What does each time operation do to f̂?",
  "24": "Why does one impulse response determine a filter?",
  "25": "Which tones does an average keep, remove or flip?",
  "26": "Which questions can the recorded information answer?",
  "27": "When does learning A leave the chance of B unchanged?",
  "28": "Does a sequence of events recur forever or stop for good?",
  "29": "How fast does an average settle, and what can stop it?",
  "30": "How much do a mean and a variance say about rare values?",
  "31": "When does one measure have a density with respect to another?",
  "32": "What does a small squared error control?",
  "33": "What is known at time n?",
  "34": "What is the best guess from partial information?",
  "35": "Is the next step fair from every history?",
  "36": "When does stopping keep the mean?",
  "37": "Where does the walk exit, and how long does it take?",
  "38": "How high can a fair path climb?",
  "39": "Which bets rebuild a payoff?",
  "40": "Which starts decay, and which blow up?",
  "41": "When does a chain forget its start?",
  "42": "How long until absorption, and where?",
  "43": "Does the walk return, and how soon?",
  "44": "Will a family die out? Will a walk return?",
  "45": "How do rates become probabilities?",
  "46": "Settle, wander off, or explode?",
  "47": "Take the payoff, or wait?",
  "48": "Why is your gap longer than average?",
  "49": "How long does the server stay busy?",
  "50": "What does the film look like backward?",
  "51": "Which rescaling keeps the randomness?",
  "52": "What does min(s, t) count?",
  "53": "How do you add detail and keep old points?",
  "54": "Why is its length infinite?",
  "55": "How does the endpoint reveal the maximum?",
  "56": "How likely is a zero in a given time window?",
  "57": "Why does fine detail fade first?",
  "58": "When is a return certain?",
  "59": "What does a wrong sampling law cost?",
  "60": "What one function describes the whole process?",
  "61": "How does a path’s weight change with the rate?",
  "62": "When does a sum of tiny jumps have a limit?",
  "63": "What replaces √n when variance is infinite?",
  "64": "What if increments remember each other?",
  "65": "How do exits determine interior values?",
  "66": "How do you sample only the paths that succeed?",
  "67": "What do the squared steps of a path add up to?",
  "68": "Where does the extra drift come from?",
  "69": "What does each step leave out?",
  "70": "Which point of a step should set the height?",
  "71": "How can the mean grow while most paths shrink?",
  "72": "How large is a stochastic integral in mean square?",
  "73": "Which drift carries noise back to data?",
  "74": "Which errors does a loss try hardest to remove?",
  "75": "Steepest in which norm?",
  "76": "When does a small norm control every value?",
  "77": "What do d coordinates keep?",
  "78": "Which angles between latents mean something?",
  "79": "Can two probability laws agree on a few tests and disagree elsewhere?",
  "80": "Can we reach all measurable sets using only increasing and decreasing limits?",
  "81": "How can we assign a cost to sets outside our starting algebra?",
  "82": "When does a covering cost become a countably additive measure?",
  "83": "How can finite windows settle equality on an infinite space?",
  "84": "Which increasing curves are distribution functions?",
  "85": "After we fix one coordinate, what can we still measure?",
  "86": "Can all product sets be measured by adding up their section sizes?",
  "87": "When can we exchange a sum and an integral before knowing either is finite?",
  "88": "What justifies reversing the order when positive and negative values cancel?",
  "89": "If both iterated integrals are finite, must they agree?",
  "90": "How much of the domain still has a large error?",
  "91": "If large errors are rare at each step, can every point still see infinitely many?",
  "92": "Can one starting time work for every point we keep?",
  "93": "How closely can open and compact sets enclose a measurable set?",
  "94": "Can a wildly discontinuous function become continuous on a large compact set?",
  "95": "When does a small chance of a large error give a small average error?",
  "96": "What remains of a measure when some contributions can be negative?",
  "97": "Can we always separate the positive and negative contributions?",
  "98": "How much mass is hidden when opposite signs cancel?",
  "99": "Can two measures put all their mass on separate sets even when their intervals touch?",
  "100": "What remains when a density accounts for only part of a measure?",
  "101": "Can a continuous distribution function rise from zero to one with derivative zero almost everywhere?",
  "102": "How much of a cover survives if overlaps are forbidden?",
  "103": "Where can even one interval have a large average?",
  "104": "Does a shrinking window recover the value at its center?",
  "105": "How can a function travel far and end where it started?",
  "106": "What part of a distribution can a derivative miss?",
  "107": "When does integrating the derivative recover every increment?",
  "108": "How large can the sum of two errors be?",
  "109": "Where does a Cauchy sequence of functions converge?",
  "110": "How can smooth functions approximate a jump?",
  "111": "Must every bounded linear measurement be an integral?",
  "112": "How does a linear test on continuous functions encode a measure?",
  "113": "Can every fixed measurement converge while the norm stays large?"
};
  const keywords = {
  "01": "Definition: Length of an interval 区间的长度 Finitely many intervals Moving beyond intervals Definition: Lebesgue outer measure 勒贝格外测度 Bounding the infimum from both sides Push the cost of a cover down to 2 Exercises",
  "02": "Countable sets 可数集 have outer measure zero Every interval keeps its length Countable subadditivity 可数次可加性 Removing the rational points Find a point that the cover misses Exercises",
  "03": "Definition: σ-algebra σ-代数 What follows from the three rules? Three families that pass A family that fails Change what can be told apart Exercises",
  "04": "Definition: Measure space 测度空间 Monotonicity 单调性: if A⊆B, then μ(A)≤μ(B) Countable subadditivity 可数次可加性: any sets A1​,A2​,… Increasing and decreasing limits Definition: Increasing and decreasing sets 递增与递减的集合列 Find where the decreasing limit breaks Exercises",
  "05": "Definition: Lebesgue measurable set 勒贝格可测集 A first proof of measurability Definition: Completeness 完备性 Why restricting the domain works Definition: Lebesgue measure 勒贝格测度 Why all subsets would be too many Definition: Vitali set 维塔利集 The construction in higher dimensions Definition: Generated and Borel σ-algebras 生成的 σ-代数与博雷尔 σ-代数 Cut a test set and see what the cut costs Exercises",
  "06": "Riemann sums 黎曼和 divide the domain Definition: Riemann integral 黎曼积分 Lebesgue integration measures sets of inputs with given values Definition: Measurable function 可测函数 Definition: Indicator and simple function 示性函数与简单函数 Definition: Lebesgue integral 勒贝格积分 Clip: slice by width or slice by height A function that separates the two definitions When do the two integrals agree? Shuffle the domain Exercises",
  "07": "Definition: Almost everywhere 几乎处处 Monotone convergence theorem 单调收敛定理 Fatou’s lemma 法图引理 Dominated convergence theorem 控制收敛定理 Changing the measure changes the calculation Definition: Integral over a set 集合上的积分 Invent a sequence of boxes and follow its area Exercises",
  "08": "Weights from a second function Definition: Riemann–Stieltjes integral 黎曼–斯蒂尔杰斯积分 Smooth weights and a single jump When may we integrate in either order? The layer-cake identity 层饼表示 Add one region by rows and by levels Exercises",
  "09": "Definition: Group 群 The square’s symmetries: order matters Definition: Group action 群作用 Definition: Homomorphism 同态 The kernel is a normal subgroup Example: wrapping the line around the circle Definition: Vector space 向量空间 Definition: Span and basis 张成空间与基 Swap two moves and see what changes Exercises",
  "10": "Definition: Norm 范数 Definition: Metric 度量 Every norm gives a metric Definition: Discrete metric 离散度量 A metric that comes from no norm The norm is continuous Definition: Cauchy sequence 柯西序列 Every Cauchy sequence is bounded Definition: Complete space and Banach space 完备空间与巴拿赫空间 What makes a sequence Cauchy? Why continuous functions form a Banach space in the supremum norm Drag N until no bad pair is left Exercises",
  "11": "Definition: Inner product 内积 Definition: Length and orthogonality 长度与正交性 Expand the squared length Theorem: Cauchy–Schwarz 柯西–施瓦茨不等式 Theorem: ∥x∥=⟨x,x⟩​ is a norm An example where the inequality is strict Find the multiple of g closest to f Exercises",
  "12": "Definition: Angle 夹角 Why angles make sense in any real dimension A sum and its reciprocals Maximizing a sum of square roots Lower the ceiling until it is flat Exercises",
  "13": "Theorem: the parallelogram law 平行四边形恒等式 Theorem: polarization 极化恒等式, the norm determines the inner product Theorem: the converse for a real norm Turn y and watch the two diagonals Exercises",
  "14": "Definition: Hilbert space 希尔伯特空间 An inner product on continuous functions Continuous functions can converge to a jump Definition: The space L2(X,A,μ) L² 空间 Why this is an inner product Theorem: L2(X,A,μ) is complete Choose one bar per sweep Exercises",
  "15": "Definition: Distance to a set, convex set 到集合的距离、凸集 Theorem: existence and uniqueness Definition: Projection and orthogonal complement 投影与正交补 Theorem: the residual 残差 is perpendicular to the subspace Clip: why no other point is closer Application: the Riesz representation theorem 里斯表示定理 Bend the set until the proof breaks Exercises",
  "16": "Definition: Orthonormal family 标准正交系 Theorem: projection onto finitely many directions Building directions: Gram–Schmidt 格拉姆–施密特正交化 Theorem: the exact error and Bessel’s inequality 贝塞尔不等式 Definition: Orthonormal basis 标准正交基 Theorem: an orthonormal basis rebuilds the vector Definition: Square-summable sequence 平方可和序列 Theorem: every square-summable sequence occurs Choose which coordinates to keep Exercises",
  "17": "Definition: The orthonormal tones 标准正交的指数函数系 Definition: Coefficients and partial sums 系数与部分和 Find the coordinates Does the order of the frequencies matter? Definition: Unordered sum 无序和 Back to the Fourier basis 傅里叶基 Walk to the point under f Exercises",
  "18": "Definition: Real Fourier coefficients 实傅里叶系数 Parseval in real form 帕塞瓦尔恒等式的实形式 The sawtooth 锯齿波 gives the sum of reciprocal squares Folding the sawtooth gives a fourth-power sum When does the approximation work uniformly? Fold the sawtooth at −c Exercises",
  "19": "Definition: Three kinds of convergence 三种收敛 Definition: Dirichlet kernel 狄利克雷核 The Dirichlet kernel gives equal weight to both sides The Riemann–Lebesgue lemma The Gibbs phenomenon 吉布斯现象 occurs beside the jump Averaging removes the overshoot Definition: Fejér means 费耶尔平均 Slide the window over the jump Exercises",
  "20": "The frequencies crowd together Where the factor of 2π comes from Definition: Fourier transform, unitary convention 傅里叶变换（酉约定） When do these integrals work? Plancherel’s theorem 普朗歇尔定理 Definition: Transform in mean square 均方意义下的变换 Push the copies away Exercises",
  "21": "Definition: Cosine and sine parts 余弦部分与正弦部分 Fold the negative half Parity theorem 奇偶性定理 A switch stays on for 2π units of time Read the shape of the spectrum Break the symmetry of the pulse Exercises",
  "22": "Compute the spectrum 频谱 Why the two lobes spread out Definition: Spectral leakage 频谱泄漏 Listen until you hear two tones Exercises",
  "23": "Definition: Schwartz function 速降函数（施瓦茨函数） Linearity, translation and dilation 线性、平移与伸缩 Trade a power for a derivative Trade a derivative for a power Use it on an equation Delay the pulse and watch the arrows turn Exercises",
  "24": "Definition: Shift and time invariance 平移与时不变性 From power series to discrete signals Definition: Cauchy product and convolution 柯西乘积与卷积 Definition: Impulse response 冲激响应 One test determines the filter A filter with a finite time window Definition: Causal and stable 因果性与稳定性 A continuous converse Predict a filter from one test Exercises",
  "25": "Convolution becomes multiplication The same rule on a computer Definition: Discrete transform and circular convolution 离散变换与循环卷积 Two rectangular pulses make a triangle Which tones does a moving average remove? Definition: Moving average and frequency response 滑动平均与频率响应 Smooth averaging kernels Definition: Mollifier 磨光核 Size a window to remove a hum Exercises",
  "26": "Definition: Probability space 概率空间 Two ways to assign probability Which events do we use on the real line? Definition: Borel sets 博雷尔集 How does an observation turn into an event? Definition: Random variable 随机变量 What if we observe only parity? Definition: Indicator 示性函数 Several observations Definition: Random vector, process, path 随机向量、随机过程、路径 Claims that may fail with probability zero Definition: Almost surely 几乎必然 Sweep the threshold and test every question Exercises",
  "27": "Definition: Independent events 独立事件 2(a) Does the fourth toss depend on the first three? 2(c) Complement either event 2(d) Split both halves of the unit interval Move one column’s level and watch the other Exercises",
  "28": "Definition: Infinitely often 无穷多次发生 Definition: Eventually always 最终总发生 2(b) A finite sum gives finitely many occurrences almost surely A divergent sum with independent events Definition: Mutual independence 相互独立 Two ways a product argument can fail Start looking later and see which runs still have hits ahead Exercises",
  "29": "3(a) How does an integral generalize an arithmetic mean? Definition: Expectation 期望 A link to Fourier analysis Definition: Characteristic function 特征函数 3(b) Why square the deviation? Definition: Variance and standard deviation 方差与标准差 3(c) Derive the second-moment formula What changes when we add observations? Definition: Covariance 协方差 Average more observations and see what remains Exercises",
  "30": "3(d) Prove Markov’s inequality 马尔可夫不等式 3(e) Derive Chebyshev’s inequality 切比雪夫不等式 3(f) Why do separate transformations preserve independence? Definition: Independent random variables 独立随机变量 Why the product expectation factors Choose the function that lies above the event Exercises",
  "31": "Push probability from outcomes to values Definition: Law 分布 Definition: Distribution function 分布函数 Compute an expectation on the value space When can we integrate against a density? Definition: Absolute continuity 绝对连续 Definition: σ-finite σ-有限 Changing the sampling law Definition: Probability density 概率密度 Build a law from a density Same law, different variables Definition: Identically distributed, i.i.d. 同分布、独立同分布 Shrink a window and divide its mass by its size Exercises",
  "32": "Definition: Convergence in mean square 均方收敛 Definition: Convergence in probability 依概率收敛 Three consequences Theorem: a weak law of large numbers 弱大数定律 The full statement: the strong law 强大数定律 Fit a box under the squared error Exercises",
  "33": "Definition: Atoms 原子 Two coin tosses, one stage at a time Definition: Filtration, adapted, natural filtration σ-代数流、适应过程、自然 σ-代数流 Theorem: adapted means containing the history Two ways the fields can differ Build an event and find when it is decided Exercises",
  "34": "Definition: Conditional expectation 条件期望 Compute by averaging within each block What if the observation has probability zero? Three rules with different hypotheses The Hilbert space connection Bend the guess until nothing is left to remove Exercises",
  "35": "Definition: Martingale 鞅 Definition: Submartingale and supermartingale 下鞅与上鞅 Theorem: forecasts of one fixed quantity Two martingales from a fair walk A multiplicative version A martingale that learns from its own draws Break the urn’s rule and test every node Exercises",
  "36": "Definition: Stopping time 停时 Theorem: optional stopping 可选停止定理, the bounded version What lets us send the deadline to infinity? Why doubling looks like a guaranteed profit Tune the betting system until fairness breaks Exercises",
  "37": "Definition: Exit time 首出时 Theorem First justify stopping The first martingale locates the exit The second martingale measures elapsed time Three cases Let the walk run until it exits Exercises",
  "38": "Definition: Upcrossing 上穿 Definition: Uniform integrability 一致可积 Theorem: martingale convergence 鞅收敛定理 Theorem: square-integrable differences are orthogonal Theorem: maximal inequality 极大不等式 Keep watching and count the false alarms Exercises",
  "39": "Definition: Predictable 可料（可预测） Theorem: every martingale is a sum of bets A two-toss contract Change the weights to match a price Set a payoff and rebuild it from bets Exercises",
  "40": "A second-order equation An equation becomes a matrix The same technique for sequences A different tool: a conserved total (the SIR model) Find the starts whose solution decays Exercises",
  "41": "Definition: Time-homogeneous Markov chain 时齐马尔可夫链 Three ways to use the matrix Definition: Classes 互通类 Definition: Stationary law 平稳分布 A walk between two different walls Invariance, return times and periodicity Definition: Period 周期 Theorem: finite irreducible chains Change the chance to pause and watch the start fade Exercises",
  "42": "Definition: Substochastic matrix 次随机矩阵 Theorem: the inverse that adds up all times Three questions, one inverse How long until the walk reaches zero? Leontief’s production model 列昂惕夫投入产出模型 Add up the visits one step at a time Exercises",
  "43": "Definition: Return time and classification 返回时间与分类 Theorem: recurrence 常返性 is a divergent sum A partially reflecting wall Distinguishing the recurrent cases A check on the direction of the ratio Find the smallest solution by shooting for it Exercises",
  "44": "Definition: Galton–Watson process 高尔顿–沃森过程 Theorem: extinction 灭绝 is the smallest fixed point 最小不动点 When is extinction certain? Why the dimension changes the answer Move the curve, then breed the families Exercises",
  "45": "Definition: Poisson process 泊松过程 From event counts to waiting times Definition: Generator 生成元 The generator records rates Uniformization 一致化: one clock for all states A two-state calculation without diagonalizing Speed up the clock and see what stays Exercises",
  "46": "Definition: Birth and death chain 生灭过程 Definition: Explosion 爆炸 Can equilibrium mass add up to one? Will the chain reach zero? Can infinitely many jumps occur in finite time? Drag one chain across the map of all chains Exercises",
  "47": "Definition: Stopping time 停时 Compare taking the payoff with keeping the choice Definition: Value and superharmonic functions 价值函数与上调和函数 Theorem: the optimal rule The die game What changes the rule? Raise the payoffs under the value string Exercises",
  "48": "Definition: Renewal process 更新过程 Definition: Nonarithmetic lifetime 非格点（非算术）寿命 Two meanings of a renewal rate Knowing the current age changes the question Definition: Age and residual life 年龄与剩余寿命 What an observer sees How long is the observed cycle? Be the visitor, then send many Exercises",
  "49": "From exponential to gamma Definition: Convolution 卷积 Definition: Gamma density 伽马密度 Definition: M/G/1 queue M/G/1 排队 How long does one busy period 忙期 last? What fraction of time is the server idle? Move arrivals and watch the family rewire Exercises",
  "50": "Definition: Reversed chain and reversibility 时间反转链与可逆性 Why this is the backward chain Stationary motion can still have a direction Orthogonality and rates of convergence Gibbs sampling 吉布斯采样 on a finite lattice Definition: Gibbs law 吉布斯分布 Play the film both ways and count the laps Exercises",
  "51": "Definition: Rescaled walk 重标度的随机游走 Why the square root? Definition: Characteristic function 特征函数 Definition: Convergence in distribution 依分布收敛 The central limit theorem 中心极限定理 through Fourier analysis What changes when we keep the whole path? A different limit for rare successes Find the power that keeps the walk in view Exercises",
  "52": "Definition: Standard Brownian motion 标准布朗运动 Definition: Gaussian process 高斯过程 Recover the one-time and two-time laws Construct a Gaussian vector Three viewpoints on the same process Drag two intervals and watch them share noise Exercises",
  "53": "A midpoint is an average plus fresh noise Refine level by level Why a limit path exists Pull a midpoint and see what stays fixed Exercises",
  "54": "Definition: Two sums over a partition 划分上的两个和 Definition: Total and quadratic variation 全变差与二次变差 The smooth benchmark The Gaussian calculation Lévy’s characterization 莱维刻画定理 A fixed point versus every point Refine a partition and compare two sums Exercises",
  "55": "Definition: Hitting time and running maximum 首达时与运行最大值 Pair the paths that touch the barrier The hit is certain yet the average wait is infinite Two barriers Move the barrier and pair the paths Exercises",
  "56": "Turn reflection into an angle How large is the zero set 零点集? The long-time limit Time inversion 时间反演 Slide a time window and look for zeros Exercises",
  "57": "Definition: Normal weight and moving average 正态权重与滑动平均 Differentiate the kernel Test one frequency The generator in several dimensions Definition: Generator 生成元 Move an averaging window over a wave Exercises",
  "58": "Definition: The two-sphere problem 两球面问题 Definition: Harmonic function 调和函数 Solve the boundary problem Send the outer sphere away A point is a different target Push the wall away in dimension 1, 2, 3 or 4 Exercises",
  "59": "One step of a walk Definition: Change of weights 权重变换（测度变换） Weight a finite experiment Complete a square to shift a normal What does the weight change? Pull the drift line and keep the paths Exercises",
  "60": "Definition: Lévy process 莱维过程 Definition: Jump 跳跃 What can a one-unit increment look like? Definition: Infinitely divisible 无穷可分 Fourier analysis turns time into a multiplier Definition: Characteristic exponent 特征指数 Example: a Poisson count The generator on a single frequency Definition: Generator 生成元 Turn the frequency and see what shows Exercises",
  "61": "Definition: Compound Poisson process 复合泊松过程 Condition on the number of events Mean and variance Which paths get more weight at a higher rate? An example with numbers Move the events, then change how many there are Exercises",
  "62": "Definition: Lévy measure 莱维测度 First try adding jump sizes directly Example: the gamma process 伽马过程 When absolute summability fails The Lévy–Khintchine formula 莱维–辛钦公式 Lower the cutoff and admit the small jumps Exercises",
  "63": "Definition: Symmetric α-stable 对称 α-稳定分布 An identity in distribution 同分布 Where the exponent comes from A one-sided example A Brownian example with a Cauchy distribution Other heavy tails 重尾 Find the power of n that keeps a sum in place Exercises",
  "64": "Definition: Fractional Brownian motion 分数布朗运动 Everything comes from the covariance Can one increment predict the next? Simulate two steps Simulate a path on a grid Drag the past and watch the forecast Exercises",
  "65": "Definition: Harmonic function 调和函数 Why averages detect the Laplacian 拉普拉斯算子 The Dirichlet problem Definition: Dirichlet problem 狄利克雷问题 Definition: Harmonic measure 调和测度 Definition: Regular boundary 正则边界 A Fourier mode on the disk Drag the start and send out 2000 walkers Exercises",
  "66": "Doob’s transform by a harmonic function Definition: Doob’s transform 杜布变换 Example: the fair walk The same conditioning for Brownian motion Time changes and the plane Definition: Time change 时间变换 Find the guide that gives the right successes Exercises",
  "67": "Definition: Quadratic variation 二次变差 Theorem: the limit is T Proof Interpretation One path Find the power that survives refinement Exercises",
  "68": "Theorem: Itô’s lemma 伊藤引理 Definition: Itô correction 伊藤修正项 Compare with ordinary calculus Box calculus rules 伊藤乘法规则 Where the extra term comes from Watch curvature move the mean Exercises",
  "69": "Setting up the integral Definition: Itô integral of f(B) f(B) 的伊藤积分 The key example Method 1: Itô’s lemma Method 2: Riemann sums 黎曼和 Classical and Itô answers Draw a path and count the triangles Exercises",
  "70": "Definition: Stratonovich integral 斯特拉托诺维奇积分 Theorem: the midpoint value Why the evaluation point matters Itô and Stratonovich side by side Why finance uses Itô Choose where the height is read Exercises",
  "71": "Definition: Geometric Brownian motion 几何布朗运动 Theorem: a solution Derivation Why it matters Cut the outcomes and see who carries the mean Exercises",
  "72": "Definition: Adapted process 适应过程 Theorem: Itô isometry 伊藤等距 Checking the key integral Inspect one product, then let the heights peek Exercises",
  "73": "Add noise until the data are forgotten Definition: Forward process 前向过程 Theorem: the Fokker–Planck equation 福克–普朗克方程 Run the clock backward Definition: Score and reverse drift 得分函数与反向漂移 Learn the score by predicting noise Run time backward and tune the sampler Exercises",
  "74": "Definition: p-norm and Lp p-范数与 Lᵖ 空间 Can the limit of continuous functions have a jump? On a probability space, larger p listens to larger values On coordinates the order reverses The best constant depends on p With an input Balance the pulls on c Exercises",
  "75": "Hölder’s inequality 赫尔德不等式 Dual norms and the steepest step 最速下降步 Definition: Dual norm 对偶范数 Four norms, four steps Definition: Spectral norm 谱范数 Why the spectral row holds Optimizers 优化器 in this table Find the steepest step yourself Exercises",
  "76": "When evaluation is continuous Definition: Reproducing kernel Hilbert space 再生核希尔伯特空间 Definition: Kernel 核函数 A space where you can compute everything Infinitely many unknowns become n The same answer from a Gaussian process Squeeze a spike, then pull a loose curve tight Exercises",
  "77": "A table of pairs is an operator Definition: Density ratio and its operator 密度比及其算子 The best d coordinates A contrastive loss finds them Definition: Spectral contrastive loss 谱对比损失 Train an embedding and see what it keeps Exercises",
  "78": "Every choice gives a Hilbert space Definition: Inner product given by M 由 M 给出的内积 The outputs do not choose for you What can break the tie What many dimensions add What infinite dimensions take away Choose the angles, keep the outputs Exercises",
  "79": "Definition: π-system π 系统 Definition: λ-system λ 系统 The π–λ theorem Apply the theorem to agreement Keep the margins and change the overlap Exercises",
  "80": "Definition: Algebra of sets 集合代数 Definition: Monotone class 单调类 Monotone class theorem for sets A use for both directions Approach one endpoint with dyadic cells Exercises",
  "81": "Definition: Premeasure 预测度 Definition: Outer measure 外测度 The covering construction What can go wrong with finite additivity? Pay once for each point of a cover Exercises",
  "82": "Definition: Carathéodory measurable set 卡拉泰奥多里可测集 Extension theorem Split a block that must be bought whole Exercises",
  "83": "Definition: Sigma-finite premeasure σ 有限性 Uniqueness under sigma-finiteness Why the cover must be in the algebra Watch infinite interval masses hide an atom Exercises",
  "84": "Definition: Lebesgue–Stieltjes measure 勒贝格–斯蒂尔杰斯测度 Construct the measure Return to probability Decide which endpoint keeps the jump Exercises",
  "85": "Definition: Product σ-algebra 乘积 σ-代数 and sections 截面 Why every section is measurable Why the converse fails Read a vertical or horizontal section Exercises",
  "86": "Definition: Product measure 乘积测度 The section size is measurable Construct the measure and prove uniqueness Add up a weighted grid Exercises",
  "87": "Definition: Iterated integral 累次积分 Tonelli’s theorem 托内利定理 Counting measure turns one integral into a sum Watch the integrals of partial sums Exercises",
  "88": "Definition: Absolute integrability 绝对可积性 Fubini’s theorem 富比尼定理 Calculate the cost of cancellation See what cancels on a single section Exercises",
  "89": "Definition: Rectangular partial sum 矩形部分和 Two finite answers from the same array A different failure with a nonnegative function Move the edge of a finite sum Exercises",
  "90": "Definition: Convergence in measure 依测度收敛 Two ways to lose sight of a peak When does another kind of convergence suffice? Measure the width above a cutoff Exercises",
  "91": "Definition: The typewriter sequence 打字机序列 How to select a subsequence 子列 A converse on finite spaces Follow one point through six levels Exercises",
  "92": "Definition: Almost uniform convergence 几乎一致收敛 Egorov’s theorem 叶戈罗夫定理 What goes wrong on the line? Trade a little length for a common time Exercises",
  "93": "Definition: Inner and outer regularity 内正则性与外正则性 Sandwich a set of finite measure Finite Borel measures on the line Compare the two approximation errors Exercises",
  "94": "Definition: Continuity on a restriction 限制函数的连续性 Lusin’s theorem 卢津定理 Remove the jumps of a staircase Exercises",
  "95": "Definition: Uniform integrability 一致可积性 Vitali’s convergence theorem 维塔利收敛定理 A quick sufficient condition Find the largest tail over all rectangles Exercises",
  "96": "Definition: Finite signed measure 有限符号测度 A signed density Why all values have a common bound Select entries in a signed account Exercises",
  "97": "Definition: Positive and negative sets 正集与负集 Find a set of minimum value The cost of a misplaced cut Place the cut and test each side Exercises",
  "98": "Definition: Jordan decomposition 若尔当分解 Why these are the smallest possible parts Recover the variation using only net values Refine the accounting periods Exercises",
  "99": "Definition: Absolute continuity 绝对连续 and mutual singularity 互相奇异 From null sets to small sets Recognizing singularity from densities Slide one uniform law past another Exercises",
  "100": "Definition: Lebesgue decomposition 勒贝格分解 Existence and uniqueness The reference measure changes the answer Change the reference under one law Exercises",
  "101": "Definition: Singular continuous law 奇异连续分布 Build the set and its probability law together What a finite stage can show Keep the mass while removing length Exercises",
  "102": "Definition: Dilation of an interval 区间的放大 A finite covering lemma From a finite list to a compact set How far can an overlap reach? Exercises",
  "103": "Definition: Hardy–Littlewood maximal function 哈代–利特尔伍德极大函数 A weak type estimate Why the estimate is called weak A strong estimate for 1<p<∞ An indicator seen from a distance Exercises",
  "104": "Definition: Lebesgue point 勒贝格点 Lebesgue differentiation theorem Differentiate an integral Slide an interval across a jump Exercises",
  "105": "Definition: Bounded variation 有界变差 Variation adds across a cut Jordan decomposition of a function When increments define a measure Count the reversals a partition sees Exercises",
  "106": "Definition: Local density 局部密度 A singular measure has density zero almost everywhere Differentiate a cumulative function Even a continuous distribution can lose all its mass A sliding window around one atom Exercises",
  "107": "Definition: Absolute continuity 绝对连续性 The fundamental theorem for Lebesgue integrals Test absolute continuity on Cantor intervals Exercises",
  "108": "Definition: The Lp norm 勒贝格空间的范数 Minkowski’s inequality A test on two coordinates Change the angle and the norm Exercises",
  "109": "Definition: Banach space 巴拿赫空间 Riesz–Fischer theorem The endpoint p=∞ Pay for a tail one increment at a time Exercises",
  "110": "Definition: Dense subset 稠密子集 First reduce to simple functions Now work with Lebesgue measure on Rd Narrow the two transition strips Exercises",
  "111": "Definition: Continuous dual 连续对偶空间 Duality for 1≤p<∞ Find a unit input attaining the bound Exercises",
  "112": "Definition: Norm-preserving extension 保范延拓 Real Hahn–Banach theorem Riesz–Markov representation on [0,1] How many extensions keep the norm? Exercises",
  "113": "Definition: Weak convergence 弱收敛 Definition: Weak-star convergence 弱星收敛 Weak convergence can miss a unit vector Weak-star convergence can miss an endpoint Why the endpoint matters Watch a fixed weight lose a peak Exercises"
};
  const models = [
  {
    "id": "08",
    "href": "01-measure-and-integration.html#space-08",
    "title": "Two ways to slice the same volume"
  },
  {
    "id": "15",
    "href": "02-vector-spaces-and-hilbert-geometry.html#space-15",
    "title": "Why does moving sideways cost extra?"
  },
  {
    "id": "17",
    "href": "03-fourier-series-and-transforms.html#space-17",
    "title": "How steep is the error near the best fit?"
  },
  {
    "id": "34",
    "href": "05-conditional-expectation-and-martingales.html#space-34",
    "title": "From a slice to a conditional density"
  },
  {
    "id": "52",
    "href": "07-random-walks-and-brownian-motion.html#space-52",
    "title": "Where does the crease come from?"
  },
  {
    "id": "57",
    "href": "07-random-walks-and-brownian-motion.html#space-57",
    "title": "Which wave survives the heat flow?"
  },
  {
    "id": "74",
    "href": "10-lp-and-hilbert-spaces-for-ai.html#space-74",
    "title": "How a unit ball changes with the norm"
  },
  {
    "id": "88",
    "href": "12-product-measures-and-iterated-integration.html#space-88",
    "title": "What disappears when the signs cancel?"
  }
];
  const home = kind==='home';
  const base = site;
  const localUrl=url=>/^(https?:|#)/.test(url)?url:(home?'':'../')+url;
  const onShelf=()=>location.hash==='#subjects' || home && !location.hash;
  let subject;

  const mount = document.querySelector('#main-content');
  const shell = document.createElement('section');
  shell.className='library-shell'+(home?' rail':'');
  shell.setAttribute('aria-label','Notes library');
  const $ = sel=>shell.querySelector(sel);
  const $$ = sel=>[...shell.querySelectorAll(sel)];
  const icons={
    folder:'M3 6q0-2 2-2h5l2.5 3H19q2 0 2 2v9q0 2-2 2H5q-2 0-2-2ZM3 10h18',
    star:'M12 3l2.8 5.6 6.2.9-4.5 4.4 1 6.1-5.5-2.9L6.5 20l1-6.1L3 9.5l6.2-.9Z',
    route:'M6 16V8m0 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5Zm0 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5ZM18 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5ZM6 15c0-5 12 0 12-7',
    grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',
    up:'M5 11l7-7 7 7M12 4v16',
    arrow:'M4 12h16m-6-6 6 6-6 6', chevron:'M9 6l6 6-6 6',
    magnify:'M18 10.5a7.5 7.5 0 1 0-15 0 7.5 7.5 0 0 0 15 0ZM16 16l5 5',
    document:'M5 3h9l5 5v13H5zM13 3v6h6M9 13h6M9 17h4',
    book:'M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1ZM12 6v14',
    proof:'M9 3h6M10 3v6L4 19q-1 2 1 2h14q2 0 1-2L14 9V3M7 14h10',
    cube:'M12 2l9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10',
    close:'M6 6l12 12M6 18 18 6'
  };
  const icon = name=>'<svg class="lib-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
  function part(tag,cls,content) {
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    if(content) el.textContent=content;
    return el;
  }
  function folderArt(c) {
    const id = `lecture-folder-${c.num}-${folderArt.seq = (folderArt.seq || 0) + 1}`;
    const colors = [
      ['#71ead5','#25bfab','#089784','#086c69'], ['#8bdcff','#4aaef9','#2784e6','#195cb1'],
      ['#ffdf84','#ffb642','#ed8a22','#b2590b'], ['#b5caff','#859bf9','#6474e3','#4449a2'],
      ['#83e6f6','#37c5dd','#139ebd','#0a6888'], ['#ffbca8','#ff896f','#ed644f','#b53b30'],
      ['#aae8ad','#60c682','#33a764','#217749'], ['#d7bcff','#b18af1','#9160de','#6336a2']
    ];
    const [light,mid,base,deep] = c.slug === 'ai' ? ['#8bede8','#33c7c6','#0b9ea7','#006a7c'] : colors[(+c.num-1)%colors.length];
    // Draw the subject marks around the centre of the flap.
    const dots = (points,r=4) => points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="white" stroke="none"/>`).join('');
    const mark = c.slug && {
      real: '<path d="M-12 18C3 31 -4 -31 12 -18" stroke-width="5"/>'+dots([[-12,18],[12,-18]],3.6),
      linear: '<path d="M-15-19H-22V19H-15M15-19H22V19H15"/>'+dots([-11,0,11].flatMap(x=>[-11,0,11].map(y=>[x,y])),3),
      measure: '<path d="M-27 18H27M-23 17V9H-12V2H0V-8H12V-14H23V17M-12 17V9M0 17V2M12 17V-8" stroke-width="3.2"/><path d="M-26 7C-9 5 -4 -20 25 -20"/>',
      probability: '<path d="M-29 15C-9 15 -12 -18 0 -18S9 15 29 15Z" fill="white" fill-opacity=".14"/><path d="M0-16V14" stroke-width="2.5" stroke-dasharray="3 6" opacity=".75"/>',
      information: '<path d="M-20 15V-3M-7 15V-16M7 15V-8M20 15V5" stroke-width="8"/>',
      functional: '<path d="M-25 16H25M-20 15L15-18L14-6M15-18L3-18M6 16V7H15"/><path d="M15-4V16" stroke-dasharray="3 6" stroke-width="3"/>',
      harmonic: '<path d="M-29 0H29" opacity=".5" stroke-width="2.5"/><path d="M-29 0Q-15-33 0 0T29 0" stroke-width="4.6"/>',
      stochastic: '<path d="M-27 16L-18 1L-12 7L-5-10L5 7L13-9L18-3L27-18"/>'+dots([[-27,16],[27,-18]],4.5),
      ai: '<path d="M-23-12L0-18L23-12L0 0ZM-23 12L0 18L23 12L0 0ZM-23-12L0 18L23-12M-23 12L0-18L23 12" stroke-width="2.5" opacity=".72"/>'+dots([[-23,-12],[-23,12],[0,-18],[0,0],[0,18],[23,-12],[23,12]],4.6)
    }[c.slug];
    const insignia = mark
      ? `<g transform="translate(80 69)" opacity=".9" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${mark}</g>`
      : `<text x="42" y="81" fill="white" text-anchor="middle" style="font:700 35px -apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;letter-spacing:-1px">${c.num}</text>
         <g opacity=".92">${lessonArt(allById.get(c.art || c.lessons[0].id)).replace('<svg ',
           '<svg x="74" y="44" width="70" height="50" style="width:70px;height:50px;stroke-width:3.35;transform:none;--diagram:#fff;--highlight:#fff" ')}</g>`;
    const flap = 'M17 31H143Q155 31 154.5 43L152 97Q151.5 108 140 108H20Q8.5 108 8 97L5.5 43Q5 31 17 31Z';
    return `<svg aria-hidden="true" viewBox="0 0 160 116" fill="none">
      <defs>
        <radialGradient id="${id}-shadow"><stop stop-color="#142e46" stop-opacity=".28"/><stop offset="1" stop-color="#142e46" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}-tab" x2="0" y2="1">
          <stop stop-color="${mid}"/><stop offset=".24" stop-color="${deep}"/>
        </linearGradient>
        <linearGradient id="${id}-face" x2=".08" y2="1">
          <stop stop-color="${light}"/><stop offset=".24" stop-color="${mid}"/>
          <stop offset=".94" stop-color="${base}"/><stop offset="1" stop-color="${deep}"/>
        </linearGradient>
        <linearGradient id="${id}-sheen" x2=".84" y2=".42">
          <stop stop-color="white" stop-opacity=".22"/><stop offset=".68" stop-color="white" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="108" rx="80" ry="7.5" fill="url(#${id}-shadow)"/>
      <rect x="10" y="92" width="140" height="19" rx="10" fill="${deep}" opacity=".12"/>
      <path d="M9 96V17Q9 5 21 5H49C61 5 61 17 73 17H139Q151 17 151 29V96Z" fill="url(#${id}-tab)" stroke="${deep}" stroke-opacity=".4"/>
      <path d="M10 17Q10 6 21 6H49C61 6 61 18 73 18H139Q150 18 150 29" stroke="white" stroke-width="1.6" opacity=".38"/>
      <rect x="20" y="21.5" width="120" height="40" rx="5" fill="#e1edf2"/>
      <rect x="15" y="25" width="130" height="40" rx="6" fill="#fff" stroke="#43617d" stroke-opacity=".24"/>
      <path d="M15 30H145" stroke="#19384d" stroke-width="2" opacity=".13"/>
      <path d="${flap}" fill="url(#${id}-face)" stroke="${deep}" stroke-opacity=".55"/>
      <path d="${flap}" fill="url(#${id}-sheen)"/>
      <path d="M7 44Q6 32.5 17 32.5H143Q154 32.5 153 44" stroke="white" stroke-opacity=".77" stroke-width="2"/>
      <path d="M9.5 96Q10 105.5 20 105.5H140Q150 105.5 150.5 96" stroke="white" stroke-opacity=".25" stroke-width="1.5"/>
      ${insignia}
    </svg>`;
  }

  const heading = part('header','library-heading');
  const identity = part('div','identity');
  identity.append(part('h1',null,'Our scholarly quest'),part('p',null,'Analysis, probability and information theory for AI'));
  heading.append(identity);
  const scope = makeLink('#foundations','Research paths','change-scope');
  heading.append(scope);
  const picker=part('section','path-picker');
  const files = part('div','explorer');
  files.innerHTML=
    '<div class="browser-pane">'+
     '<div class="file-bar">'+
      '<nav aria-label="Folder path" class="file-path"><a href="#all" id="folder-up" aria-label="Up to all chapters" title="Up one level">'+icon('up')+'</a><span class="crumbs"></span></nav>'+
      '<div class="file-search">'+icon('magnify')+'<input type="search" aria-label="Search subjects, chapters and lessons" id="file-search" autocomplete="off"><button type="button" id="clear-files" aria-label="Clear search">'+icon('close')+'</button></div>'+
      '<div class="file-modes" role="group" aria-label="Layout"><button type="button" data-view="grid" title="Grid view" aria-label="Grid view">'+icon('grid')+'</button><button type="button" data-view="list" title="List view" aria-label="List view">'+icon('list')+'</button></div>'+
     '</div>'+
     '<div id="chapter-heading"></div>'+
     '<span class="sr-results" role="status" id="file-count"></span>'+
     '<div id="file-items"></div>'+
    '</div>';
  files.querySelector('.file-bar').prepend(heading);
  files.querySelector('.file-bar').after(picker);
  shell.append(files);
  mount.prepend(shell);
  if(home){
    const h=mount.querySelector('.welcome h1');
    h.replaceWith(part('h2',null,'From length to area'));
    mount.querySelector('.welcome .byline').textContent='Explore an example';
    mount.querySelector('.welcome .intro').textContent='Change the number of rectangles and compare their total area with the area under the curve. Lesson 06 connects this picture to integration.';
    const actions=mount.querySelector('.welcome .actions');
    actions.replaceChildren(makeLink(base+chapters[0].file+'#L06','Open lesson 06','second-action'));
    document.querySelector('#lectures').hidden=true;
    // Keep the reference material and examples on their own view.
    const guide=mount.querySelector('#study-guide');
    guide.after(mount.querySelector('.shelves'),mount.querySelector('.welcome'));
  }
  document.body.classList.add('has-library');
  const field=$('#file-search'), items=$('#file-items'), up=$('#folder-up');
  const local='localStorage';
  const savedKey='math199-library-stars';
  const favoriteIds=()=>{
    const data=read(local,savedKey);
    return new Set(Array.isArray(data)?data.filter(id=>/^[cls]\d{2,3}$/.test(id)):[]);
  };
  let starred=favoriteIds(), place='', chapter=null;
  const viewModes={folders:'grid',files:'list',subjects:!home && matchMedia('(max-width:480px)').matches?'list':'grid'};
  function refreshModes(){
    for(const key of Object.keys(viewModes)){
      const value=read(local,'math199-view-'+key);
      if(value==='grid'||value==='list')viewModes[key]=value;
    }
  }
  refreshModes();
  const isOutline=()=>!home && (!location.hash||location.hash.startsWith('#outline')||location.hash==='#integral-example');
  const root=()=>onShelf()?'#subjects':rootHash();
  const folderURL=folderHash;
  const directory=()=>location.hash.match(/^#(?:folder|foundations|lecture|path-[a-z]+)-(\d{1,2})$/)?.[1]?.padStart(2,'0');
  const state=()=>({query:field.value, place,
    practice:[...picker.querySelectorAll('details')].map(d=>d.open)});
  function key(){
    const topic=subjects.find(s=>location.hash==='#'+s.key);
    if(topic)return 'math199-library-v1:'+topic.key;
    const id=directory();
    return 'math199-library-v1:'+(id?path()+'-'+id:['#models','#starred'].includes(location.hash)?location.hash:root());
  }
  // Both views use the same hashes, so Back, deep links and either pane
  // always select the same directory. The drawer reuses the desktop tree.
  function createTree(){
    const narrow=matchMedia('(max-width:960px)');
    const key='math199-folder-tree';
    let expanded=read(local,key)!==false;
    const tree=part('nav','folder-tree');
    tree.id='folder-tree';
    tree.setAttribute('aria-label','Folder tree');
    const drawer=part('dialog','tree-drawer');
    drawer.setAttribute('aria-label','Folders');
    const header=part('div','tree-top');
    const homeLink=makeLink('#subjects','~/notes');
    homeLink.title='All subjects';
    const button=(label,svg)=>{
      const b=part('button');
      b.type='button';
      b.setAttribute('aria-label',label);
      b.title=label;
      b.innerHTML=svg;
      return b;
    };
    const panel='<svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" fill="none" stroke-width="1.65" aria-hidden="true"><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M9 4v16M5 8h1.6M5 11h1.6"/></svg>';
    const show=button('Show folders',panel), hide=button('Hide folders',panel);
    show.className='tree-show';
    show.setAttribute('aria-controls',tree.id);
    header.append(homeLink,hide);
    tree.append(header);
    const branches=[];
    function branch(name,url,entries){
      const row=part('div','tree-branch');
      const rootLink=makeLink(url,name+'/');
      const nodes=part('div','tree-children');
      nodes.id='folders-'+name;
      const toggle=button('Expand '+name,icon('chevron'));
      toggle.setAttribute('aria-controls',nodes.id);
      const open=visible=>{
        nodes.hidden=!visible;
        toggle.setAttribute('aria-expanded',String(visible));
        toggle.setAttribute('aria-label',(visible?'Collapse ':'Expand ')+name);
        toggle.title=toggle.getAttribute('aria-label');
      };
      open(name==='subjects');
      toggle.onclick=()=>open(nodes.hidden);
      row.append(toggle,rootLink);
      for(const [href,label,num,title] of entries){
        const a=makeLink(href,'');
        if(num)a.append(part('span','tree-no',num));
        a.append(part('span','tree-name',label));
        a.title=title;
        a.setAttribute('aria-label',num?num+' '+title:title);
        nodes.append(a);
      }
      tree.append(row,nodes);
      branches.push({nodes,open,rootLink});
    }
    const slug=s=>s.toLowerCase().replaceAll(' ','-');
    branch('subjects','#subjects',subjects.map(s=>['#'+s.key,slug(s.slug==='ai'?'Math for AI':s.title),s.num,s.title]));
    branch('research-paths','#foundations',Object.entries(paths).map(([k,p])=>[rootHash(k),k==='shift'?'distribution-shift':k,null,p.title]));
    const saved=makeLink('#starred','starred/','tree-saved');
    saved.insertAdjacentHTML('afterbegin',icon('star'));
    tree.append(saved);
    shell.prepend(drawer);
    files.querySelector('.file-bar').prepend(show);

    function revealSelection(){
      if(tree.hidden || (narrow.matches && !drawer.open))return;
      const current=tree.querySelector('[aria-current]');
      if(!current || !current.offsetHeight)return;
      const offset=current.getBoundingClientRect().top-tree.getBoundingClientRect().top;
      if(offset<header.offsetHeight || offset+current.offsetHeight>tree.clientHeight)
        tree.scrollTop+=offset-tree.clientHeight/2;
    }
    function layout(){
      if(drawer.open)drawer.close();
      const visible=!narrow.matches && expanded;
      if(narrow.matches)drawer.append(tree);
      else shell.prepend(tree);
      tree.hidden=!narrow.matches && !visible;
      shell.classList.toggle('with-tree',visible);
      show.hidden=visible;
      show.setAttribute('aria-expanded',String(visible));
      revealSelection();
    }
    show.onclick=()=>{
      if(narrow.matches){
        drawer.showModal();
        revealSelection();
        show.setAttribute('aria-expanded','true');
      }else{
        expanded=true;
        write(local,key,true);
        layout();
        hide.focus({preventScroll:true});
      }
    };
    hide.onclick=()=>{
      if(drawer.open){drawer.close();return;}
      expanded=false;
      write(local,key,false);
      layout();
      show.focus({preventScroll:true});
    };
    drawer.addEventListener('close',()=>{if(narrow.matches)show.setAttribute('aria-expanded','false');});
    drawer.addEventListener('click',e=>{if(e.target===drawer || e.target.closest('a'))drawer.close();});
    narrow.addEventListener('change',layout);
    layout();
    let selected='';
    return ()=>{
      const here=subject?'#'+subject.key:place;
      tree.querySelectorAll('[aria-current]').forEach(a=>a.removeAttribute('aria-current'));
      const current=[...tree.querySelectorAll('a')].find(a=>a!==homeLink && a.hash===here);
      current?.setAttribute('aria-current','page');
      for(const group of branches){
        const active=group.nodes.contains(current) || group.rootLink===current;
        group.rootLink.classList.toggle('in-path',active);
        if(active && selected!==here)group.open(true);
      }
      selected=here;
      revealSelection();
    };
  }
  const syncTree=createTree();
  const desktop=home && window.createNotesDesktop?.({shell,files,field,items,part,makeLink,icon,read,write});


  function renderPath(){
    const crumbs=$('.crumbs');
    shell.classList.toggle('inside-chapter',!!chapter||!!subject);
    shell.classList.toggle('inside-subject',!!subject);
    $('.file-modes').hidden=!!subject;
    const saved=place==='#starred', modelsPage=place==='#models';
    const top=!chapter && !subject && !saved && !modelsPage;
    const section=onShelf()?'Subjects':saved?'Starred':modelsPage?'3D models':
      path()==='all'?'All chapters':paths[path()]?.title || 'Research paths';
    document.title=(subject?.title || chapter?.title || section)+' · Our scholarly quest';
    identity.querySelector('h1').textContent=desktop ?
      (paths[path()]?'Research paths':section) : top && place==='#all'?section:'Our scholarly quest';
    heading.hidden=!top;
    scope.href=onShelf()?'#foundations':'#subjects';
    scope.textContent=onShelf()?'Research paths':'Subjects';
    const prefix=makeLink(chapter?root():'#subjects',chapter?'Chapters':'Subjects');
    crumbs.replaceChildren(prefix);
    if(!top){
      const label=subject?'Subject '+subject.num:chapter?'Chapter '+chapter.num:saved?'Starred':'3D models';
      crumbs.insertAdjacentHTML('beforeend',icon('chevron'));
      crumbs.append(part('span','current-folder',label));
    }
    up.hidden=top;
    $('.file-path').hidden=top;
    up.href=prefix.href;
    up.setAttribute('aria-label',chapter?'Up to chapters':'Up to subjects');
    if(top && path()!=='all')pathPicker(picker);
    const title=$('#chapter-heading');
    title.replaceChildren();
    if(subject){
      const copy=part('div','chapter-copy');
      copy.append(part('h1',null,subject.title),part('p',null,subject.question));
      title.append(copy);
    } else if(chapter){
      const copy=part('div','chapter-copy');
      copy.append(part('h1',null,chapter.title));
      const actions=part('div','folder-actions');
      const link=makeLink(base+chapter.file+'?path='+path(),'Overview');
      link.insertAdjacentHTML('afterbegin',icon('book'));
      actions.append(link);
      const stamp=part('div','folder-stamp');
      stamp.innerHTML=folderArt(chapter);
      title.append(stamp,copy,actions);
    }
    field.placeholder=subject?'Search this subject':onShelf()?'Search notes':chapter?'Search this chapter':place==='#models'?'Search models':place==='#starred'?'Search starred':'Search lessons';
  }
  function star(key,title) {
    const b=part('button','file-star');
    b.type='button';
    b.dataset.star=key;
    b.innerHTML=icon('star');
    b.setAttribute('aria-label','Star '+title);
    b.title='Star '+title;
    b.setAttribute('aria-pressed',String(starred.has(key)));
    return b;
  }
  function folder(c) {
    const row=part('div','folder-item');
    const a=makeLink(c.key?'#'+c.key:folderURL(c),'','folder-link');
    if(c.key)a.dataset.subject=c.slug;
    else a.dataset.folder=c.num;
    const graphic=part('span','folder-art');
    graphic.innerHTML=folderArt(c);
    const text=part('span','file-copy');
    text.append(part('strong',null,c.title));
    a.append(graphic,text);
    const tag=c.key?'subject ':'chapter ';
    if(c.key){
      text.append(part('span','subject-question',c.question));
      a.setAttribute('aria-description',c.question);
    }
    a.setAttribute('aria-label','Open '+tag+c.num+', '+c.title);
    row.append(a,star((c.key?'s':'c')+c.num,tag+c.num));
    return row;
  }
  function file(l,model=null){
    const row=part('div','file-item');
    const a=makeLink(model?base+model.href:lessonUrl(l,path()),'','lesson-file');
    a.dataset.l=l.id;
    const graphic=part('span','document-icon');
    graphic.innerHTML=icon(model?'cube':'document');
    const text=part('span','file-copy');
    const context=chapter?'':'Chapter '+l.chapter.num+' · ';
    const tag=part('small','file-no',context+(model?'3D model':'Lesson')+' '+l.id);
    text.append(tag,part('strong',null,model?model.title:l.title));
    if(!model) text.append(part('span','file-topic',l.covers));
    a.append(graphic,text);
    a.insertAdjacentHTML('beforeend',icon('chevron'));
    row.append(a);
    if(!model)row.append(star('l'+l.id,'lesson '+l.id));
    return row;
  }
  function subjectRow(l){
    const li=part('li','subject-row');
    const href=l.url?localUrl(l.url):lessonUrl(l,subject.key);
    const link=makeLink(href,'','lesson-name');
    link.dataset.l=l.id;
    link.append(part('span','subject-number',l.id),part('span',null,l.title));
    li.append(link);
    if(l.url?.includes('.pdf')){
      link.title='Open the study guide at this lesson (PDF)';
      link.setAttribute('aria-label',l.id+' '+l.title+' (PDF)');
    }
    if(l.chapter)li.append(star('l'+l.id,'lesson '+l.id));
    return li;
  }
  function renderSubject(list,match,text){
    let count=0;
    for(const group of subject.groups){
      const rows=group.rows.filter(l=>match(l,group.title));
      if(!rows.length)continue;
      const section=part('section','subject-group');
      const ol=part('ol');
      for(const l of rows)ol.append(subjectRow(l));
      section.append(part('h2',null,group.title),ol);
      list.append(section);
      count+=rows.length;
    }
    if(!text){
      const footer=part('section','subject-reading');
      const [label,url]=subject.reading;
      footer.append(part('h2',null,'Further reading'),makeLink(localUrl(url),label+' ↗'));
      for(const id of subject.review || []){
        const l=allById.get(id);
        footer.append(makeLink(lessonUrl(l,'all'),'Review '+l.id+' · '+l.title));
      }
      if(subject.slug==='ai')footer.append(makeLink('#foundations','Explore research paths'));
      list.append(footer);
    }
    return count;
  }
  function render(){
    const raw=field.value.trim(), text=fold(raw);
    const words=text.split(' ');
    const number=text.match(/^(?:(?:lesson|l|第)\s*)?0*(\d+)\s*课?$/);
    const partNo=text.match(/^(?:lecture|chapter|第)\s*0*(\d+)\s*章?$/);
    const saved=place==='#starred', modelsPage=place==='#models';
    const folders=!chapter && !subject && !modelsPage && !text;
    const viewKey=folders?(onShelf()?'subjects':'folders'):'files';
    picker.hidden=!folders||saved||path()==='all';
    shell.classList.toggle('subject-shelf',onShelf() && !text);
    shell.classList.toggle('focus-folders',!picker.hidden);
    const compact=!!subject || viewModes[viewKey]==='list';
    for(const b of $$('[data-view]')) b.setAttribute('aria-pressed',String(b.dataset.view===(compact?'list':'grid')));
    files.classList.toggle('compact',compact);
    const list=document.createDocumentFragment();
    let nf=0,nl=0;
    const match=(l,group='')=>{
      const corpus=fold([group,l.id,l.chapter?.title,l.title,l.covers,questions[l.id],keywords[l.id]].join(' '));
      return number?Number(number[1])===Number(l.id.replace(/^[GI]/,'')):
        partNo?+partNo[1]===Number(l.chapter?.num):words.every(w=>corpus.includes(w));
    };
    if(subject)nl=renderSubject(list,match,text);
    if((onShelf()||saved) && !number)for(const item of subjects){
      if(saved && !starred.has('s'+item.num))continue;
      const label=fold([item.title,item.question,'subject '+item.num].join(' '));
      if(!words.every(w=>label.includes(w)))continue;
      list.append(folder(item));nf++;
    }
    if(!subject && (!onShelf()||partNo) && !chapter && !modelsPage && !number)for(const c of chapters) {
      if(!c.lessons.some(l=>eligible(l)) || (saved&&!starred.has('c'+c.num)))continue;
      if(partNo ? +partNo[1]!==+c.num : !words.every(w=>fold('chapter '+c.num+' '+c.title).includes(w)))continue;
      list.append(folder(c));nf++;
    }
    if(modelsPage){
      for(const m of models){
        if(!words.every(w=>fold(m.id+' '+m.title).includes(w)))continue;
        list.append(file(allById.get(m.id),m));nl++;
      }
    }else if(!subject && (!folders||saved)) {
      if(onShelf() && text)for(const item of subjects)for(const group of item.groups){
        for(const l of group.rows){
          if(!l.url || !match(l,item.title+' '+group.title))continue;
          const entry=part('div','file-item');
          const a=makeLink(localUrl(l.url),'','lesson-file');
          const copy=part('span','file-copy');
          copy.append(part('small','file-no',item.title+' · '+l.id),part('strong',null,l.title));
          a.append(copy);
          entry.append(a);
          list.append(entry);nl++;
        }
      }
      for(const l of lessons){
        if(!eligible(l)||chapter && l.chapter!==chapter || saved && !starred.has('l'+l.id))continue;
        if(!match(l))continue;
        list.append(file(l));nl++;
      }
    }
    items.replaceChildren(list);
    items.style.setProperty('--folder-count',String(Math.min(6,Math.max(1,nf))));
    if(!nl&&!nf){
      const empty=part('div','empty-folder');
      empty.innerHTML=icon(saved&&!text?'star':'magnify');
      empty.append(part('strong',null,saved&&!text?'No stars yet':'No matching files'));
      empty.append(part('p',null,saved&&!text?'Star a subject, chapter or lesson to keep it here.':'Try a different topic or lesson number.'));
      if(text){
        const clear=part('button','reset-files','Clear search');
        clear.type='button';
        empty.append(clear);
      }
      items.append(empty);
    }
    const plural=(n,label)=>n+' '+label+(n===1?'':'s');
    $('#file-count').textContent=text?plural(nf+nl,'result'):'';
    $('#clear-files').hidden=!raw;
    items.dataset.mode=subject?'subject':viewKey;
    if(desktop)desktop.update({folders:nf,lessons:nl,search:!!text,modelsPage,subjects:onShelf(),compact});
  }
  function restore(info){
    // Back can leave the browser for the outline while the drawer is open.
    shell.querySelector('.tree-drawer[open]')?.close();
    subject=subjects.find(s=>location.hash==='#'+s.key);
    const outline=isOutline();
    const guide=home && ['#study-guide','#stochastic-calculus','#area-demo','#proof-lab'].includes(location.hash);
    shell.hidden=outline||guide;
    if(home) {
      desktop?.setVisible(!guide);
      for (const child of mount.children) if(child!==shell)child.hidden=!guide;
      if(guide){
        document.title='Study guide · Our scholarly quest';
        chapter=null;
        return;
      }
    }
    if(!home) {
      const original=mount.querySelector('#outline-content');
      original.hidden=!outline;
    }
    if(outline){
      document.title='Lessons · Our scholarly quest';
      chapter=null;
      return;
    }
    place=['#models','#starred'].includes(location.hash)?location.hash:root();
    chapter=chapters.find(c=>c.num===directory() && c.lessons.some(l=>eligible(l))) || null;
    field.value=info?.query || '';
    renderPath();
    syncTree();
    picker.querySelectorAll('details').forEach((d,i)=>d.open=info?.practice?.[i]===true);
    render();
  }
  // When the toolbar is pinned, begin a new search at its first result.
  function refreshResults(){
    const pane=$('.browser-pane');
    const wasScrolled=pane.getBoundingClientRect().top<0;
    render();
    if(wasScrolled) pane.scrollIntoView({block:'start',behavior:'instant'});
  }
  files.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.dataset.view){
      viewModes[items.dataset.mode]=b.dataset.view;
      write(local,'math199-view-'+items.dataset.mode,b.dataset.view);
      render();
    }else if(b.dataset.star){
      const id=b.dataset.star;
      if(starred.has(id))starred.delete(id);else starred.add(id);
      write(local,savedKey,[...starred]);
      b.setAttribute('aria-pressed',String(starred.has(id)));
      if(place==='#starred')render();
    }else if(b.id==='clear-files'||b.classList.contains('reset-files')){
      field.value='';refreshResults();field.focus();
    }
  });
  field.addEventListener('input',refreshResults);
  field.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&field.value){e.preventDefault();field.value='';refreshResults();}
    const results=items.querySelectorAll('a');
    if(e.key==='Enter'&&!e.isComposing && results.length===1) results[0].click();
  });
  addEventListener('storage',e=>{
    if(!e.key || e.key===savedKey || e.key.startsWith('math199-view-')){
      starred=favoriteIds();refreshModes();
      if(!shell.hidden)render();
    }
  });
  addEventListener('pageshow',e=>{if(e.persisted && !shell.hidden){starred=favoriteIds();render();}});
  // Arrow navigation follows the actual grid, including after a resize.
  items.addEventListener('keydown',e=>{
    const active=e.target.closest('a');
    if(!active || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey)return;
    const nodes=Array.from(items.querySelectorAll(subject?'a.lesson-name':'a'));
    const at=nodes.indexOf(active);
    const columns=subject?1:getComputedStyle(items).gridTemplateColumns.split(' ').length;
    const offsets={ArrowUp:-columns,ArrowDown:columns,ArrowLeft:-1,ArrowRight:1,Home:-at,End:nodes.length-at-1};
    if(e.key==='Backspace'&&!up.hidden){e.preventDefault();up.click();return;}
    if(!Object.hasOwn(offsets,e.key))return;
    e.preventDefault();
    const target=nodes[at+offsets[e.key]];
    if(target) {
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'nearest',behavior:'instant'});
    }
  });
  const focusPath=()=>{
    if(shell.hidden)return;
    const nav=subject ? $('#chapter-heading h1') : $('.file-path').hidden ? heading.querySelector('h1') : $('.file-path');
    nav.tabIndex=-1;
    nav.focus({preventScroll:true});
  };
  return {state,restore,key,isOutline,focusPath};
};
