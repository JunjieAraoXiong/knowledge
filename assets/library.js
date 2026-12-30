'use strict';
// Shared single-click chapter browser. The ordinary HTML directory and all
// lecture links remain available without scripts, including from local files.
window.createCourseLibrary = function({
  chapters,lessons,allById,lessonUrl,makeLink,fold,site,kind,path,eligible,rootHash,folderHash,paths,pathPicker,topicGuide,subjects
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
  const home=kind==='home';
  const localUrl=url=>/^(https?:|#)/.test(url)||home?url:'../'+url;
  const mount=document.getElementById('main-content');
  function part(tag,cls,text){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text)node.textContent=text;
    return node;
  }
  const shell=part('section','library-shell'+(home?' rail':''));
  shell.setAttribute('aria-label','Notes library');
  shell.innerHTML=
    '<a href="#subjects" id="folder-up" hidden></a>'+
    '<div class="file-search">'+
      '<svg aria-hidden="true" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/></svg>'+
      '<input id="file-search" type="search" autocomplete="off" spellcheck="false">'+
      '<kbd aria-hidden="true">/</kbd>'+
      '<button id="clear-files" type="button" aria-label="Clear search" hidden>×</button>'+
    '</div>'+
    '<header id="chapter-heading"></header>'+
    '<section class="path-picker" hidden></section>'+
    '<span id="file-count" role="status"></span>'+
    '<div id="file-items"></div>';
  mount.prepend(shell);
  const $=selector=>shell.querySelector(selector);
  const title=$('#chapter-heading'), picker=$('.path-picker');
  const search=$('.file-search');
  const up=$('#folder-up'), items=$('#file-items'), field=$('#file-search'), clear=$('#clear-files');
  const isOutline=()=>!home && (!location.hash||location.hash.startsWith('#outline')||location.hash==='#integral-example');
  const directory=()=>location.hash.match(/^#(?:folder|foundations|lecture|path-[a-z]+)-(\d{1,2})$/)?.[1]?.padStart(2,'0');
  // The two search fields keep separate queries when navigating back.
  const outlineField=document.getElementById('filter-lessons');
  if(outlineField) {
    outlineField.setAttribute('aria-label',outlineField.placeholder);
    outlineField.closest('.finder').hidden=true;
    field.after(outlineField);
  }
  document.getElementById('site-links').prepend(up);
  document.querySelector('.course-bar .recent').before(search);
  const courses=window.studyCourses || [];
  let course,subject,chapter,topic,place,directoryView,opened;
  const activeField=()=>isOutline()?outlineField:field;
  const state=()=>({query:field.value,opened,
    practice:[...picker.querySelectorAll('details')].map(d=>d.open)});
  function key(){
    const id=directory();
    const current=location.hash;
    const page=id?path()+'-'+id:
      current==='#models'||current==='#topics'||current==='#courses'||current.startsWith('#course-')||current.startsWith('#subject-')?current:
      current==='#subjects'||!current?'#subjects':rootHash();
    return 'math199-library-v1:'+page;
  }

  // These ordinary HTML sections are still available from the Study guide.
  if(home){
    const h=mount.querySelector('.welcome h1');
    h.replaceWith(part('h2',null,'From length to area'));
    mount.querySelector('.welcome .byline').textContent='Explore an example';
    mount.querySelector('.welcome .intro').textContent='Change the number of rectangles and compare their total area with the area under the curve. Lesson 06 connects this picture to integration.';
    mount.querySelector('.welcome .actions').replaceChildren(makeLink(site+chapters[0].file+'#L06','Open lesson 06','second-action'));
    document.getElementById('lectures').hidden=true;
    mount.querySelector('#study-guide').after(mount.querySelector('.shelves'),mount.querySelector('.welcome'));
  }
  document.body.classList.add('has-library');

  const groupNames={
    courses:'Courses',subjects:'Subjects','research-paths':'Research paths',foundations:'Foundations',
    chapters:'Chapters',lessons:'Lessons','3d-models':'Interactive models'
  };
  function branch(name,rows,expanded){
    const group=part('details','directory-branch');
    group.open=field.value.trim()?true:(opened[name]??expanded);
    const toggle=part('summary',null,groupNames[name]);
    const list=part('div','directory-rows');
    list.id='folders-'+name;
    list.append(...rows);
    group.append(toggle,list);
    group.addEventListener('toggle',()=>{
      if(group.isConnected && !field.value.trim())opened[name]=group.open;
    });
    return group;
  }
  function entry(href,num,label,description='',type='folder'){
    const link=makeLink(href,'',type+'-link');
    link.append(part('span','entry-no',num),part('span','entry-name',label));
    if(description)link.append(part('span','entry-description',description));
    return link;
  }
  function subjectLink(s){
    const a=entry(s.url?localUrl(s.url):'#'+s.key,s.num,s.title,s.question);
    a.dataset.subject=s.slug;
    a.setAttribute('aria-label',s.title);
    a.setAttribute('aria-description',s.question);
    return a;
  }
  function chapterLink(c){
    const a=entry(folderHash(c),c.num,c.title);
    a.dataset.folder=c.num;
    return a;
  }
  function lessonLink(l,track,includeChapter=false){
    const href=l.url?localUrl(l.url):lessonUrl(l,track);
    const a=makeLink(href,'','lesson-name');
    a.dataset.l=l.id;
    a.append(part('span','subject-number',l.id),part('span','lesson-title',l.title));
    if(includeChapter && l.chapter)a.append(part('span','entry-description',l.chapter.title));
    return a;
  }
  function group(title,links){
    const block=part('section','subject-group'), ol=part('ol');
    block.append(part('h2',null,title),ol);
    for(const link of links){
      const li=part('li','subject-row');
      li.append(link);
      ol.append(li);
    }
    return block;
  }
  function furtherReading(s){
    const footer=part('section','subject-reading');
    const [label,url]=s.reading;
    footer.append(part('h2',null,'Further reading'),makeLink(localUrl(url),label+(/^https?:/.test(url)?' ↗':'')));
    for(const id of s.review||[]){
      const l=allById.get(id);
      footer.append(makeLink(lessonUrl(l,'all'),'Review '+l.id+' · '+l.title));
    }
    if(s.slug==='ai'||s.slug==='probability')footer.append(makeLink(localUrl('lectures/high-dimensional-probability.html'),'High-dimensional probability · Five lectures for embeddings'));
    if(s.slug==='ai')footer.append(makeLink('#foundations','Explore research paths'));
    return footer;
  }
  function render(){
    const raw=field.value.trim(), text=fold(raw), words=text.split(' ');
    const searching=!!text;
    const number=text.match(/^(?:lesson|l|第)?\s*0*(\d+)\s*课?$/);
    const partNo=text.match(/^(?:lecture|chapter|第)\s*0*(\d+)\s*章?$/);
    const matches=(...terms)=>{
      const corpus=fold(terms.join(' '));
      return words.every(w=>corpus.includes(w));
    };
    function lessonMatches(l,context=''){
      if(number)return +number[1]===Number(l.id.replace(/^[GIH]/,''));
      if(partNo)return +partNo[1]===Number(l.chapter?.num) || (text.startsWith('lecture') && l.id==='H'+Number(partNo[1]));
      return matches(context,l.id,l.chapter?.title,l.title,l.covers,questions[l.id],keywords[l.id]);
    }
    const list=document.createDocumentFragment();
    let count=0;
    const add=(name,links,open=true)=>{
      if(!links.length)return;
      count+=links.length;
      list.append(directoryView?branch(name,links,open):group(name,links));
    };
    const available=chapters.filter(c=>c.lessons.some(l=>eligible(l)));
    const research=place==='#foundations';
    picker.hidden=searching || !(topic&&!chapter || place==='#topics');
    if(course){
      if(course.proof){
        const path=subjects.find(s=>s.slug==='proof');
        if(path){
          if(!searching || matches(path.title,path.question,course.slug)){
            const link=makeLink(localUrl(path.url)+'?course='+course.slug,'Proof','shared-path');
            link.append(part('span',null,'Math 55 and CS 70 →'));
            add('Shared path',[link]);
          }
          if(searching){
            const lessons=path.groups.flatMap(g=>g.rows.filter(l=>lessonMatches(l,g.title)));
            add('Proof lessons',lessons.map(l=>{
              const a=lessonLink(l);
              a.search='?course='+course.slug;
              return a;
            }));
          }
        }
      }
      const notes=course.notes.map(([id,title,url,covers])=>({id,title,url,covers}));
      add('Related notes',notes.filter(l=>lessonMatches(l)).map(l=>{
        const a=lessonLink(l);
        a.search='?course='+course.slug;
        return a;
      }));
      const planned=course.planned.filter(t=>matches(t));
      add('Planned topics',planned.map(t=>part('span','planned-topic',t)));
      if(!searching)list.append(makeLink(course.source,'Berkeley course page ↗','course-source'));
    }else if(subject){
      for(const g of subject.groups){
        add(g.title,g.rows.filter(l=>lessonMatches(l,g.title)).map(l=>lessonLink(l,subject.key)));
      }
      if(!searching)list.append(furtherReading(subject));
    }else if(chapter){
      add('Lessons',lessons.filter(l=>l.chapter===chapter && eligible(l) && lessonMatches(l)).map(l=>lessonLink(l,path())));
    }else if(place==='#models'){
      add('3d-models',models.filter(m=>lessonMatches({...allById.get(m.id),title:m.title})).map(m=>{
        const a=entry(site+m.href,m.id,m.title,'','model');
        a.dataset.l=m.id;
        return a;
      }));
    }else if(place==='#topics'){
      // The topic guide, including its interactive PCA example, is in the picker.
    }else if(topic){
      if(!searching)add('Chapters',available.map(chapterLink));
      else add('Lessons',lessons.filter(l=>eligible(l)&&lessonMatches(l)).map(l=>lessonLink(l,path())));
    }else{
      const root=place==='#subjects'||place==='#courses'||research;
      if(root){
        const courseLinks=courses.filter(c=>!searching || matches(c.code,c.slug,c.title,...c.planned))
          .map(c=>entry('#course-'+c.slug,c.code,c.title,'','course'));
        add('courses',courseLinks,searching||place==='#courses');
        add('subjects',subjects.filter(s=>!searching || (!number&&!partNo&&matches(s.title,s.question,s.num,s.terms))).map(subjectLink),searching||place==='#subjects');
        const pathsList=[];
        for(const [i,[key,p]] of Object.entries(paths).entries()){
          if(!searching||(!number&&!partNo&&matches(key,p.title,p.question))){
            pathsList.push(entry(rootHash(key),String(i+1).padStart(2,'0'),p.title,p.question,'research'));
          }
        }
        if(!searching)pathsList.push(entry('#topics','?','Which math should I learn first?','','guide'));
        add('research-paths',pathsList,searching||research);
      }
      if(!root || research || partNo){
        const rows=available.filter(c=>!searching || (partNo?+partNo[1]===+c.num:!number&&matches(c.title,c.num)));
        add(research?'foundations':'chapters',rows.map(chapterLink),!research || searching);
      }
      if(searching){
        const results=[];
        if(root)for(const s of subjects)for(const g of s.groups)for(const l of g.rows){
          if(l.url && lessonMatches(l,g.title))results.push(lessonLink(l,s.key));
        }
        for(const l of lessons){
          if((root || eligible(l)) && lessonMatches(l))results.push(lessonLink(l,root?'all':path(),true));
        }
        add('lessons',results);
      }
    }
    if(!count && picker.hidden){
      const empty=part('p','no-matches','No matches. ');
      empty.append(part('button','reset-files','Clear search'));
      list.append(empty);
    }
    items.replaceChildren(list);
    $('#file-count').textContent=searching?count+' result'+(count===1?'':'s'):'';
    clear.hidden=!field.value;
  }


  function restore(info){
    const hash=location.hash;
    if(hash==='#path-proof'){
      location.replace(localUrl('study-guide/proof.html'));
      return;
    }
    const guide=home && ['#study-guide','#stochastic-calculus','#area-demo','#proof-lab'].includes(hash);
    const outline=isOutline();
    shell.hidden=guide||outline;
    if(home){
      for(const node of mount.children)if(node!==shell)node.hidden=!guide;
    }else document.getElementById('outline-content').hidden=!outline;
    course=courses.find(c=>'#course-'+c.slug===hash);
    subject=subjects.find(s=>'#'+s.key===hash);
    chapter=chapters.find(c=>c.num===directory()&&c.lessons.some(l=>eligible(l)));
    topic=paths[path()];
    place=hash==='#models'||hash==='#topics'||hash==='#courses'?hash:
      subject||chapter||topic||hash==='#foundations'?rootHash():
      hash==='#all'||hash==='#lectures'?'#all':'#subjects';
    directoryView=!course && !subject && !chapter && !topic && place!=='#topics';
    document.body.classList.toggle('notes-index',!guide);
    up.hidden=directoryView||shell.hidden;
    search.hidden=guide||place==='#topics';
    field.hidden=outline;
    if(outlineField)outlineField.hidden=!outline;
    if(shell.hidden){
      clear.hidden=!info?.query;
      document.title=(guide?'Study guide':'Lessons')+' · Knowledge';
      return;
    }
    if(!directoryView){
      const parent=course?'#courses':chapter?rootHash():subject?'#subjects':'#foundations';
      up.href=parent;
      up.textContent='← '+(course?'Courses':parent==='#subjects'?'Subjects':parent==='#all'?'Chapters':
        paths[path()]&&chapter?'Study path':'Research paths');
    }
    const name=course?.code || subject?.title || chapter?.title || topic?.title ||
      ({'#courses':'Courses','#models':'3D models','#all':'All chapters','#topics':'Which math should I learn first?',
        '#foundations':'Research paths'})[place] || 'Subjects';
    document.title=home && directoryView && place==='#subjects' ? 'Knowledge' : name+' · Knowledge';
    const homePage=directoryView && (place==='#subjects'||place==='#courses'||place==='#foundations');
    const h=part('h1',null,homePage?'Knowledge':name);
    h.tabIndex=-1;
    title.replaceChildren(h);
    picker.replaceChildren();
    if(course)title.append(part('p',null,course.title));
    if(subject)title.append(part('p',null,subject.question));
    if(subject?.overview)title.append(makeLink(localUrl(subject.overview[1]),subject.overview[0],'overview'));
    if(chapter)title.append(makeLink(site+chapter.file+'?path='+path(),'Chapter overview','overview'));
    else if(topic)pathPicker(picker);
    else if(place==='#topics')picker.append(topicGuide(true));
    opened={...info?.opened};
    picker.querySelectorAll('details').forEach((d,i)=>{
      if(typeof info?.practice?.[i]==='boolean')d.open=info.practice[i];
    });
    field.placeholder=directoryView?'Search notes':course?'Search this course':subject?'Search this subject':chapter?'Search this chapter':'Search lessons';
    field.setAttribute('aria-label',field.placeholder);
    field.value=info?.query||'';
    render();
  }

  function reset(){
    const input=activeField();
    input.value='';
    input.dispatchEvent(new Event('input',{bubbles:true}));
    input.focus();
  }
  clear.onclick=reset;
  search.addEventListener('input',()=>{
    if(isOutline())clear.hidden=!outlineField.value;
    else render();
    if(scrollY>0)scrollTo(0,0);
  });
  items.addEventListener('click',e=>{
    if(e.target.closest('.reset-files'))reset();
  });
  // Keyboard shortcuts follow the same links as a pointer or touch.
  const visibleLinks=()=>[...(isOutline()?document.querySelectorAll('.lecs a[data-l]'):items.querySelectorAll('a'))]
    .filter(a=>a.getClientRects().length);
  document.addEventListener('keydown',e=>{
    if(search.hidden || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.isComposing)return;
    const input=activeField();
    if(e.key==='/' && !e.target.closest('input,textarea,select,[contenteditable]')){
      e.preventDefault();
      input.focus();
      input.select();
      return;
    }
    if(e.target===input){
      if(e.key==='Escape'){
        e.preventDefault();
        if(input.value)reset();
        else input.blur();
      }else if(e.key==='Enter' && !isOutline()){
        const results=visibleLinks();
        if(results.length===1)results[0].click();
      }
    }
    if(e.target!==input && !items.contains(e.target) && !e.target.closest('.lecs a[data-l]') &&
      !(directoryView&&e.target===document.body))return;
    if(e.target.closest('summary'))return;
    const link=e.target.closest('a');
    if(link && e.key==='Backspace' && !up.hidden){e.preventDefault();up.click();return;}
    const down=e.key==='ArrowDown', previous=e.key==='ArrowUp';
    if(!down && !previous && !(link && ['Home','End'].includes(e.key)))return;
    const rows=visibleLinks();
    const at=rows.indexOf(link);
    const to=down?at+1:previous?(at<0?rows.length-1:at-1):e.key==='Home'?0:rows.length-1;
    if(!rows[to])return;
    e.preventDefault();
    rows[to].focus({preventScroll:true});
    rows[to].scrollIntoView({block:'nearest',behavior:'instant'});
  });
  function focusPath(){
    if(!shell.hidden)title.querySelector('h1').focus({preventScroll:true});
  }
  return {state,restore,key,isOutline,focusPath};
};
