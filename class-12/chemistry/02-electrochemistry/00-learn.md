# Electrochemistry — Learn It Step by Step

> **Start here if the chapter is new for you.** From a lemon with two nails to batteries, rust and the acid constant measured with a voltmeter.
> You need only: oxidation = giving electrons, reduction = taking electrons, moles, and $\log$ with $\log2=0.30$. Potentials are always reduction potentials.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [A reaction with a wire](#l1) 🎬
2. [The ladder of potentials](#l2)
3. [Nernst: concentrations count](#l3) 🎬
4. [Voltage, energy, equilibrium](#l4)
5. [How well does water conduct?](#l5) 🎬
6. [Adding ions: Kohlrausch](#l6) 🎬
7. [A conductivity meter as a detective](#l7) 🎬
8. [Counting electrons: Faraday](#l8) 🎬
9. [Who comes first at the electrode?](#l9)
10. [Batteries: reactions in a box](#l10)
11. [Rust, and how to stop it](#l11) 🎬
12. [The same metal twice: concentration cells](#l12) 🎬
13. [Adding potentials, and heat](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. A reaction with a wire

![1. A reaction with a wire](./assets/learn/l1.webp)

🎬 **Moving picture.** Zinc gives electrons. They run through the wire to the copper. Ions in the bridge keep both glasses neutral.

![Moving picture: daniell](./assets/anim/daniell.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Put zinc into blue copper solution: it gets warm, copper falls out. The electrons jump directly from Zn to $\mathrm{Cu^{2+}}$. Now separate them into two glasses and let the electrons walk **through a wire**. On their way they can light a lamp.


**🤔 Think**

1. Zinc gives electrons: oxidation. This place is called **anode**.
2. Copper ions take them: reduction, at the **cathode**.
3. Left more and more $\mathrm{Zn^{2+}}$, right fewer and fewer $\mathrm{Cu^{2+}}$: the glasses would get charged and all would stop. The **salt bridge** sends $\mathrm{Cl^-}$ to the left and $\mathrm{K^+}$ to the right.
4. The zinc is full of electrons: minus pole.
5. Short form: anode | its ions || ions | cathode.

**⭐ Result**

$$\boxed{\text{anode: oxidation}\qquad\text{cathode: reduction}\qquad\text{electrons: anode}\to\text{cathode}}$$

**🔍 Test it**

Zinc loses mass ($\mathrm{Zn\to Zn^{2+}}$ goes into the water), copper gains. In a real cell exactly that is weighed. Correct.

**⚠️ A common wrong idea**

"Electrons swim through the salt bridge." Only ions move in the liquid, only electrons in the wire.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What happens if you take the salt bridge out?

*Answer:* The current stops at once. Both glasses would become charged.

**Step 1 (easy).** Write the half reactions of $\mathrm{Mg\thinspace |\thinspace Mg^{2+}\thinspace ||\thinspace Cu^{2+}\thinspace |\thinspace Cu}$.

*Answer:* $\mathbf{Mg\to Mg^{2+}+2e^-}$; $\mathbf{Cu^{2+}+2e^-\to Cu}$.

**Step 2 (medium).** Write the short form for $\mathrm{Zn+2H^+\to Zn^{2+}+H_2}$.

*Answer:* $\mathbf{Zn\thinspace |\thinspace Zn^{2+}\thinspace ||\thinspace H^+\thinspace |\thinspace H_2\thinspace |\thinspace Pt}$ (a gas needs a platinum sheet).

**Step 3 (hard).** Write the cell for $\mathrm{Ag^+(aq)+Cl^-(aq)\to AgCl(s)}$.

*Answer:* Cathode $\mathrm{Ag^++e^-\to Ag}$. Anode: $\mathrm{Ag+Cl^-\to AgCl+e^-}$. Sum fits.

$\mathbf{Ag\thinspace |\thinspace AgCl\thinspace |\thinspace Cl^-\thinspace ||\thinspace Ag^+\thinspace |\thinspace Ag}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--who-is-who) · [P1](./03-practice.md#p1--direction) · [P2](./03-practice.md#p2--bridge) · [P16](./03-practice.md#p16--two-half-cells) · [P31](./03-practice.md#p31--wrong-bridge)

---

<a id="l2"></a>
## 2. The ladder of potentials

![2. The ladder of potentials](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Water falls from a high to a low place. Electrons "fall" from a metal that does not want them (Zn) to an ion that wants them ($\mathrm{Cu^{2+}}$). The height of the fall is the voltage. One place must be called zero: hydrogen.


**🤔 Think**

1. $E^\circ$ = how strongly a couple **pulls** electrons. High: strong pull.
2. Two couples fight: the one with the higher $E^\circ$ gets the electrons (cathode).
3. Voltage = difference of the two pulls: cathode $-$ anode.
4. Positive: runs by itself. Negative: the reverse reaction runs.
5. Doubling the equation: twice as many electrons, but each falls equally deep. $E^\circ$ stays.

**⭐ Result**

$$\boxed{E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}\gt0\ \Rightarrow\ \text{runs}}$$

**🔍 Test it**

Zn and Cu: $0.34+0.76=1.10$ V. A voltmeter at a fresh Daniell cell shows $1.1$ V. Correct.

**⚠️ A common wrong idea**

"$\mathrm{Ag\thinspace |\thinspace Ag^+\thinspace ||\thinspace Cu^{2+}\thinspace |\thinspace Cu}$ gives $+0.80$ V" (coaching notes). $0.34-0.80=-0.46$ V: written in the wrong direction. Silver is the cathode.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which is the strongest oxidising agent: $\mathrm{Zn^{2+}}$, $\mathrm{Ag^+}$ or $\mathrm{F_2}$?

*Answer:* $\mathrm{F_2}$: highest potential, strongest pull.

**Step 1 (easy).** Find $E^\circ$ for a cell of Al and Cu.

*Answer:* $0.34+1.66=\mathbf{2.00}$ V.

**Step 2 (medium).** Which of these react: (a) $\mathrm{Cu+Zn^{2+}}$ (b) $\mathrm{Fe+Cu^{2+}}$ (c) $\mathrm{Cl_2+I^-}$?

*Answer:* (a) $-1.10$: **no**. (b) $+0.78$: **yes**. (c) $1.36-0.54$: **yes**.

**Step 3 (hard).** Metal A pushes B out of its solution, B pushes C out. C cannot push D out, and D cannot push B out. Order the four potentials.

*Answer:* Who pushes out has the lower potential: $E_A\lt E_B\lt E_C$. C cannot push D: $E_D\lt E_C$. D cannot push B: $E_B\lt E_D$.

$\mathbf{E_A\lt E_B\lt E_D\lt E_C}$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--standard-voltage) · [B3](./02-solved-numericals.md#b3--does-it-run) · [P3](./03-practice.md#p3--voltage) · [P4](./03-practice.md#p4--with-acid) · [P17](./03-practice.md#p17--storage) · [M1](./02-solved-numericals.md#m1--sort-the-reducers) · [A3](./02-solved-numericals.md#a3--which-are-true)

---

<a id="l3"></a>
## 3. Nernst: concentrations count

![3. Nernst: concentrations count](./assets/learn/l3.webp)

🎬 **Moving picture.** The cell runs down. The voltage stays long nearly the same, then falls to zero.

![Moving picture: nernst](./assets/anim/nernst.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Little $\mathrm{Cu^{2+}}$ left, much $\mathrm{Zn^{2+}}$ there: the reaction has less desire to go on. The voltage falls, but slowly. Each factor of $10$ costs only the same small step.


**🤔 Think**

1. $Q$ = products over reactants, with their powers. Solids and water: $1$. Gases: bar.
2. $Q=1$: $E=E^\circ$. Large $Q$ (many products): $E$ falls.
3. One step of $10$ in $Q$: $\frac{0.0591}n$ V.
4. For a single electrode: more ions in the water pull more: $E=E^\circ+\frac{0.0591}n\log[\mathrm{M^{n+}}]$.
5. Hydrogen electrode: $[\mathrm{H^+}]=10^{-\mathrm{pH}}$, so $E=-0.0591\thinspace \mathrm{pH}$. A pH meter is a voltmeter.

**⭐ Result**

$$\boxed{E=E^\circ-\frac{0.0591}n\log Q}$$

**🔍 Test it**

Daniell cell with $\mathrm{Zn^{2+}}$ $1$ M and $\mathrm{Cu^{2+}}$ $0.01$ M: $Q=100$: $1.10-0.059=1.04$ V. Lower, since a reactant is thin. Correct.

**⚠️ A common wrong idea**

Forgetting powers. For $\mathrm{Zn+2Ag^+}$: $Q=\frac{[\mathrm{Zn^{2+}}]}{[\mathrm{Ag^+}]^2}$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does a larger piece of zinc give a larger voltage?

*Answer:* No. Solids do not appear in $Q$. It only lasts longer.

**Step 1 (easy).** Find $E$ of $\mathrm{Zn^{2+}}$ ($0.1$ M) $/\mathrm{Zn}$.

*Answer:* $-0.76-0.03=\mathbf{-0.79}$ V.

**Step 2 (medium).** $\mathrm{Ni\thinspace |\thinspace Ni^{2+}(0.01)\thinspace ||\thinspace Ag^+(0.1)\thinspace |\thinspace Ag}$, $E^\circ(\mathrm{Ni})=-0.25$ V. Find $E$.

*Answer:* $E^\circ=1.05$. $Q=\frac{0.01}{0.01}=1$: $\mathbf{1.05}$ V.

**Step 3 (hard).** How does $E$ of $\mathrm{Cr_2O_7^{2-}+14H^++6e^-\to2Cr^{3+}+7H_2O}$ change, if the pH goes from $0$ to $3$?

*Answer:* $-\frac{0.0591}6\cdot14\cdot3=\mathbf{-0.41}$ V. In less acid the oxidiser is much weaker.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--diluted-copper) · [B5](./02-solved-numericals.md#b5--hydrogen-and-ph) · [P5](./03-practice.md#p5--half-as-strong) · [P18](./03-practice.md#p18--four-times) · [P19](./03-practice.md#p19--unknown-strength) · [P32](./03-practice.md#p32--oxidiser-and-ph) · [M2](./02-solved-numericals.md#m2--cell-with-dilute-silver) · [M3](./02-solved-numericals.md#m3--ph-with-a-cell) · [A1](./02-solved-numericals.md#a1--a-cell-with-four-partners)

---

<a id="l4"></a>
## 4. Voltage, energy, equilibrium

![4. Voltage, energy, equilibrium](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Voltage is energy per charge. How much energy does one mole of reaction give? Charge times voltage: $n$ mol electrons are $n\cdot96500$ C.


**🤔 Think**

1. Work $=nFE$. It is taken from the reaction: $\Delta G=-nFE$.
2. $E\gt0$ means $\Delta G\lt0$: the same statement in two languages.
3. The cell runs until $\Delta G=0$: equilibrium, $E=0$, $Q=K$.
4. Put this into Nernst: $0=E^\circ-\frac{0.0591}n\log K$.
5. $\Delta G$ and $K$ depend on how you write the equation. $E$ does not.

**⭐ Result**

$$\boxed{\Delta G^\circ=-nFE^\circ=-RT\ln K\qquad\log K=\frac{nE^\circ}{0.0591}}$$

**🔍 Test it**

Daniell: $\log K=\frac{2.2}{0.0591}=37$. So practically all copper falls out. That is what one sees. Correct.

**⚠️ A common wrong idea**

"The battery is empty, so $E^\circ=0$." $E^\circ$ is a fixed number of the couple. $E$ has become zero.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $E^\circ_{cell}$ is only $+0.02$ V. Is the reaction complete at the end?

*Answer:* No. $K$ is only about $2$ to $5$. Much of the reactants remains.

**Step 1 (easy).** $n=2$, $E=0.5$ V. Find $\Delta G$.

*Answer:* $-2\cdot96500\cdot0.5=\mathbf{-96.5}$ kJ/mol.

**Step 2 (medium).** Find $K$ of $\mathrm{Fe+Cd^{2+}\rightleftharpoons Fe^{2+}+Cd}$ ($-0.44$, $-0.40$ V).

*Answer:* $\log K=\frac{2\cdot0.04}{0.0591}=1.35$: $\mathbf{22.6}$.

**Step 3 (hard).** $\mathrm{2Fe^{3+}+Cu\to2Fe^{2+}+Cu^{2+}}$ starts with $1$ M $\mathrm{Fe^{3+}}$ and Cu. Estimate the $\mathrm{Fe^{3+}}$ left.

*Answer:* $\log K=\frac{2\cdot0.43}{0.0591}=14.55$. $[\mathrm{Fe^{2+}}]=1$, $[\mathrm{Cu^{2+}}]=0.5$: $x^2=\frac{0.5}{3.6\times10^{14}}$: $x=\mathbf{3.7\times10^{-8}}$ M.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--energy-of-the-daniell-cell) · [B7](./02-solved-numericals.md#b7--from-k-to-e) · [P6](./03-practice.md#p6--work) · [P20](./03-practice.md#p20--constant-from-a-cell) · [P33](./03-practice.md#p33--standard-from-two) · [P34](./03-practice.md#p34--methanol-cell) · [M4](./02-solved-numericals.md#m4--equilibrium-of-copper-and-silver) · [A6](./02-solved-numericals.md#a6--equation-written-differently)

---

<a id="l5"></a>
## 5. How well does water conduct?

![5. How well does water conduct?](./assets/learn/l5.webp)

🎬 **Moving picture.** Water is added. Fewer ions in each cubic centimetre, but each one gets freer.

![Moving picture: dilute](./assets/anim/dilute.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two metal plates in salt water, a voltage: ions walk, a current flows. Large plates near each other: more current. To compare **liquids** we need a fixed box: plates of $1\ \mathrm{cm^2}$, $1$ cm apart. That is $\kappa$.


**🤔 Think**

1. Like a wire: $R=\frac1\kappa\cdot\frac lA$. So $\kappa=\frac{1}{R}\cdot\frac lA$.
2. $\frac lA$ is the same for the same vessel: **cell constant** $G^*$. Measure it once with KCl.
3. $\kappa$ counts all ions in $1\ \mathrm{cm^3}$. Diluting: fewer ions there: $\kappa$ falls.
4. Fair comparison: divide by the moles in this cube. $\Lambda_m=\frac{1000\kappa}C$: conductivity of **one mole**.
5. Diluting: the ions of this mole disturb each other less: $\Lambda_m$ rises.

**⭐ Result**

$$\boxed{\kappa=\frac{G^*}R\qquad\Lambda_m=\frac{1000\thinspace \kappa}C}$$

**🔍 Test it**

KCl from the tables. $0.1$ M: $\kappa=0.0129$, $\Lambda_m=129$. $0.02$ M: $\kappa=0.00277$, $\Lambda_m=138$. $\kappa$ fell to about a fifth, $\Lambda_m$ rose a little. Correct.

**⚠️ A common wrong idea**

Mixing up units. With $C$ in mol/L and $\kappa$ in S/cm the $1000$ stands **above**. In S/m: $\frac{\kappa}{1000C}$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does one measure with alternating current?

*Answer:* Direct current would decompose the solution and cover the plates with gas.

**Step 1 (easy).** $G^*=1.2\ \mathrm{cm^{-1}}$, $R=300\ \Omega$. Find $\kappa$.

*Answer:* $\mathbf{4\times10^{-3}}$ S/cm.

**Step 2 (medium).** This solution is $0.04$ M. Find $\Lambda_m$ in both units.

*Answer:* $\frac4{0.04}=\mathbf{100}\ \mathrm{S\thinspace cm^2\thinspace mol^{-1}}=\mathbf{0.01}\ \mathrm{S\thinspace m^2\thinspace mol^{-1}}$.

**Step 3 (hard).** $0.2$ M solution: $R=50\ \Omega$, $\kappa=1.4$ S/m. The same cell with $0.5$ M shows $280\ \Omega$. Find $\Lambda_m$ of the second in $\mathrm{S\thinspace m^2\thinspace mol^{-1}}$.

*Answer:* $G^*=70\ \mathrm{m^{-1}}$. $\kappa=\frac{70}{280}=0.25$ S/m. $\frac{0.25}{500}=\mathbf{5\times10^{-4}}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--cell-constant) · [B9](./02-solved-numericals.md#b9--molar-conductivity) · [P7](./03-practice.md#p7--resistance-to-conductivity) · [P8](./03-practice.md#p8--more-water) · [P21](./03-practice.md#p21--si-units) · [M5](./02-solved-numericals.md#m5--column-of-base) · [A8](./02-solved-numericals.md#a8--mixing-two-solutions)

---

<a id="l6"></a>
## 6. Adding ions: Kohlrausch

![6. Adding ions: Kohlrausch](./assets/learn/l6.webp)

🎬 **Moving picture.** A proton jumps to the next water molecule, another one leaves there. The charge runs without swimming.

![Moving picture: hop](./assets/anim/hop.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

At endless dilution every ion is alone, like a car on an empty road. Then each has its own fixed speed. The conductivity of a salt is simply the **sum** of its two ions. Like the price of a meal: rice + curry.


**🤔 Think**

1. **Strong** electrolytes: all ions free from the start. $\Lambda$ rises only a little when diluted: a straight line against $\sqrt C$. Extend it to $C=0$.
2. **Weak** ones: few ions, but on diluting more and more. The curve shoots up. It cannot be extended.
3. So calculate: acetic acid = (sodium acetate) + (HCl) − (NaCl). $\mathrm{Na^+}$ and $\mathrm{Cl^-}$ cancel.
4. $\alpha=\frac{\Lambda_m}{\Lambda_m^\circ}$: how many of the possible ions are really there.
5. $\mathrm{H^+}$ and $\mathrm{OH^-}$ are so fast because water hands the charge on.

**⭐ Result**

$$\boxed{\Lambda_m^\circ=\sum\nu\lambda^\circ\qquad\alpha=\frac{\Lambda_m}{\Lambda_m^\circ}\qquad K_a=\frac{C\alpha^2}{1-\alpha}}$$

**🔍 Test it**

$\mathrm{H^+}$ $350$ + $\mathrm{CH_3COO^-}$ $41$: $391$. With three salts: $91+426-126=391$. Both ways agree. Correct.

**⚠️ A common wrong idea**

"Weak electrolytes have a small $\Lambda^\circ$." At endless dilution they are completely ionised, too. Acetic acid: $391$, more than NaCl ($126$).

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** For what does the line $\Lambda=\Lambda^\circ-A\sqrt C$ not hold?

*Answer:* For weak electrolytes. (The coaching notes use it there.)

**Step 1 (easy).** $\lambda^\circ$: $\mathrm{Mg^{2+}}$ $106$, $\mathrm{Cl^-}$ $76.3$. Find $\Lambda^\circ$ of $\mathrm{MgCl_2}$.

*Answer:* $106+152.6=\mathbf{258.6}$.

**Step 2 (medium).** $0.01$ M HX has $\Lambda_m=20$, $\Lambda^\circ=400$. Find the pH and $K_a$.

*Answer:* $\alpha=0.05$: $[\mathrm{H^+}]=5\times10^{-4}$: pH $\mathbf{3.3}$. $K_a=\frac{0.01\cdot0.0025}{0.95}=\mathbf{2.6\times10^{-5}}$.

**Step 3 (hard).** $\Lambda^\circ$: $\mathrm{Al_2(SO_4)_3}$ $858$, $\lambda^\circ(\mathrm{SO_4^{2-}})=160$. Find $\lambda^\circ(\mathrm{Al^{3+}})$.

*Answer:* $\frac{858-480}2=\mathbf{189}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--three-strong-ones) · [B11](./02-solved-numericals.md#b11--degree-of-ionisation) · [P9](./03-practice.md#p9--ions) · [P10](./03-practice.md#p10--ammonia) · [P22](./03-practice.md#p22--formic-acid) · [P35](./03-practice.md#p35--which-conducts-best) · [P36](./03-practice.md#p36--slow-lithium) · [M6](./02-solved-numericals.md#m6--straight-line-of-kcl) · [A4](./02-solved-numericals.md#a4--kohlrausch-with-calcium) · [A9](./02-solved-numericals.md#a9--weak-acid-at-two-dilutions)

---

<a id="l7"></a>
## 7. A conductivity meter as a detective

![7. A conductivity meter as a detective](./assets/learn/l7.webp)

🎬 **Moving picture.** Base drops into acid. The conductivity falls, turns at the end point and rises.

![Moving picture: titrate](./assets/anim/titrate.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

AgCl "does not dissolve in water". But the water conducts a little better than before. So some ions are there! From the tiny conductivity we can count them.


**🤔 Think**

1. A badly soluble salt gives a very thin solution: $\Lambda_m=\Lambda_m^\circ$.
2. So $C=\frac{1000\kappa}{\Lambda_m^\circ}$ is the solubility. First take away $\kappa$ of the pure water.
3. **Titration HCl + NaOH:** each $\mathrm{Na^+}$ ($50$) replaces a $\mathrm{H^+}$ ($350$): $\kappa$ falls. After the end point free $\mathrm{OH^-}$ ($199$): rises. V shape.
4. **Weak acid:** few ions at first, salt forms: slow rise, then fast rise.
5. The kink is the end point. No indicator needed, even in coloured solutions.

**⭐ Result**

$$\boxed{s=\frac{1000\thinspace (\kappa-\kappa_{water})}{\Lambda_m^\circ}}$$

**🔍 Test it**

AgCl: $s=1.3\times10^{-5}$ M, $K_{sp}=1.7\times10^{-10}$. The tables say $1.8\times10^{-10}$. Correct.

**⚠️ A common wrong idea**

"At the end point the conductivity is highest." There are the fewest fast ions: it is **lowest** for HCl + NaOH.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does the line for $\mathrm{AgNO_3}$ + KCl stay flat before the end point?

*Answer:* $\mathrm{K^+}$ ($73$) replaces $\mathrm{Ag^+}$ ($62$). Nearly the same speed.

**Step 1 (easy).** Saturated $\mathrm{CaF_2}$: $\kappa=3.86\times10^{-5}$, water $0.15\times10^{-5}$ S/cm, $\Lambda^\circ=230$. Find $s$.

*Answer:* $\frac{0.0371}{230}=\mathbf{1.6\times10^{-4}}$ M.

**Step 2 (medium).** Find $K_{sp}$ from it.

*Answer:* $4s^3=\mathbf{1.7\times10^{-11}}$.

**Step 3 (hard).** $50$ mL of $0.02$ M $\mathrm{Ba(OH)_2}$ are titrated with $\mathrm{H_2SO_4}$. Which shape has the curve, and what is special at the end point?

*Answer:* $\mathrm{BaSO_4}$ falls out **and** water forms: no ions are left. **V shape, down to nearly zero.**

</details>

🎯 **More of this kind:** [P23](./03-practice.md#p23--barium-sulphate) · [P45](./03-practice.md#p45--weak-acid-strong-base) · [M7](./02-solved-numericals.md#m7--silver-chloride-in-water) · [A14](./02-solved-numericals.md#a14--conductivity-curve)

---

<a id="l8"></a>
## 8. Counting electrons: Faraday

![8. Counting electrons: Faraday](./assets/learn/l8.webp)

🎬 **Moving picture.** Charge flows. Two electrons for each copper atom.

![Moving picture: plating](./assets/anim/plating.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Now we push: a battery forces electrons into the solution. Each $\mathrm{Ag^+}$ needs one electron, each $\mathrm{Cu^{2+}}$ two, each $\mathrm{Al^{3+}}$ three. Electrons are the **currency**, the metal is the goods.


**🤔 Think**

1. Charge: $Q=It$ (seconds!). Moles of electrons: $\frac{It}{96500}$.
2. Moles of substance: divide by the electrons per particle.
3. Mass: times $M$. Gas: times $22.4$ L (or the given molar volume).
4. $\mathrm{H_2}$ needs $2$, $\mathrm{O_2}$ needs $4$, $\mathrm{Cl_2}$ needs $2$ electrons.
5. Cells in series: the same electrons go through all of them.
6. Efficiency $80\%$: only $80\%$ of the electrons do this work.

**⭐ Result**

$$\boxed{n_e=\frac{It}F\qquad w=\frac{M}{n}\cdot n_e}$$

**🔍 Test it**

$96500$ C through copper solution: $\frac12$ mol $=31.75$ g. Double charge: $63.5$ g. Correct.

**⚠️ A common wrong idea**

"$1.19$ mg copper with $2$ A in $30$ minutes" (coaching notes). Estimate: $3600$ C are about $\frac1{27}$ mol electrons: about $1$ **g**.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The same charge flows through $\mathrm{Cu^+}$ and $\mathrm{Cu^{2+}}$ solutions. Which gives more copper?

*Answer:* $\mathrm{Cu^+}$: twice as much.

**Step 1 (easy).** $10$ A for $965$ s through molten $\mathrm{AlCl_3}$. Mass of Al?

*Answer:* $0.1$ mol electrons: $\frac{0.1}3\cdot27=\mathbf{0.9}$ g.

**Step 2 (medium).** How long must $5$ A flow to make $5.6$ L $\mathrm{Cl_2}$ (STP)?

*Answer:* $0.25$ mol, $0.5$ mol electrons: $\frac{48250}5=\mathbf{9650}$ s.

**Step 3 (hard).** Three cells in series: $\mathrm{AgNO_3}$, $\mathrm{CuSO_4}$, $\mathrm{Fe_2(SO_4)_3}$ (deposited as metal from $\mathrm{Fe^{3+}}$). $21.6$ g Ag. Find Cu, Fe ($M=56$).

*Answer:* $0.2$ mol electrons: Cu $\mathbf{6.35}$ g, Fe $\frac{0.2}3\cdot56=\mathbf{3.73}$ g.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--copper-plating) · [B13](./02-solved-numericals.md#b13--how-much-charge) · [P11](./03-practice.md#p11--time) · [P12](./03-practice.md#p12--silver) · [P24](./03-practice.md#p24--gas-volume) · [P25](./03-practice.md#p25--aluminium) · [P26](./03-practice.md#p26--silver-and-copper) · [P37](./03-practice.md#p37--chlorine-and-hydroxide) · [P38](./03-practice.md#p38--two-metals-together) · [M8](./02-solved-numericals.md#m8--three-cells-in-series) · [M9](./02-solved-numericals.md#m9--nickel-and-efficiency) · [A5](./02-solved-numericals.md#a5--alloy-on-the-cathode)

---

<a id="l9"></a>
## 9. Who comes first at the electrode?

![9. Who comes first at the electrode?](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

At the cathode wait $\mathrm{Na^+}$ and water. Both would take electrons. The one that pulls stronger is served first: water. So you get hydrogen, not sodium. In **molten** salt there is no water: then sodium comes.


**🤔 Think**

1. List everything that is there: ions of the salt **and** water.
2. **Cathode** (reduction): highest potential first. $\mathrm{Ag^+}$, $\mathrm{Cu^{2+}}$: metal. $\mathrm{Na^+}$, $\mathrm{K^+}$, $\mathrm{Mg^{2+}}$, $\mathrm{Al^{3+}}$: never, hydrogen instead.
3. **Anode** (oxidation): $\mathrm{Cl^-}$, $\mathrm{Br^-}$, $\mathrm{I^-}$: halogen. $\mathrm{SO_4^{2-}}$, $\mathrm{NO_3^-}$: oxygen from water.
4. By the numbers oxygen should win against chlorine ($1.23\lt1.36$). But its formation is slow and needs extra voltage.
5. What stays? NaCl: $\mathrm{Na^++OH^-}$: basic. $\mathrm{CuSO_4}$: $\mathrm{H_2SO_4}$: acidic.
6. An anode of copper dissolves itself: it is oxidised more easily than anything else there.

**⭐ Result**

$$\boxed{\text{NaCl solution}\to\mathrm{H_2+Cl_2+NaOH}\qquad\text{molten NaCl}\to\mathrm{Na+Cl_2}}$$

**🔍 Test it**

Litmus near the cathode of a salt solution turns blue. $\mathrm{2H_2O+2e^-\to H_2+2OH^-}$. Correct.

**⚠️ A common wrong idea**

"Aluminium is made from $\mathrm{AlCl_3}$ solution." One would get hydrogen. It needs **molten** $\mathrm{Al_2O_3}$ in cryolite.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\mathrm{Na_2SO_4}$ solution is electrolysed for a long time. What changes?

*Answer:* Only water disappears. The salt gets more concentrated.

**Step 1 (easy).** Products from $\mathrm{AgNO_3}$ solution with Pt electrodes?

*Answer:* **Ag and** $\mathbf{O_2}$. The rest becomes nitric acid.

**Step 2 (medium).** KI solution: products, and what does one see?

*Answer:* $\mathbf{H_2}$ **and** $\mathbf{I_2}$: brown at the anode; basic at the cathode.

**Step 3 (hard).** $1$ L of $0.01$ M $\mathrm{CuSO_4}$ (Pt) with $0.01$ F. Find the pH at the end.

*Answer:* $0.005$ mol Cu, and $\mathrm{2H_2O\to O_2+4H^++4e^-}$: $0.01$ mol $\mathrm{H^+}$: pH $\mathbf2$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--products) · [P13](./03-practice.md#p13--copper-electrodes) · [P39](./03-practice.md#p39--at-the-cathode) · [M10](./02-solved-numericals.md#m10--ph-after-electrolysis) · [A7](./02-solved-numericals.md#a7--matching-products)

---

<a id="l10"></a>
## 10. Batteries: reactions in a box

![10. Batteries: reactions in a box](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A battery is a galvanic cell that one can carry. Used up means: the substances have reacted. Some can be pushed back with current: rechargeable.


**🤔 Think**

1. **Dry cell:** zinc cup and $\mathrm{MnO_2}$. Not rechargeable. Voltage falls.
2. **Mercury cell:** $\mathrm{Zn+HgO\to ZnO+Hg}$: only solids and liquids: $Q=1$ always, voltage constant until the end.
3. **Lead battery:** Pb and $\mathrm{PbO_2}$ both become $\mathrm{PbSO_4}$. Sulphuric acid is used up: measure the density and you know how full it is.
4. **Fuel cell:** fuel is supplied from outside. $\mathrm{H_2}$ and $\mathrm{O_2}$ give water. No detour over heat, so up to $83\%$ efficiency possible.
5. Capacity in Ah: charge. Energy = charge · voltage.

**⭐ Result**

$$\boxed{\mathrm{Pb+PbO_2+2H_2SO_4\ \underset{charge}{\overset{discharge}{\rightleftharpoons}}\ 2PbSO_4+2H_2O}\qquad\eta=\frac{\Delta G}{\Delta H}}$$

**🔍 Test it**

Fuel cell: $\frac{237200}{2\cdot96500}=1.23$ V. The table: $1.23-0$. Correct.

**⚠️ A common wrong idea**

"When charging, the lead plate is still the anode." On charging, reduction happens at the Pb plate: it is the cathode then. (Its sign stays minus.)

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the density of the acid a measure for the charge?

*Answer:* Discharging uses heavy $\mathrm{H_2SO_4}$ and makes light water.

**Step 1 (easy).** How many coulomb are $2$ Ah?

*Answer:* $\mathbf{7200}$ C.

**Step 2 (medium).** A lead battery gives $48250$ C. How much Pb ($M=207$) has become $\mathrm{PbSO_4}$ at the anode?

*Answer:* $0.5$ mol electrons: $0.25$ mol: $\mathbf{51.8}$ g.

**Step 3 (hard).** A lead battery contains $3$ L of $5$ M $\mathrm{H_2SO_4}$. It delivers $10$ A for $16$ h. Find the new concentration (volume the same).

*Answer:* $576000$ C $=5.97$ mol electrons $=5.97$ mol acid (one per electron). $\frac{15-5.97}3=\mathbf{3.0}$ M.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--car-battery) · [P14](./03-practice.md#p14--constant-voltage) · [P27](./03-practice.md#p27--lead-battery) · [P40](./03-practice.md#p40--energy-of-a-car-battery) · [M11](./02-solved-numericals.md#m11--hydrogen-fuel-cell) · [A15](./02-solved-numericals.md#a15--breathing-on-the-space-station)

---

<a id="l11"></a>
## 11. Rust, and how to stop it

![11. Rust, and how to stop it](./assets/learn/l11.webp)

🎬 **Moving picture.** A drop on iron: iron dissolves in the middle, oxygen takes the electrons at the edge.

![Moving picture: rust](./assets/anim/rust.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A drop of water on iron is a battery. In the middle iron gives electrons. At the edge, where air comes in, oxygen takes them. The wire between is the iron itself.


**🤔 Think**

1. Anode: $\mathrm{Fe\to Fe^{2+}+2e^-}$. Cathode: $\mathrm{O_2+4H^++4e^-\to2H_2O}$.
2. Then air oxidises $\mathrm{Fe^{2+}}$ to $\mathrm{Fe^{3+}}$: brown $\mathrm{Fe_2O_3\cdot xH_2O}$.
3. No water or no oxygen: no rust. Salt makes the water conduct: faster. Acid gives $\mathrm{H^+}$: faster.
4. **Zinc** on iron: zinc has the lower potential, so zinc is the anode. The iron is safe even when scratched.
5. **Tin** on iron: iron is the anode. A scratch is a disaster.

**⭐ Result**

$$\boxed{\text{the metal with the lower }E^\circ\text{ is eaten}}$$

**🔍 Test it**

Ships carry zinc blocks. After some years the blocks are gone, the steel is not. Correct.

**⚠️ A common wrong idea**

"Any metal coat protects by covering only." Zinc protects also beside the scratch, by giving its electrons.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does aluminium not rust away, although $E^\circ=-1.66$ V?

*Answer:* Its oxide forms a tight skin. Rust is loose and lets air in.

**Step 1 (easy).** Iron touches copper in salt water. Which one corrodes?

*Answer:* **Iron** ($-0.44\lt0.34$).

**Step 2 (medium).** Find $E^\circ$ of the rust cell ($\mathrm{O_2/H_2O}$ $1.23$ V).

*Answer:* $1.23+0.44=\mathbf{1.67}$ V.

**Step 3 (hard).** $1.12$ g iron rust to $\mathrm{Fe^{2+}}$ in one day. Which mean current is that? ($M=56$)

*Answer:* $0.02$ mol, $0.04$ mol electrons: $\frac{3860}{86400}=\mathbf{0.045}$ A.

</details>

🎯 **More of this kind:** [P15](./03-practice.md#p15--protection) · [P28](./03-practice.md#p28--tin-or-zinc) · [A10](./02-solved-numericals.md#a10--rust)

---

<a id="l12"></a>
## 12. The same metal twice: concentration cells

![12. The same metal twice: concentration cells](./assets/learn/l12.webp)

🎬 **Moving picture.** Two silver electrodes, one thin, one strong solution. The cell makes both equal, then it is empty.

![Moving picture: concell](./assets/anim/concell.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two glasses with silver wires, left a thin, right a strong silver solution. Nature wants to mix. Left silver dissolves, right silver falls out, until both are equal. The electrons again take the wire.


**🤔 Think**

1. Same couple: $E^\circ=0$. Only Nernst is left: $E=\frac{0.0591}n\log\frac{C_{cathode}}{C_{anode}}$.
2. The thin side is the anode.
3. Hydrogen electrodes: $0.0591$ V for each unit of pH difference.
4. So a voltmeter finds an **unknown tiny concentration**: from it $K_{sp}$, $K_a$ or the constant of a complex.
5. AgCl electrode: the silver ion is limited by $K_{sp}$: $E^\circ(\mathrm{AgCl/Ag})=0.80+0.0591\log K_{sp}=0.22$ V.

**⭐ Result**

$$\boxed{E=\frac{0.0591}n\log\frac{C_{cathode}}{C_{anode}}\qquad E^\circ_{salt}=E^\circ_{ion}+\frac{0.0591}n\log K_{sp}}$$

**🔍 Test it**

$10^{-10}$ is $10$ steps of $0.059$: $0.8-0.59=0.21$ V. The table: $0.22$ V. Correct.

**⚠️ A common wrong idea**

"$E^\circ=0$, so no voltage." $E^\circ=0$ only says: at **equal** concentrations.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is the voltage of a concentration cell at the end?

*Answer:* Zero. Both sides are equal: $Q=1=K$.

**Step 1 (easy).** $\mathrm{Cu\thinspace |\thinspace Cu^{2+}(10^{-4})\thinspace ||\thinspace Cu^{2+}(1)\thinspace |\thinspace Cu}$. Find $E$.

*Answer:* $\frac{0.0591}2\cdot4=\mathbf{0.118}$ V.

**Step 2 (medium).** Two hydrogen electrodes ($1$ bar): pH $1$ and an unknown solution. $0.236$ V. Find the pH.

*Answer:* $\frac{0.236}{0.0591}=4$ units: pH $\mathbf5$.

**Step 3 (hard).** $E^\circ(\mathrm{Cu^{2+}/Cu})=0.34$ V, $K_{sp}(\mathrm{Cu(OH)_2})=10^{-19}$. Find $E$ of copper in contact with $\mathrm{Cu(OH)_2}$ at pH $14$.

*Answer:* $[\mathrm{OH^-}]=1$: $[\mathrm{Cu^{2+}}]=10^{-19}$. $0.34-0.02955\cdot19=\mathbf{-0.22}$ V.

</details>

🎯 **More of this kind:** [P29](./03-practice.md#p29--hydrogen-on-both-sides) · [P41](./03-practice.md#p41--pressure-cell) · [P42](./03-practice.md#p42--silver-chloride-electrode) · [M12](./02-solved-numericals.md#m12--only-the-concentration-differs) · [M13](./02-solved-numericals.md#m13--solubility-from-a-cell) · [A2](./02-solved-numericals.md#a2--two-acids-against-each-other) · [A11](./02-solved-numericals.md#a11--silver-complex)

---

<a id="l13"></a>
## 13. Adding potentials, and heat

![13. Adding potentials, and heat](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two stairs: first $1$ person goes down $77$ steps, then $2$ persons go up $44$ steps. The total work is not "$77-44$". You must count **persons times steps**. With electrons it is the same.


**🤔 Think**

1. $E^\circ$ is height, $n$ is the number of electrons, $nE^\circ$ is (minus) the energy in units of $F$.
2. Energies add: $n_3E_3=n_1E_1+n_2E_2$.
3. In a whole cell $n$ is the same on both sides: it cancels. Therefore cathode $-$ anode is allowed there.
4. **Disproportionation:** write the steps from high to low oxidation number. Right potential larger than the left one: the middle one falls apart.
5. **Heat:** $\Delta S^\circ=nF\frac{dE^\circ}{dT}$. Then $\Delta H^\circ=\Delta G^\circ+T\Delta S^\circ$.

**⭐ Result**

$$\boxed{E_3^\circ=\frac{n_1E_1^\circ+n_2E_2^\circ}{n_1+n_2}\qquad\Delta S^\circ=nF\frac{dE^\circ}{dT}}$$

**🔍 Test it**

$\mathrm{Fe^{3+}\to Fe}$: $\frac{1\cdot0.77+2\cdot(-0.44)}3=-0.037$ V. The table says $-0.04$ V. Correct.

**⚠️ A common wrong idea**

"$0.77-0.44=0.33$ V." Persons were not counted.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\mathrm{Fe^{3+}\overset{0.77}\to Fe^{2+}\overset{-0.44}\to Fe}$: does $\mathrm{Fe^{2+}}$ disproportionate?

*Answer:* No, the right one is smaller. The reverse runs: iron with $\mathrm{Fe^{3+}}$ gives $\mathrm{Fe^{2+}}$.

**Step 1 (easy).** $\mathrm{Sn^{4+}/Sn^{2+}}$ $0.15$, $\mathrm{Sn^{2+}/Sn}$ $-0.14$ V. Find $\mathrm{Sn^{4+}/Sn}$.

*Answer:* $\frac{0.30-0.28}4=\mathbf{0.005}$ V.

**Step 2 (medium).** $\mathrm{H_2O_2}$: $\mathrm{O_2\overset{0.70}\to H_2O_2\overset{1.76}\to H_2O}$ (two electrons each). Find $\mathrm{O_2/H_2O}$. Is $\mathrm{H_2O_2}$ stable?

*Answer:* $\frac{1.40+3.52}4=\mathbf{1.23}$ V. $1.76\gt0.70$: **no, it falls apart** (slowly).

**Step 3 (hard).** A cell ($n=2$) has $E^\circ=1.02$ V at $300$ K and $\frac{dE^\circ}{dT}=-5.0\times10^{-5}$ V/K. Find $\Delta H^\circ$.

*Answer:* $\Delta G=-196.9$ kJ, $\Delta S=-9.65$ J/K, $T\Delta S=-2.9$ kJ: $\mathbf{-199.8}$ kJ.

</details>

🎯 **More of this kind:** [P30](./03-practice.md#p30--iron-three-to-zero) · [P43](./03-practice.md#p43--chlorine-steps) · [P44](./03-practice.md#p44--zero-entropy) · [M14](./02-solved-numericals.md#m14--copper-in-two-steps) · [M15](./02-solved-numericals.md#m15--warmer-cell) · [A12](./02-solved-numericals.md#a12--manganese-steps) · [A13](./02-solved-numericals.md#a13--cell-and-temperature)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
