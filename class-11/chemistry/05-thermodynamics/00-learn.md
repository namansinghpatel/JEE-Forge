# Thermodynamics (Chemistry) — Learn It Step by Step

> **Start here if the chapter is new for you.** From "where does the heat of a flame come from?" to "will it happen at all?".
> You need only: $pV=nRT$, moles, energy in joule, $\ln$ and $\log$. $R=8.314$ J/(mol K) $=0.0821$ L atm/(mol K). $1$ L atm $=101.3$ J. All tables are for $25$ °C.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [The account, seen from the system](#l1)
2. [Work: pushing the air away](#l2)
3. [In one step or in many](#l3) 🎬
4. [Enthalpy: heat at open air](#l4) 🎬
5. [Measuring heat](#l5)
6. [Hess: the way does not matter](#l6) 🎬
7. [Bonds: breaking costs, forming pays](#l7) 🎬
8. [Round trips: crystals, solutions, resonance](#l8)
9. [Entropy: how many ways](#l9) 🎬
10. [Gibbs: one number decides](#l10) 🎬
11. [The valley: how far does it go?](#l11) 🎬
12. [Without heat: slow and sudden](#l12)
13. [Calculating entropy: find a slow detour](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. The account, seen from the system

![1. The account, seen from the system](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Draw a line around what interests you: the gas, the flask, the reaction. Inside is the **system**, outside the rest of the world. Whatever comes in through the line is plus. Whatever goes out is minus.


**🤔 Think**

1. **Open:** matter and energy cross the line (a cup of tea). **Closed:** only energy (a closed bottle). **Isolated:** nothing (a perfect flask).
2. Heat **in**: $q$ plus. Work done **on** the system: $w$ plus. Both fill the account $U$.
3. So $\Delta U=q+w$.
4. $U$ depends only on the **state**, not on the way there. $q$ and $w$ belong to the way. Like a mountain: the height is fixed, the length of your path is not.
5. **Extensive** things double with the amount ($U$, $V$, mass). **Intensive** ones do not ($T$, $p$, density).

**⭐ Result**

$$\boxed{\Delta U=q+w\qquad q,w\gt0:\text{ into the system}}$$

**🔍 Test it**

Gas gets $100$ J of heat and pushes with $40$ J: $w=-40$: $\Delta U=+60$ J. Correct.

**⚠️ A common wrong idea**

"The physics book has $\Delta U=Q-W$, so one of them is wrong." There $W$ is the work **by** the gas, here $w$ is the work **on** the gas. $w=-W$. Never mix both in one problem.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A thermos flask full of hot tea is shaken hard. Does its energy change?

*Answer:* Yes, a little up: work was done on it. No heat came in, but $w$ is positive.

**Step 1 (easy).** A system gives off $250$ J of heat, and $400$ J of work are done on it. Find $\Delta U$.

*Answer:* $-250+400=\mathbf{+150}$ **J**.

**Step 2 (medium).** A gas goes from A to B with $q=+300$ J, $w=-120$ J. It returns to A with $w=+50$ J. Find $q$ on the way back.

*Answer:* There: $\Delta U=+180$. Back: $-180=q+50$: $q=\mathbf{-230}$ **J**.

**Step 3 (hard).** Which are state functions, which are intensive: $H$, $q$, $\frac Um$, $T$, $w$, $pV$, $q+w$?

*Answer:* State functions: $\mathbf{H,\ \frac Um,\ T,\ pV,\ q+w}$ (it is $\Delta U$). Not $q$, not $w$ alone.

Intensive: $\mathbf{T}$ and $\mathbf{\frac Um}$ (amount divided by amount).

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--first-law) · [B4](./02-solved-numericals.md#b4--state-or-path) · [B5](./02-solved-numericals.md#b5--extensive-or-intensive) · [P1](./03-practice.md#p1--squeezing-a-gas) · [P3](./03-practice.md#p3--three-systems) · [P14](./03-practice.md#p14--left-alone)

---

<a id="l2"></a>
## 2. Work: pushing the air away

![2. Work: pushing the air away](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Zinc in acid gives off hydrogen. The new gas has to push the air away to get room. This costs energy, although you do not see any machine. The gas works against the pressure **outside**.


**🤔 Think**

1. Force against the piston: $p_{ext}\cdot A$. Way: $\Delta x$. Work: $p_{ext}\cdot\Delta V$.
2. The gas grows: it **gives** work: minus. So $w=-p_{ext}\Delta V$.
3. Take the pressure **outside**: only what pushes back costs work.
4. Into empty space nobody pushes back: $w=0$, however far it flies.
5. New gas at constant $p$ and $T$: $p\Delta V=\Delta n_gRT$. At $25$ °C each mole of new gas costs $2.48$ kJ.

**⭐ Result**

$$\boxed{w=-p_{ext}\Delta V=-\Delta n_gRT\ \text{(constant }p,T)\qquad1\ \mathrm{L\thinspace atm}=101.3\ \mathrm J}$$

**🔍 Test it**

$101\thinspace325\ \mathrm{Pa}\cdot10^{-3}\ \mathrm{m^3}=101.3$ J. Correct.

**⚠️ A common wrong idea**

Using the pressure of the gas **inside**. A gas of $10$ atm that bursts into air of $1$ atm works only against $1$ atm.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does the reaction in a closed steel vessel do any work?

*Answer:* No. The volume cannot change: $\Delta V=0$, so $w=0$.

**Step 1 (easy).** A gas grows from $2$ to $5$ L against $2$ atm. Find $w$ in joule.

*Answer:* $-6$ L atm $=\mathbf{-608}$ **J**.

**Step 2 (medium).** $6.5$ g of zinc ($65$) dissolve in acid in an open beaker at $300$ K. Find the work.

*Answer:* $0.1$ mol $\mathrm{H_2}$: $w=-0.1\cdot8.314\cdot300=\mathbf{-249}$ **J**.

**Step 3 (hard).** The same zinc dissolves (a) in a closed vessel, (b) in an open vessel on a mountain with $0.5$ atm, at $300$ K. Find $w$.

*Answer:* (a) $\mathbf0$. (b) **Also** $\mathbf{-249}$ **J**: half the pressure, but twice the volume: $p\Delta V=\Delta n_gRT$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--work-of-expansion) · [B3](./02-solved-numericals.md#b3--into-empty-space) · [P2](./03-practice.md#p2--units-of-work)

---

<a id="l3"></a>
## 3. In one step or in many

![3. In one step or in many](./assets/learn/l3.webp)

🎬 **Moving picture.** Sand is taken off the piston: all at once, in few steps, grain by grain. The more steps, the more work the gas gives.

![Moving picture: steps](./assets/anim/steps.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A piston carries a heap of sand. Take it off all at once: the gas pushes against little. Take it off **grain by grain**: the gas always has to lift nearly as much as it can. This gives the most work.


**🤔 Think**

1. One step: outside at once the small final pressure $p_2$: $w=-p_2(V_2-V_1)$: a flat rectangle.
2. Two steps: two rectangles, more area. Infinitely many: the whole area under the curve.
3. This limit is **reversible**: outside always just as strong as inside. One grain more, and it runs back.
4. The area at constant $T$: $w=-nRT\ln\frac{V_2}{V_1}$.
5. Ideal gas, constant $T$: $\Delta U=0$ and $\Delta H=0$ on **every** way. So $q=-w$.

**⭐ Result**

$$\boxed{w_{rev}=-nRT\ln\frac{V_2}{V_1}=-2.303\thinspace nRT\log\frac{V_2}{V_1}\qquad\text{expansion: most work}}$$

**🔍 Test it**

Doubling: slow $0.693\thinspace nRT$, one step $\frac12nRT$. More for slow. Pressing back: slow $0.693$, one step $1$: **least** for slow. Correct.

**⚠️ A common wrong idea**

"Irreversible, so $\Delta U$ is not zero." $U$ depends only on $T$. If $T$ is the same at the end, $\Delta U=0$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A gas is expanded in one step and pressed back in one step (constant $T$). Is everything as before?

*Answer:* The gas yes. The surroundings no: you put in more work than you got back. The rest is heat outside.

**Step 1 (easy).** $1$ mol at $300$ K expands reversibly from $10$ to $20$ L. Find $w$ and $q$.

*Answer:* $-8.314\cdot300\cdot0.693=\mathbf{-1729}$ **J**. $q=\mathbf{+1729}$ **J**.

**Step 2 (medium).** The same in one step against the final pressure.

*Answer:* $w=-p_2\cdot10$ L with $p_2=\frac{RT}{20\ \mathrm L}$: $-\frac{RT}2=\mathbf{-1247}$ **J**.

**Step 3 (hard).** $1$ mol, $300$ K, from $4$ atm to $1$ atm: in one step, in two steps ($4\to2\to1$), and reversibly.

*Answer:* Each step: $w=-RT\left(1-\frac{p_{after}}{p_{before}}\right)$.

One: $-\frac34RT=\mathbf{-1871}$. Two: $-\left(\frac12+\frac12\right)RT=\mathbf{-2494}$. Slow: $-RT\ln4=\mathbf{-3458}$ **J**.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1--slow-expansion-at-constant-temperature) · [M2](./02-solved-numericals.md#m2--fast-or-slow) · [P16](./03-practice.md#p16--larger-expansion) · [P42](./03-practice.md#p42--pushing-hard) · [A1](./02-solved-numericals.md#a1--one-step-two-steps-many-steps) · [A8](./02-solved-numericals.md#a8--slow-expansion-what-is-true)

---

<a id="l4"></a>
## 4. Enthalpy: heat at open air

![4. Enthalpy: heat at open air](./assets/learn/l4.webp)

🎬 **Moving picture.** The same reaction in steel and under a free piston. In the open one the new gas must lift the piston. So less heat comes out.

![Moving picture: vessels](./assets/anim/vessels.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Most reactions run in open vessels. There the system also has to push the air. So the heat you feel is not quite $\Delta U$. For daily use one invents a new account that has this push already in it: $H$.


**🤔 Think**

1. **Closed steel vessel:** no work. The heat is $\Delta U$: $q_V=\Delta U$.
2. **Open:** $\Delta U=q-p\Delta V$. So $q_p=\Delta U+p\Delta V$.
3. Define $H=U+pV$. Then $q_p=\Delta H$. Nothing mysterious: energy **plus** the room it needs.
4. $p\Delta V=\Delta n_gRT$. Count only **gases**: products minus reactants.
5. $\Delta H\lt0$: heat comes out (**exothermic**). $\Delta H\gt0$: heat goes in (**endothermic**).
6. Ideal gas, only $T$ changes: $\Delta U=nC_V\Delta T$ and $\Delta H=nC_p\Delta T$, on every way. $C_p=C_V+R$.

**⭐ Result**

$$\boxed{q_p=\Delta H\qquad q_V=\Delta U\qquad\Delta H=\Delta U+\Delta n_gRT}$$

**🔍 Test it**

$\mathrm{H_2+Cl_2\to2HCl}$: $\Delta n_g=0$: no push, $\Delta H=\Delta U$. Correct.

**⚠️ A common wrong idea**

Counting liquids and solids in $\Delta n_g$, or taking $R=8.314$ with kJ. $RT$ at $25$ °C is $2.48$ **kJ**.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\Delta n_g$ is negative. Which is larger in size for an exothermic reaction: the heat in the open vessel or in the steel one?

*Answer:* In the open one. The air presses the shrinking gas together: this work comes out as extra heat.

**Step 1 (easy).** $\mathrm{N_2+3H_2\to2NH_3}$: $\Delta H=-92.2$ kJ at $298$ K. Find $\Delta U$.

*Answer:* $\Delta n_g=-2$: $-92.2+2\cdot2.48=\mathbf{-87.2}$ **kJ**.

**Step 2 (medium).** Liquid benzene burns to $\mathrm{CO_2}$ and liquid water: $\Delta U=-3264$ kJ/mol. Find $\Delta H$.

*Answer:* $\mathrm{C_6H_6+7.5O_2\to6CO_2+3H_2O}$: $\Delta n_g=-1.5$. $-3264-3.7=\mathbf{-3267.7}$ **kJ**.

**Step 3 (hard).** $1$ mol of $\mathrm{N_2}$ is heated from $300$ to $400$ K at constant pressure. Find $q$, $w$, $\Delta U$, $\Delta H$.

*Answer:* $q=\Delta H=\frac72R\cdot100=\mathbf{2910}$ **J**. $w=-R\cdot100=\mathbf{-831}$ **J**. $\Delta U=\mathbf{2079}$ **J** ($=\frac52R\cdot100$).

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--enthalpy-and-internal-energy) · [M4](./02-solved-numericals.md#m4--from-internal-energy-to-enthalpy) · [M13](./02-solved-numericals.md#m13--energy-of-evaporation) · [P6](./03-practice.md#p6--counting-gas-moles) · [P15](./03-practice.md#p15--heating-at-constant-volume) · [P17](./03-practice.md#p17--methane-at-constant-volume) · [P30](./03-practice.md#p30--heating-at-constant-pressure)

---

<a id="l5"></a>
## 5. Measuring heat

![5. Measuring heat](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You cannot see heat, but you can catch it in water. Burn something below a pot of water and read the thermometer. How warm it gets tells you how much heat came.


**🤔 Think**

1. Water takes $4.18$ J per gram and kelvin: $q=mc\Delta T$. A whole apparatus: $q=C\Delta T$.
2. What the water **gets**, the reaction **loses**: $q_{reaction}=-C\Delta T$.
3. Then divide by the **moles**: kJ/mol.
4. Steel vessel (bomb): gives $\Delta U$. Open cup: gives $\Delta H$.
5. Strong acid with strong base: always the same reaction, $\mathrm{H^++OH^-\to H_2O}$, always $-57.1$ kJ/mol. Weak ones give less: part is used to split them. (HF is an exception.)

**⭐ Result**

$$\boxed{q=mc\Delta T\qquad q_{reaction}=-C\Delta T\qquad\Delta H\text{ or }\Delta U=\frac{q_{reaction}}n}$$

**🔍 Test it**

Hot and cold water, equal amounts: loss = gain gives the middle temperature. Correct.

**⚠️ A common wrong idea**

Forgetting the minus: the water gets warmer ($\Delta T\gt0$), so the reaction is **exothermic** ($\Delta H\lt0$).

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Twice as much of both solutions, acid and base, at the same strength. How does the rise in temperature change?

*Answer:* Not at all: twice the heat, but also twice the water.

**Step 1 (easy).** $200$ g of water are to be warmed by $10$ K. How much heat?

*Answer:* $200\cdot4.18\cdot10=\mathbf{8.36}$ **kJ**.

**Step 2 (medium).** $100$ mL of $1$ M HCl and $100$ mL of $1$ M NaOH. By how much does the temperature rise? (Take it as water.)

*Answer:* $0.1$ mol: $5710$ J into $200$ g: $\frac{5710}{836}=\mathbf{6.8}$ **K**.

**Step 3 (hard).** $2.3$ g of ethanol burn in a bomb with $C=8.0$ kJ/K. It gets $8.5$ K warmer. Find $\Delta U$ and $\Delta H$ per mole ($298$ K).

*Answer:* $68$ kJ for $0.05$ mol: $\Delta U=\mathbf{-1360}$ **kJ/mol**.

$\mathrm{C_2H_5OH(l)+3O_2\to2CO_2+3H_2O(l)}$: $\Delta n_g=-1$: $\Delta H=\mathbf{-1362}$ **kJ/mol**.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--warming-a-metal) · [B9](./02-solved-numericals.md#b9--heat-from-a-given-mass) · [B12](./02-solved-numericals.md#b12--neutralisation) · [M3](./02-solved-numericals.md#m3--bomb-calorimeter) · [M12](./02-solved-numericals.md#m12--mixing-hot-and-cold-water) · [M14](./02-solved-numericals.md#m14--weak-acid) · [P4](./03-practice.md#p4--cooling-salt) · [P5](./03-practice.md#p5--heating-water) · [P9](./03-practice.md#p9--spirit-lamp) · [P20](./03-practice.md#p20--hot-copper-in-water) · [P26](./03-practice.md#p26--warm-neutralisation) · [P34](./03-practice.md#p34--best-fuel-by-mass) · [A12](./02-solved-numericals.md#a12--fuel-for-a-climber)

---

<a id="l6"></a>
## 6. Hess: the way does not matter

![6. Hess: the way does not matter](./assets/learn/l6.webp)

🎬 **Moving picture.** Two walkers climb down from the same hut to the same valley. One goes straight, one over a middle station. The height is the same.

![Moving picture: hess](./assets/anim/hess.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You cannot measure how much heat $\mathrm{C+\frac12O_2\to CO}$ gives: always some $\mathrm{CO_2}$ forms. But you can measure two **other** ways and subtract. Height is height, whichever path you take.


**🤔 Think**

1. $H$ belongs to the state. So $\Delta H$ is the same in one step or in ten.
2. Equations may be treated like numbers: turn round: change the sign. Double: double $\Delta H$. Add: add.
3. One common sea level is handy: the **elements**. $\Delta_fH$: one mole of the substance from its elements. For the elements themselves: $0$ (in the most stable form: graphite, $\mathrm{O_2}$, $\mathrm{Br_2(l)}$).
4. Every reaction: down to the elements, up to the products: products minus reactants.
5. With heats of **burning** the common level is below (ash): so reactants minus products.

**⭐ Result**

$$\boxed{\Delta H=\sum\Delta_fH(\text{prod.})-\sum\Delta_fH(\text{react.})=\sum\Delta_cH(\text{react.})-\sum\Delta_cH(\text{prod.})}$$

**🔍 Test it**

$\mathrm{C\to CO_2}$: $-393.5$. $\mathrm{CO\to CO_2}$: $-283.0$. So $\mathrm{C\to CO}$: $-110.5$. Table: $-110.5$. Correct.

**⚠️ A common wrong idea**

Not looking at the **state**: liquid water $-285.8$, steam $-241.8$ kJ/mol. The difference of $44$ is the evaporation.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $\Delta_fH$ of ozone not zero? It is an element, too.

*Answer:* Not in its most stable form. That is $\mathrm{O_2}$. To make ozone costs energy ($+143$).

**Step 1 (easy).** $\mathrm{CH_4+2O_2\to CO_2+2H_2O(l)}$ with $\Delta_fH$: $-74.8$, $-393.5$, $-285.8$. Find $\Delta H$.

*Answer:* $-393.5-571.6+74.8=\mathbf{-890.3}$ **kJ**.

**Step 2 (medium).** $\mathrm{Fe_2O_3+3CO\to2Fe+3CO_2}$ with $-824.2$, $-110.5$, $-393.5$. Find $\Delta H$.

*Answer:* $-1180.5-(-824.2-331.5)=\mathbf{-24.8}$ **kJ**.

**Step 3 (hard).** Acetylene gives $1300$ kJ/mol when it burns (liquid water). Find $\Delta_fH$ and explain why it burns so hot.

*Answer:* $\mathrm{2C+H_2\to C_2H_2}$: $2(-393.5)+(-285.8)-(-1300)=\mathbf{+227}$ **kJ/mol**.

It lies **above** its elements. This stored energy comes out in addition.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--burning-methane) · [B10](./02-solved-numericals.md#b10--hesss-law) · [M5](./02-solved-numericals.md#m5--formation-from-combustion) · [M15](./02-solved-numericals.md#m15--thermite) · [P7](./03-practice.md#p7--zero-by-definition) · [P8](./03-practice.md#p8--reverse-and-halve) · [P18](./03-practice.md#p18--water-gas) · [P19](./03-practice.md#p19--formation-of-ethanol) · [P25](./03-practice.md#p25--diamond-into-graphite)

---

<a id="l7"></a>
## 7. Bonds: breaking costs, forming pays

![7. Bonds: breaking costs, forming pays](./assets/learn/l7.webp)

🎬 **Moving picture.** First the bonds of hydrogen and chlorine are broken: energy goes in. Then two H–Cl bonds form: more comes out.

![Moving picture: bonds](./assets/anim/bonds.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Where does the heat of a flame come from? Not from breaking bonds! Pulling two magnets apart **costs** effort. Heat comes when atoms snap together into **stronger** pairs.


**🤔 Think**

1. Bond enthalpy: energy to break one mole of this bond in the **gas**. Always positive.
2. Pay for all old bonds, then get back for all new ones.
3. $\Delta H$ = broken − formed. (Look: the opposite order to $\Delta_fH$!)
4. Only gases. For liquids first add the evaporation.
5. Tables hold **mean** values: so this is an estimate. Hess is exact.

**⭐ Result**

$$\boxed{\Delta H=\sum(\text{broken})-\sum(\text{formed})}$$

**🔍 Test it**

$\mathrm{H_2+Cl_2\to2HCl}$: $436+242-2\cdot431=-184$ kJ. Measured $-184.6$. Correct.

**⚠️ A common wrong idea**

"The energy is stored **in** the bonds and comes out when they break." The opposite. ATP and petrol give energy because the **new** bonds are stronger.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\mathrm{N_2}$ hardly reacts. What does its bond enthalpy ($946$) say about that?

*Answer:* The triple bond is one of the strongest of all. The first payment is enormous.

**Step 1 (easy).** $\mathrm{H_2+Br_2(g)\to2HBr}$ with $436$, $193$, $366$. Find $\Delta H$.

*Answer:* $629-732=\mathbf{-103}$ **kJ**.

**Step 2 (medium).** $\mathrm{CH_4+Cl_2\to CH_3Cl+HCl}$: C–H $414$, Cl–Cl $242$, C–Cl $330$, H–Cl $431$.

*Answer:* Only what changes: $414+242-330-431=\mathbf{-105}$ **kJ**.

**Step 3 (hard).** $\Delta_fH$ of ammonia is $-46$ kJ/mol. N≡N $946$, H–H $436$. Find the mean N–H bond enthalpy.

*Answer:* $\frac12\cdot946+\frac32\cdot436-3x=-46$: $3x=1173$: $x=\mathbf{391}$ **kJ/mol**.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--bond-enthalpies) · [M6](./02-solved-numericals.md#m6--adding-hydrogen-to-ethene) · [M7](./02-solved-numericals.md#m7--average-ch-bond) · [P13](./03-practice.md#p13--ammonia-from-bonds) · [P23](./03-practice.md#p23--the-oh-bond) · [P45](./03-practice.md#p45--the-cc-bond-in-ethane)

---

<a id="l8"></a>
## 8. Round trips: crystals, solutions, resonance

![8. Round trips: crystals, solutions, resonance](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

How strongly do the ions hold together in table salt? Nobody can take a crystal apart into free ions and measure it. But walk once around the circle: five steps are known, the sixth follows.


**🤔 Think**

1. **Born–Haber:** elements → gas atoms → ions → crystal. The sum must be $\Delta_fH$.
2. Metal: sublime, then ionise. Non-metal: split (**half** a molecule for one atom), then add the electron.
3. **Dissolving:** break the crystal ($+$), then water surrounds the ions ($-$). Both numbers are huge, the difference is small.
4. **Resonance energy:** how much lower the real molecule lies than the drawn one. Compare the heat of hydrogenation.
5. **Other temperature:** also a round trip: $\Delta H_2=\Delta H_1+\Delta C_p(T_2-T_1)$.

**⭐ Result**

$$\boxed{\Delta_fH=\Delta_{sub}H+IE+\tfrac12\Delta_{bond}H+\Delta_{eg}H-\Delta_{lattice}H\qquad\Delta_{sol}H=\Delta_{lattice}H+\Delta_{hyd}H}$$

(Lattice: crystal → free ions, so $+$.)

**🔍 Test it**

NaCl: $108.4+495.8+121-348.6-787.6=-411.0$. Measured $-411.2$. Correct.

**⚠️ A common wrong idea**

Taking the **whole** bond enthalpy of $\mathrm{Cl_2}$ for one Cl atom. In $\mathrm{MgCl_2}$ you need it whole, plus **two** electron gains and both ionisations.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Dissolving ammonium nitrate makes the water cold. What does this tell you about the two steps?

*Answer:* Breaking the crystal costs more than the water gives back: $\Delta_{sol}H\gt0$. It still dissolves: disorder helps (next lessons).

**Step 1 (easy).** NaCl: lattice $+788$, hydration $-784$ kJ/mol. Find $\Delta_{sol}H$. Does the water get warm or cold?

*Answer:* $\mathbf{+4}$ **kJ/mol**: a very little **colder**.

**Step 2 (medium).** KCl: $\Delta_fH=-437$, sublimation $89$, $IE$ $419$, $\mathrm{Cl_2}$ $242$, electron gain $-349$. Find the lattice enthalpy.

*Answer:* $89+419+121-349+437=\mathbf{717}$ **kJ/mol**.

**Step 3 (hard).** Cyclohexene gives $119.6$ kJ/mol with hydrogen, benzene $208$ (to cyclohexane). Find the resonance energy.

*Answer:* Three separate double bonds would give $3\cdot119.6=358.8$. Real: $208$.

$\mathbf{151}$ **kJ/mol** lower than drawn.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5--bornhaber-cycle) · [A6](./02-solved-numericals.md#a6--resonance-energy-of-benzene) · [A10](./02-solved-numericals.md#a10--reaction-enthalpy-when-it-is-hot) · [A14](./02-solved-numericals.md#a14--water-in-a-crystal) · [P31](./03-practice.md#p31--two-electrons-for-oxygen) · [P35](./03-practice.md#p35--dissolving-common-salt)

---

<a id="l9"></a>
## 9. Entropy: how many ways

![9. Entropy: how many ways](./assets/learn/l9.webp)

🎬 **Moving picture.** Heat a crystal. First the particles only tremble at their places. Then they glide. At last they fly. Each time there are more ways.

![Moving picture: melt](./assets/anim/melt.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Ice melts in a warm room, though this **needs** heat. So "downhill in energy" cannot be the only rule. There is a second one: nature goes to what can be done in **more ways**.


**🤔 Think**

1. Ordered: few ways. Disordered: very many. **Entropy** $S$ measures the number of ways.
2. It grows: solid → liquid → gas; more gas moles; more space; warmer; mixed.
3. Heat brings disorder, more so in the cold: $\Delta S=\frac{q_{rev}}T$.
4. Melting or boiling at its own point: $\Delta S=\frac{\Delta H}T$.
5. **Second law:** the **total** (system + surroundings) grows in everything that happens by itself. The surroundings get the heat: $\Delta S_{surr}=-\frac{\Delta H}T$.

**⭐ Result**

$$\boxed{\Delta S=\frac{q_{rev}}T\qquad\Delta S_{total}=\Delta S_{sys}+\Delta S_{surr}\gt0}$$

**🔍 Test it**

Ice at $0$ °C: $\frac{6010}{273}=+22$, room at $0$ °C: $-22$: total $0$: balance: exactly at the melting point. Correct.

**⚠️ A common wrong idea**

"Entropy can never fall." In the **system** it may: water freezes. But then the surroundings gain more.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Has an element like $\mathrm{O_2}$ at $25$ °C the entropy zero, as its $\Delta_fH$ is zero?

*Answer:* No. $S$ is counted from the perfect crystal at $0$ K. Everything warm has a positive $S$ ($\mathrm{O_2}$: $205$ J/(K mol)).

**Step 1 (easy).** Sign of $\Delta S$: (a) $\mathrm{CaCO_3\to CaO+CO_2}$, (b) $\mathrm{N_2+3H_2\to2NH_3}$, (c) sugar dissolves.

*Answer:* (a) **plus**: gas appears. (b) **minus**: four gas moles become two. (c) **plus**: mixed.

**Step 2 (medium).** Boiling ethanol: $38.6$ kJ/mol at $78$ °C. Find $\Delta S$.

*Answer:* $\frac{38\thinspace600}{351}=\mathbf{110}$ **J/(K mol)**.

**Step 3 (hard).** $1000$ J flow from a body at $400$ K to one at $300$ K. Show that this may happen, and that the reverse may not.

*Answer:* $-\frac{1000}{400}+\frac{1000}{300}=-2.50+3.33=\mathbf{+0.83}$ **J/K**: allowed.

Reverse: $-0.83$: forbidden.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--entropy-of-melting) · [B15](./02-solved-numericals.md#b15--sign-of-the-entropy-change) · [M8](./02-solved-numericals.md#m8--from-ice-to-steam) · [P10](./03-practice.md#p10--more-entropy) · [P12](./03-practice.md#p12--boiling-benzene) · [P24](./03-practice.md#p24--entropy-of-a-reaction) · [P44](./03-practice.md#p44--heat-flows-down)

---

<a id="l10"></a>
## 10. Gibbs: one number decides

![10. Gibbs: one number decides](./assets/learn/l10.webp)

🎬 **Moving picture.** Two teams pull: heat and disorder. With rising temperature the disorder team gets stronger. At one temperature both are equal.

![Moving picture: gibbs](./assets/anim/gibbs.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two wishes: give off energy, and gain disorder. If both agree, it happens. If they disagree, the **temperature** is the judge. Gibbs put both into one number.


**🤔 Think**

1. Total entropy: $\Delta S-\frac{\Delta H}T\gt0$. Multiply by $-T$: $\Delta H-T\Delta S\lt0$.
2. Name it $\Delta G$. Now you look only at the **system**.
3. $\Delta G\lt0$: runs by itself. $=0$: balance. $\gt0$: runs backwards.
4. $T$ stands only at $\Delta S$: hot, disorder decides. Cold, the heat decides.
5. Both signs equal: a change-over at $T=\frac{\Delta H}{\Delta S}$.

**⭐ Result**

$$\boxed{\Delta G=\Delta H-T\Delta S\lt0\qquad T_{change}=\frac{\Delta H}{\Delta S}}$$

$-,+$: always. $+,-$: never. $-,-$: when cold. $+,+$: when hot.

**🔍 Test it**

Ice: $\Delta H=6010$, $\Delta S=22.0$: $T=273$ K. Correct.

**⚠️ A common wrong idea**

"$\Delta G\lt0$, so it goes fast." Diamond should become graphite. You can wait for ever. $\Delta G$ says **whether**, not **when**.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Units trap: why does one so often get nonsense in $\Delta H-T\Delta S$?

*Answer:* $\Delta H$ is given in **kJ**, $\Delta S$ in **J**/K. Change one of them first.

**Step 1 (easy).** $\Delta H=-50$ kJ, $\Delta S=-100$ J/K. Find $\Delta G$ at $300$ K. Up to which temperature does it run?

*Answer:* $-50+30=\mathbf{-20}$ **kJ**. Below $\frac{50\thinspace000}{100}=\mathbf{500}$ **K**.

**Step 2 (medium).** $\mathrm{CaCO_3\to CaO+CO_2}$: $+178.3$ kJ, $+160.5$ J/K. From which temperature on (at $1$ bar)?

*Answer:* $\frac{178\thinspace300}{160.5}=\mathbf{1111}$ **K** (about $840$ °C).

**Step 3 (hard).** $\Delta G$ is $+10$ kJ at $300$ K and $-5$ kJ at $400$ K. Find $\Delta S$, $\Delta H$ and the change-over (both taken as constant).

*Answer:* Slope: $-\Delta S=\frac{-15}{100}$: $\Delta S=\mathbf{+150}$ **J/K**. $\Delta H=10+45=\mathbf{+55}$ **kJ**.

$\frac{55\thinspace000}{150}=\mathbf{367}$ **K**.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--gibbs-energy-of-ammonia) · [M9](./02-solved-numericals.md#m9--when-does-limestone-break-up) · [M10](./02-solved-numericals.md#m10--boiling-water) · [P11](./03-practice.md#p11--always-spontaneous) · [P21](./03-practice.md#p21--change-over-temperature) · [P27](./03-practice.md#p27--too-hot) · [P28](./03-practice.md#p28--limestone-at-1000-k) · [P29](./03-practice.md#p29--boiling-point-of-mercury) · [P37](./03-practice.md#p37--matching-signs) · [P40](./03-practice.md#p40--hydrogen-on-the-sun)

---

<a id="l11"></a>
## 11. The valley: how far does it go?

![11. The valley: how far does it go?](./assets/learn/l11.webp)

🎬 **Moving picture.** G falls when the reaction starts, from both sides. The ball stops at the lowest point: the balance. There Q equals K.

![Moving picture: valley](./assets/anim/valley.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\Delta G^\circ$ is positive: does nothing happen at all? Something does. Pure reactant is **never** the lowest point, because a little mixing always brings disorder. The mixture rolls into a valley.


**🤔 Think**

1. $\Delta G$ depends on how much is already changed: $\Delta G=\Delta G^\circ+RT\ln Q$.
2. $Q$: products over reactants **now**. At the start $Q=0$: $\ln Q\to-\infty$: it always starts.
3. It rolls until $\Delta G=0$. There $Q=K$: $\Delta G^\circ=-RT\ln K$.
4. So $\Delta G^\circ$ tells **where** the valley lies. Negative: near the products.
5. At $25$ °C: $\Delta G^\circ=-5.71\log K$ kJ: every $5.71$ kJ is a factor of ten.

**⭐ Result**

$$\boxed{\Delta G=RT\ln\frac QK\qquad\Delta G^\circ=-RT\ln K=-5.71\log K\ \mathrm{kJ}\ (298\ \mathrm K)}$$

**🔍 Test it**

$K=1$: $\Delta G^\circ=0$: valley in the middle. $Q\lt K$: $\Delta G\lt0$: forward. Correct.

**⚠️ A common wrong idea**

"At equilibrium $\Delta G^\circ=0$." No: $\Delta G=0$. $\Delta G^\circ$ is a fixed number of the reaction.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The body builds large molecules, although this has $\Delta G^\circ\gt0$. How?

*Answer:* It couples it with a second reaction that falls deeply (ATP). Only the **sum** must be negative.

**Step 1 (easy).** $K=1000$ at $298$ K. Find $\Delta G^\circ$.

*Answer:* $-5.71\cdot3=\mathbf{-17.1}$ **kJ/mol**.

**Step 2 (medium).** $\Delta G^\circ=+11.4$ kJ/mol at $298$ K. Find $K$. In which direction does a mixture with $Q=10^{-4}$ run?

*Answer:* $\log K=-2$: $K=\mathbf{10^{-2}}$. $Q\lt K$: **forward**. ($\Delta G=5.71\cdot(-4+2)=-11.4$ kJ.)

**Step 3 (hard).** Glucose + phosphate: $+13.8$ kJ/mol. ATP splitting: $-30.5$. Find $K$ for the coupled reaction and compare with the uncoupled ($298$ K).

*Answer:* Sum $-16.7$: $\log K=2.92$: $K=\mathbf{840}$. Alone: $\log K=-2.42$: $\mathbf{0.0038}$. ATP helps by a factor of $2\cdot10^5$.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11--from-gibbs-energy-to-k) · [P22](./03-practice.md#p22--from-k-to-gibbs-energy) · [P41](./03-practice.md#p41--coupled-reactions-in-the-body) · [P43](./03-practice.md#p43--equilibrium-at-another-temperature) · [A11](./02-solved-numericals.md#a11--brown-gas)

---

<a id="l12"></a>
## 12. Without heat: slow and sudden

![12. Without heat: slow and sudden](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The gas is wrapped so that no heat comes through. It expands and pays for the work from its **own** energy: it gets cold. Does it matter whether it goes slowly or suddenly? Very much.


**🤔 Think**

1. $q=0$: $w=\Delta U=nC_V(T_2-T_1)$, always, slow or sudden.
2. **Slow** (reversible): $TV^{\gamma-1}$ and $pV^\gamma$ stay constant.
3. **Sudden** against a constant $p_{ext}$: these laws do **not** hold. Set both forms of the work equal: $nC_V(T_2-T_1)=-p_{ext}(V_2-V_1)$, with $V=\frac{nRT}p$.
4. Slow gives more work, so it cools **more**.
5. Into a vacuum: $w=0$, $q=0$: $T$ stays (ideal gas).
6. **Cycle:** $\Delta U=0$; work = enclosed area. Clockwise: the gas gives work ($w\lt0$).

**⭐ Result**

$$\boxed{w=nC_V\Delta T\qquad\text{slow: }pV^\gamma=\text{const.}\qquad\text{sudden: }nC_V(T_2-T_1)=-p_{ext}(V_2-V_1)}$$

**🔍 Test it**

Same final pressure: slow $131$ K, sudden $195$ K, vacuum $300$ K (rungs below). More work, colder. Correct.

**⚠️ A common wrong idea**

Using $pV^\gamma=$ constant for "suddenly" or "against a constant pressure of $1$ atm". This is the favourite trap in JEE Advanced.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two samples start equally and expand without heat to the **same volume**, one slowly, one suddenly. Which has the higher final pressure?

*Answer:* The sudden one: it is warmer, and at the same volume warmer means more pressure.

**Step 1 (easy).** $2$ mol of helium expand without heat and cool by $100$ K. Find $w$.

*Answer:* $2\cdot\frac32R\cdot(-100)=\mathbf{-2494}$ **J**.

**Step 2 (medium).** Helium at $300$ K expands **slowly** without heat from $8$ to $1$ atm. Find $T_2$.

*Answer:* $T\propto p^{(\gamma-1)/\gamma}=p^{0.4}$: $300\cdot8^{-0.4}=\mathbf{131}$ **K**.

**Step 3 (hard).** The same, but **suddenly** against $1$ atm.

*Answer:* $\frac32R(T_2-300)=-1\cdot\left(\frac{RT_2}1-\frac{R\cdot300}8\right)$.

$1.5T_2-450=-T_2+37.5$: $T_2=\mathbf{195}$ **K**.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2--round-trip-on-a-pv-diagram) · [A3](./02-solved-numericals.md#a3--slow-expansion-without-heat) · [A4](./02-solved-numericals.md#a4--fast-expansion-without-heat) · [A9](./02-solved-numericals.md#a9--matching-four-processes) · [A15](./02-solved-numericals.md#a15--a-straight-line-on-the-diagram) · [P32](./03-practice.md#p32--fire-by-pressure) · [P33](./03-practice.md#p33--triangle-on-the-diagram) · [P36](./03-practice.md#p36--adiabatic-statements)

---

<a id="l13"></a>
## 13. Calculating entropy: find a slow detour

![13. Calculating entropy: find a slow detour](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A gas bursts into an empty vessel: $q=0$. Is $\Delta S=0$? No! $S$ belongs to the state. Look for a **slow** way between the same two states and calculate there.


**🤔 Think**

1. System: a slow detour. Gas: $\Delta S=nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}$.
2. Warming at constant pressure: $nC_p\ln\frac{T_2}{T_1}$. Change of state at its own point: $\frac{\Delta H}T$.
3. Not at its own point (water freezing at $-10$ °C): warm to $0$ °C, freeze, cool down again: three steps.
4. Surroundings: they are large and stay at $T$. Take the **real** heat: $-\frac{q_{real}}T$.
5. Total: $0$ only for slow changes.

**⭐ Result**

$$\boxed{\Delta S_{gas}=nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}\qquad\Delta S_{surr}=-\frac{q_{real}}T}$$

**🔍 Test it**

Slow without heat: $TV^{\gamma-1}=$ const. put in gives $0$. Correct.

**⚠️ A common wrong idea**

"Adiabatic means $\Delta S=0$." Only if it is **slow**. A sudden one has $q=0$ but $\Delta S\gt0$.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The same gas expands from $V$ to $2V$ at constant $T$: slowly, and into a vacuum. Compare the three entropies.

*Answer:* Gas: both $nR\ln2$. Surroundings: slow $-nR\ln2$, vacuum $0$. Total: $0$ and $+nR\ln2$.

**Step 1 (easy).** $2$ mol of an ideal gas double their volume at constant $T$. Find $\Delta S$ of the gas.

*Answer:* $2\cdot8.314\cdot0.693=\mathbf{11.5}$ **J/K**.

**Step 2 (medium).** $1$ mol of helium goes from $300$ K and $10$ L to $600$ K and $40$ L. Find $\Delta S$.

*Answer:* $\frac32R\ln2+R\ln4=8.64+11.53=\mathbf{20.2}$ **J/K**.

**Step 3 (hard).** $1$ mol of water at $400$ K is mixed in a closed vessel with $1$ mol at $300$ K ($C=75.3$ J/(K mol), it stays liquid, no heat gets out). Find the total $\Delta S$.

*Answer:* Final $350$ K. $\Delta S=75.3\left(\ln\frac{350}{300}+\ln\frac{350}{400}\right)=75.3\ln\frac{122\thinspace500}{120\thinspace000}=\mathbf{+1.55}$ **J/K**.

</details>

🎯 **More of this kind:** [A7](./02-solved-numericals.md#a7--freezing-below-zero) · [A13](./02-solved-numericals.md#a13--same-change-different-surroundings) · [P38](./03-practice.md#p38--warming-and-entropy) · [P39](./03-practice.md#p39--hotter-and-larger)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
