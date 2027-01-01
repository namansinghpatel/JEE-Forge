# Units & Measurements — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** errors are the greatest possible errors. Dimensions use M, L, T, A (current) and K (temperature).

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Counting significant figures · [B2](#b2) Rounding off · [B3](#b3) Converting units · [B4](#b4) Force, pressure, power · [B5](#b5) Dimensions of G · [B6](#b6) Planck's constant · [B7](#b7) Is it consistent? · [B8](#b8) Adding measured values · [B9](#b9) Multiplying measured values · [B10](#b10) Percentage error · [B11](#b11) Resistances in series · [B12](#b12) A power doubles the error · [B13](#b13) Newton to dyne · [B14](#b14) Reading a vernier · [B15](#b15) Reading a screw gauge

**🟡 Medium** — [M1](#m1) Viscosity · [M2](#m2) Constants inside an equation · [M3](#m3) A real gas · [M4](#m4) Density of a cube · [M5](#m5) Finding g with a pendulum · [M6](#m6) Volume of a sphere · [M7](#m7) Mean of several readings · [M8](#m8) Four measured quantities · [M9](#m9) Deriving the pendulum law · [M10](#m10) Vibrating string · [M11](#m11) A new system of units · [M12](#m12) Vernier with positive zero error · [M13](#m13) Vernier with negative zero error · [M14](#m14) Screw gauge with zero error · [M15](#m15) Small difference, big error

**🔴 Advanced** — [A1](#a1) Resistances in parallel · [A2](#a2) Focal length · [A3](#a3) Units made from nature · [A4](#a4) Two unusual verniers · [A5](#a5) Surface area of a wire · [A6](#a6) The same quantity twice · [A7](#a7) Error inside an exponential · [A8](#a8) Kepler's law from dimensions · [A9](#a9) Radius of an explosion · [A10](#a10) Flow through a pipe · [A11](#a11) Which pairs match? · [A12](#a12) Matching: constants · [A13](#a13) A number hidden in nature · [A14](#a14) How many swings should I count? · [A15](#a15) Young's modulus of a wire

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Counting significant figures

![B1 Counting significant figures](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

How many significant figures are there in (i) $0.00430$, (ii) $2.300\times10^4$, (iii) $1008$, (iv) $0.0600$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- zeros in front → they only place the decimal point, so they do not count
- zeros between digits → somebody measured them, so they count
- zeros at the end after a point → written on purpose, so they count

**2. Which idea, and why?** **Significant figures** are the digits that were really measured. Ask for every zero: was it measured, or does it only fill a place?

📖 **Not clear yet? Read:** [Lesson 6: How many digits are honest?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** (i) $0.00430$: drop the front zeros. Left: $4,3,0$. That is $3$.

**Step 2.** (ii) $2.300\times10^4$: the power of ten does not count. Left: $2,3,0,0$. That is $4$.

**Step 3.** (iii) $1008$: the zeros are between digits. All $4$ count.

**Step 4.** (iv) $0.0600$: drop the front zeros. Left: $6,0,0$. That is $3$.

**✅ Answer.** $3,\ 4,\ 4,\ 3$

**🔍 Does it make sense?** Write (i) as $4.30\times10^{-3}$. Three digits, as found.

</details>

---

<a id="b2"></a>
### B2 · Rounding off

![B2 Rounding off](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Round to three significant figures: (i) $3.14159$, (ii) $2.678$, (iii) $1.745$, (iv) $1.735$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- three significant figures → keep three digits, look at the next one
- nothing left after the $5$ → the special even rule

**2. Which idea, and why?** **Rounding rule.** Below $5$: leave. Above $5$: raise. Exactly $5$: make the last kept digit even, so that we do not always round up.

📖 **Not clear yet? Read:** [Lesson 6: How many digits are honest?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** (i) $3.14|159$: next digit $1$, leave it. $3.14$.

**Step 2.** (ii) $2.67|8$: next digit $8$, raise. $2.68$.

**Step 3.** (iii) $1.74|5$: exactly $5$, and $4$ is already even. $1.74$.

**Step 4.** (iv) $1.73|5$: exactly $5$, and $3$ is odd, so raise it. $1.74$.

**✅ Answer.** $3.14$; $2.68$; $1.74$; $1.74$

**🔍 Does it make sense?** Every rounded value is at most $0.005$ away from the original. Correct.

**🩺 Where students slip.** Always raising at $5$. NCERT and JEE use the even rule.

</details>

---

<a id="b3"></a>
### B3 · Converting units

![B3 Converting units](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Convert (i) $72$ km/h to m/s, (ii) $1\ \mathrm{g/cm^3}$ to $\mathrm{kg/m^3}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- km/h to m/s → replace km by $1000$ m and h by $3600$ s
- $\mathrm{cm^3}$ in the denominator → the whole $10^{-2}$ m is cubed

**2. Which idea, and why?** **A unit is a factor.** Write the old unit in new units and calculate with it as with a number.

📖 **Not clear yet? Read:** [Lesson 1: Measuring is counting](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $72\ \dfrac{\mathrm{km}}{\mathrm h}=72\times\dfrac{1000\ \mathrm m}{3600\ \mathrm s}=20$ m/s.

**Step 2.** $1\ \dfrac{\mathrm g}{\mathrm{cm^3}}=\dfrac{10^{-3}\ \mathrm{kg}}{(10^{-2}\ \mathrm m)^3}=\dfrac{10^{-3}}{10^{-6}}=1000\ \mathrm{kg/m^3}$.

**✅ Answer.** $20$ m/s; $1000\ \mathrm{kg/m^3}$

**🔍 Does it make sense?** $1\ \mathrm{g/cm^3}$ is water, and one cubic metre of water has a mass of $1000$ kg. ✓

**🩺 Where students slip.** Cubing only the unit and not the $10^{-2}$.

</details>

---

<a id="b4"></a>
### B4 · Force, pressure, power

![B4 Force, pressure, power](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Write the dimensional formulas of force, pressure and power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- dimensional formula → start from the formula that defines the quantity

**2. Which idea, and why?** **Dimensions come from definitions.** Build each one on the one before: force, then pressure and power.

📖 **Not clear yet? Read:** [Lesson 1: Measuring is counting](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** Force $=ma$: $[\mathrm M][\mathrm{LT^{-2}}]=[\mathrm{MLT^{-2}}]$.

**Step 2.** Pressure $=\dfrac{\text{force}}{\text{area}}$: $\dfrac{[\mathrm{MLT^{-2}}]}{[\mathrm{L^2}]}=[\mathrm{ML^{-1}T^{-2}}]$.

**Step 3.** Power $=\dfrac{\text{force}\times\text{distance}}{\text{time}}$: $\dfrac{[\mathrm{MLT^{-2}}][\mathrm L]}{[\mathrm T]}=[\mathrm{ML^2T^{-3}}]$.

**✅ Answer.** $[\mathrm{MLT^{-2}}]$; $[\mathrm{ML^{-1}T^{-2}}]$; $[\mathrm{ML^2T^{-3}}]$

**🔍 Does it make sense?** Power is also force × velocity: $[\mathrm{MLT^{-2}}][\mathrm{LT^{-1}}]=[\mathrm{ML^2T^{-3}}]$. Same. ✓

</details>

---

<a id="b5"></a>
### B5 · Dimensions of G

![B5 Dimensions of G](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find the dimensional formula and SI unit of the gravitational constant $G$, from $F=\dfrac{Gm_1m_2}{r^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "from $F=\dfrac{Gm_1m_2}{r^2}$" → solve this formula for $G$ first
- $m_1m_2$ → mass times mass, $[\mathrm{M^2}]$

**2. Which idea, and why?** **Solve for the constant, then put in dimensions.** Everything else in the formula is known.

📖 **Not clear yet? Read:** [Lesson 2: Dimensions: what is it made of?](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** Solve for $G$: $G=\dfrac{Fr^2}{m_1m_2}$.

**Step 2.** Put in dimensions: $[G]=\dfrac{[\mathrm{MLT^{-2}}][\mathrm{L^2}]}{[\mathrm{M^2}]}=[\mathrm{M^{-1}L^3T^{-2}}]$.

**Step 3.** Unit, read from step 1: $\dfrac{\mathrm{N\ m^2}}{\mathrm{kg^2}}$.

**✅ Answer.** $[\mathrm{M^{-1}L^3T^{-2}}]$; $\mathrm{N\thinspace m^2/kg^2}$

**🔍 Does it make sense?** Put it back: $\dfrac{[\mathrm{M^{-1}L^3T^{-2}}][\mathrm{M^2}]}{[\mathrm{L^2}]}=[\mathrm{MLT^{-2}}]$, a force. ✓

**🩺 Where students slip.** Believing $G$ has no dimensions because it is a constant. Only pure numbers have none.

</details>

---

<a id="b6"></a>
### B6 · Planck's constant

![B6 Planck's constant](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find the dimensions of Planck's constant $h$ from $E=h\nu$. Show that they are the same as those of angular momentum $mvr$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- $E=h\nu$ → solve for $h$: energy ÷ frequency
- frequency $\nu$ → "per second", $[\mathrm{T^{-1}}]$

**2. Which idea, and why?** **Solve for the constant.** Dividing by $[\mathrm{T^{-1}}]$ is the same as multiplying by $[\mathrm T]$.

📖 **Not clear yet? Read:** [Lesson 2: Dimensions: what is it made of?](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $[h]=\dfrac{[E]}{[\nu]}=\dfrac{[\mathrm{ML^2T^{-2}}]}{[\mathrm{T^{-1}}]}=[\mathrm{ML^2T^{-1}}]$.

**Step 2.** $[mvr]=[\mathrm M][\mathrm{LT^{-1}}][\mathrm L]=[\mathrm{ML^2T^{-1}}]$. Both are equal.

**✅ Answer.** Both $[\mathrm{ML^2T^{-1}}]$

**🔍 Does it make sense?** Bohr's rule $mvr=\dfrac{nh}{2\pi}$ needs exactly this match. ✓

**🩺 Where students slip.** Writing $[\mathrm{ML^2T^{-3}}]$. The $\mathrm{T^{-1}}$ stands in the denominator, so the power goes **up** by one.

</details>

---

<a id="b7"></a>
### B7 · Is it consistent?

![B7 Is it consistent?](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Check the dimensions of $v^2=u^2+2as$. Does this prove that the equation is right?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- check the dimensions → compare every term with every other term
- "does this prove" → remember what dimensions cannot see: pure numbers

**2. Which idea, and why?** **Homogeneity.** Terms that are added or equated must have the same dimensions.

📖 **Not clear yet? Read:** [Lesson 3: Test an equation in ten seconds](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $[v^2]=[u^2]=([\mathrm{LT^{-1}}])^2=[\mathrm{L^2T^{-2}}]$.

**Step 2.** $[2as]=[\mathrm{LT^{-2}}][\mathrm L]=[\mathrm{L^2T^{-2}}]$. The $2$ has no dimensions.

**Step 3.** All three terms match, so the equation is consistent. But the test does not see the number $2$.

**✅ Answer.** Consistent. But this is **not a proof**: $v^2=u^2+5as$ would pass too

**🔍 Does it make sense?** $v^2=u^2+5as$ passes the same test and is wrong. So passing is not a proof. ✓

</details>

---

<a id="b8"></a>
### B8 · Adding measured values

![B8 Adding measured values](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Add $12.52$ cm, $0.3$ cm and $6.123$ cm. Give the answer correctly.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "add" → count **decimal places**, not significant figures
- $0.3$ cm → only one decimal place: the weakest value

**2. Which idea, and why?** **Sum rule.** We do not know the second decimal place of $0.3$. So the second decimal place of the sum is unknown too.

📖 **Not clear yet? Read:** [Lesson 6: How many digits are honest?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** Add everything first: $12.52+0.3+6.123=18.943$ cm.

**Step 2.** The fewest decimal places are in $0.3$: one. Round to one decimal place: $18.9$ cm.

**✅ Answer.** $18.9$ cm

**🔍 Does it make sense?** $0.3$ could be $0.25$ or $0.35$. The sum moves by $0.05$, so more digits would be invented. ✓

**🩺 Where students slip.** Giving $20$ because $0.3$ has one significant figure. That rule is for $\times$ and $\div$.

</details>

---

<a id="b9"></a>
### B9 · Multiplying measured values

![B9 Multiplying measured values](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

A plate is $4.5$ cm by $3.21$ cm. Find its area to the correct number of significant figures.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- area = length × width → a product: count **significant figures**
- $4.5$ → two figures: the weakest value

**2. Which idea, and why?** **Product rule.** The result is only as good as the value with the fewest significant figures.

📖 **Not clear yet? Read:** [Lesson 6: How many digits are honest?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** Multiply: $4.5\times3.21=14.445\ \mathrm{cm^2}$.

**Step 2.** $4.5$ has two figures, $3.21$ has three. Keep two: $14\ \mathrm{cm^2}$.

**✅ Answer.** $14\ \mathrm{cm^2}$

**🔍 Does it make sense?** $4.5$ may be $4.4$ or $4.6$. The area is then between $14.1$ and $14.8$. So even the $14$ is a little uncertain. ✓

</details>

---

<a id="b10"></a>
### B10 · Percentage error

![B10 Percentage error](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

The length of a rod is $(25.0\pm0.1)$ cm. Find the relative and percentage errors.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- $25.0\pm0.1$ → value $25.0$, absolute error $0.1$
- "relative" → divide the error by the value

**2. Which idea, and why?** **Relative error** tells how big the error is compared with the thing itself. Percentage is the same number times $100$.

📖 **Not clear yet? Read:** [Lesson 7: Every measurement has an error](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** Relative error $=\dfrac{\Delta\ell}{\ell}=\dfrac{0.1}{25.0}=0.004$.

**Step 2.** Percentage error $=0.004\times100=0.4\%$.

**✅ Answer.** $0.004$; $0.4\%$

**🔍 Does it make sense?** $1\%$ of $25$ cm is $0.25$ cm. Our error $0.1$ cm is a little less than half of it. ✓

**🩺 Where students slip.** Giving the relative error a unit. cm ÷ cm leaves none.

</details>

---

<a id="b11"></a>
### B11 · Resistances in series

![B11 Resistances in series](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

$R_1=(100\pm3)\ \Omega$ and $R_2=(200\pm4)\ \Omega$ are joined in series. Find the total with its error.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- series → $R=R_1+R_2$, a sum
- a sum → **absolute** errors add

**2. Which idea, and why?** **Errors in a sum.** In the worst case both resistances are too big at the same time, by $3$ and by $4$.

📖 **Not clear yet? Read:** [Lesson 8: Adding: absolute errors add](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $R=100+200=300\ \Omega$.

**Step 2.** $\Delta R=3+4=7\ \Omega$.

**Step 3.** In percent: $\dfrac{7}{300}\times100=2.3\%$.

**✅ Answer.** $(300\pm7)\ \Omega$, that is $2.3\%$

**🔍 Does it make sense?** Largest possible: $103+204=307$. Smallest: $97+196=293$. That is $300\pm7$. ✓

**🩺 Where students slip.** Adding the percentages, $3\%+2\%=5\%$. That is the rule for products.

</details>

---

<a id="b12"></a>
### B12 · A power doubles the error

![B12 A power doubles the error](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

$Z=A^2B$. The errors in $A$ and $B$ are $1\%$ and $2\%$. Find the greatest error in $Z$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $A^2$ → its relative error counts twice
- a product → **relative** errors add

**2. Which idea, and why?** **Errors in a product.** $A^2=A\cdot A$: the error of $A$ enters two times.

📖 **Not clear yet? Read:** [Lesson 9: Multiplying: relative errors add](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\dfrac{\Delta Z}{Z}=2\dfrac{\Delta A}{A}+\dfrac{\Delta B}{B}$.

**Step 2.** $=2(1\%)+2\%=4\%$.

**✅ Answer.** $4\%$

**🔍 Does it make sense?** Try it: $1.01^2\times1.02=1.0405$. That is $4\%$ too big. ✓

</details>

---

<a id="b13"></a>
### B13 · Newton to dyne

![B13 Newton to dyne](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Convert $1$ newton to dyne ($\mathrm{g\thinspace cm/s^2}$).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- newton → $\mathrm{kg\ m/s^2}$, write it in base units
- dyne → the same product in g, cm, s

**2. Which idea, and why?** **A unit is a factor.** Replace kg by $10^3$ g and m by $10^2$ cm. The second stays.

📖 **Not clear yet? Read:** [Lesson 5: A new system of units](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $1\ \mathrm N=1\ \dfrac{\mathrm{kg\ m}}{\mathrm{s^2}}=\dfrac{(10^3\ \mathrm g)(10^2\ \mathrm{cm})}{\mathrm{s^2}}$.

**Step 2.** Multiply the powers: $10^3\times10^2=10^5$. So $1\ \mathrm N=10^5$ dyne.

**✅ Answer.** $10^5$ dyne

**🔍 Does it make sense?** The dyne is a tiny unit, so the number must be large. ✓

</details>

---

<a id="b14"></a>
### B14 · Reading a vernier

![B14 Reading a vernier](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

One main-scale division is $1$ mm, and $10$ vernier divisions equal $9$ main-scale divisions. Find the least count and the reading shown. There is no zero error. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- $10$ vernier divisions = $9$ main divisions → one vernier division is $0.9$ mm
- the vernier zero is between two lines → take the line **before** it
- a vernier line meets a main line → this gives the tenths

**2. Which idea, and why?** **Least count** = one main division − one vernier division. Each vernier line up to the meeting line adds one least count.

📖 **Not clear yet? Read:** [Lesson 11: The vernier: reading between the lines](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** One vernier division $=\dfrac{9}{10}=0.9$ mm. Least count $=1-0.9=0.1$ mm.

**Step 2.** The vernier zero is just past $32$ mm. So the main reading is $32$ mm.

**Step 3.** The 7th vernier line meets a main line: $7\times0.1=0.7$ mm.

**Step 4.** Reading $=32+0.7=32.7$ mm.

**✅ Answer.** $0.1$ mm; $32.7$ mm

**🔍 Does it make sense?** In the figure the vernier zero is clearly past the middle between $32$ and $33$. ✓

**🩺 Where students slip.** Reading the main scale at the line that coincides. Read it at the vernier **zero**.

</details>

---

<a id="b15"></a>
### B15 · Reading a screw gauge

![B15 Reading a screw gauge](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

A screw gauge has pitch $1$ mm and $100$ circular divisions. The main scale shows $3$ mm and the 45th circular division is on the line. Find the diameter. There is no zero error.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- pitch $1$ mm → one full turn moves $1$ mm
- $100$ circular divisions → one division moves $\dfrac{1}{100}$ of this

**2. Which idea, and why?** **Least count** = pitch ÷ circular divisions. The circular scale only adds the part of the last turn.

📖 **Not clear yet? Read:** [Lesson 12: The screw: a turn becomes a tiny step](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** Least count $=\dfrac{1\ \mathrm{mm}}{100}=0.01$ mm.

**Step 2.** Circular part $=45\times0.01=0.45$ mm.

**Step 3.** Diameter $=3+0.45=3.45$ mm.

**✅ Answer.** $3.45$ mm

**🔍 Does it make sense?** $45$ of $100$ divisions is almost half a turn, so almost half a millimetre. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Viscosity

![M1 Viscosity](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

The drag on a small ball is $F=6\pi\eta rv$. Find the dimensions of $\eta$. Its CGS unit is the poise ($\mathrm{g\thinspace cm^{-1}s^{-1}}$). How many SI units is one poise?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- $6\pi$ → a pure number, it has no dimensions
- $\eta$ is wanted → solve the formula for $\eta$
- poise = $\mathrm{g\ cm^{-1}s^{-1}}$ → cm stands **below** the line

**2. Which idea, and why?** **Dimensions from a formula** for the first part, **a unit is a factor** for the second.

**3. My strategy.** Get $\eta$ alone and put in dimensions. Then write g and cm in kg and m.

📖 **Not clear yet? Read:** [Lesson 4: Find a formula without theory](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

**Step 1.** Solve: $\eta=\dfrac{F}{6\pi rv}$. So $[\eta]=\dfrac{[\mathrm{MLT^{-2}}]}{[\mathrm L][\mathrm{LT^{-1}}]}=[\mathrm{ML^{-1}T^{-1}}]$.

**Step 2.** $1\ \mathrm{poise}=\dfrac{1\ \mathrm g}{(1\ \mathrm{cm})(1\ \mathrm s)}=\dfrac{10^{-3}\ \mathrm{kg}}{(10^{-2}\ \mathrm m)(1\ \mathrm s)}$.

**Step 3.** $\dfrac{10^{-3}}{10^{-2}}=10^{-1}$. So $1$ poise $=0.1\ \mathrm{kg\ m^{-1}s^{-1}}$.

**✅ Answer.** $[\mathrm{ML^{-1}T^{-1}}]$; $0.1\ \mathrm{kg\thinspace m^{-1}s^{-1}}$

**🔍 Does it make sense?** Water has $0.01$ poise and $10^{-3}$ SI units. The ratio is $0.1$. ✓

**🩺 Where students slip.** Forgetting that a length in the denominator turns $10^{-2}$ into $10^{+2}$. Dividing by a small number makes the result bigger.

</details>

---

<a id="m2"></a>
### M2 · Constants inside an equation

![M2 Constants inside an equation](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

The velocity of a particle is $v=at+\dfrac{b}{t+c}$, where $t$ is time. Find the dimensions of $a$, $b$ and $c$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- $t+c$ → $c$ is added to a time, so $c$ is a time
- $v=at+\dots$ → every term is a velocity
- $\dfrac{b}{t+c}$ → the whole fraction is a velocity, not $b$

**2. Which idea, and why?** **Homogeneity.** Only like quantities can be added. A plus sign gives you an equation for free.

**3. My strategy.** Start at the innermost plus sign, $t+c$. Then set each term equal to a velocity.

📖 **Not clear yet? Read:** [Lesson 3: Test an equation in ten seconds](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

**Step 1.** $c$ is added to $t$: $[c]=[\mathrm T]$.

**Step 2.** First term: $[a][\mathrm T]=[\mathrm{LT^{-1}}]$, so $[a]=[\mathrm{LT^{-2}}]$.

**Step 3.** Second term: $\dfrac{[b]}{[\mathrm T]}=[\mathrm{LT^{-1}}]$, so $[b]=[\mathrm L]$.

**✅ Answer.** $[\mathrm{LT^{-2}}]$; $[\mathrm{L}]$; $[\mathrm{T}]$

**🔍 Does it make sense?** $a$ is an acceleration, $b$ a length and $c$ a time. Length ÷ time is a velocity. ✓

**🩺 Where students slip.** Giving $b$ the dimensions of velocity. It is $b$ divided by a time that is a velocity.

</details>

---

<a id="m3"></a>
### M3 · A real gas

![M3 A real gas](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

For a fixed sample of gas, $\left(P+\dfrac{a}{V^2}\right)(V-b)=\text{constant}\times T$. Here $P$ is pressure and $V$ is volume. Find the dimensions of $a$, $b$ and $\dfrac ab$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- $V-b$ → $b$ is a volume
- $P+\dfrac a{V^2}$ → $\dfrac a{V^2}$ is a pressure

**2. Which idea, and why?** **Homogeneity**, used once in each bracket.

**3. My strategy.** Read $b$ from the minus and $a$ from the plus. Then divide the two results.

📖 **Not clear yet? Read:** [Lesson 3: Test an equation in ten seconds](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

**Step 1.** $[b]=[V]=[\mathrm{L^3}]$.

**Step 2.** $[a]=[P][V^2]=[\mathrm{ML^{-1}T^{-2}}][\mathrm{L^6}]=[\mathrm{ML^5T^{-2}}]$.

**Step 3.** $\left[\dfrac ab\right]=\dfrac{[\mathrm{ML^5T^{-2}}]}{[\mathrm{L^3}]}=[\mathrm{ML^2T^{-2}}]$, an energy.

**✅ Answer.** $[\mathrm{ML^5T^{-2}}]$; $[\mathrm{L^3}]$; $[\mathrm{ML^2T^{-2}}]$

**🔍 Does it make sense?** $\dfrac ab=\dfrac{PV^2}{V}=PV$, pressure times volume. That is an energy. ✓

**🩺 Where students slip.** Writing $[a]=[P]$. It is $a/V^2$ that is a pressure.

</details>

---

<a id="m4"></a>
### M4 · Density of a cube

![M4 Density of a cube](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A cube has mass $(10.0\pm0.1)$ g and side $(2.00\pm0.01)$ cm. Find its density with the error.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- cube, side $\ell$ → $V=\ell^3$, so $\rho=\dfrac m{\ell^3}$
- $\ell$ has the power $3$ → its relative error counts three times
- "with the error" → value first, then relative error, then absolute error

**2. Which idea, and why?** **Errors in a product or quotient.** Relative errors add, each multiplied by its power.

**3. My strategy.** Three jobs: find $\rho$, find the percentage error, turn it into an absolute error.

📖 **Not clear yet? Read:** [Lesson 9: Multiplying: relative errors add](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

**Step 1.** $\rho=\dfrac{10.0}{(2.00)^3}=\dfrac{10.0}{8.00}=1.25\ \mathrm{g/cm^3}$.

**Step 2.** $\dfrac{\Delta\rho}{\rho}=\dfrac{\Delta m}m+3\dfrac{\Delta\ell}\ell=\dfrac{0.1}{10.0}+3\cdot\dfrac{0.01}{2.00}=1\%+1.5\%=2.5\%$.

**Step 3.** $\Delta\rho=0.025\times1.25=0.031$, rounded to $0.03\ \mathrm{g/cm^3}$.

**✅ Answer.** $(1.25\pm0.03)\ \mathrm{g/cm^3}$, error $2.5\%$

**🔍 Does it make sense?** Worst case: $\dfrac{10.1}{(1.99)^3}=1.28$. That is $0.03$ above $1.25$. ✓

**🩺 Where students slip.** Subtracting the side's error because it is in the denominator. Errors always add. A side that is too small makes the density too big, so it can work in the same direction as the mass error.

</details>

---

<a id="m5"></a>
### M5 · Finding g with a pendulum

![M5 Finding g with a pendulum](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

A pendulum has length $(100.0\pm0.1)$ cm. The time for $20$ swings is $(40.0\pm0.1)$ s. Find $g$ with its error. $(\pi^2=9.87)$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- pendulum → $T=2\pi\sqrt{\ell/g}$, so $g=\dfrac{4\pi^2\ell}{T^2}$
- time for $20$ swings → $T=\dfrac{t}{20}$, and $20$ is exact
- $T^2$ → the time error counts twice

**2. Which idea, and why?** **Relative errors add.** Dividing $t$ by the exact number $20$ does not change its **relative** error: $\dfrac{\Delta T}T=\dfrac{\Delta t}t$.

**3. My strategy.** Find $g$ with $T=\dfrac t{20}$. Take the time error directly from $t$: $\dfrac{0.1}{40.0}$.

📖 **Not clear yet? Read:** [Lesson 9: Multiplying: relative errors add](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

**Step 1.** $T=\dfrac{40.0}{20}=2.00$ s and $\ell=1.000$ m. So $g=\dfrac{4(9.87)(1.000)}{(2.00)^2}=9.87\ \mathrm{m/s^2}$.

**Step 2.** $\dfrac{\Delta g}g=\dfrac{\Delta\ell}\ell+2\dfrac{\Delta t}t=\dfrac{0.1}{100.0}+2\cdot\dfrac{0.1}{40.0}=0.1\%+0.5\%=0.6\%$.

**Step 3.** $\Delta g=0.006\times9.87=0.06\ \mathrm{m/s^2}$.

**✅ Answer.** $(9.87\pm0.06)\ \mathrm{m/s^2}$

**🔍 Does it make sense?** The result goes from $9.81$ to $9.93$. The real value $9.8$ is at the edge. ✓

**🩺 Where students slip.** Using $\Delta T=0.1$ s for one swing. Timing $20$ swings makes it $0.005$ s.

</details>

---

<a id="m6"></a>
### M6 · Volume of a sphere

![M6 Volume of a sphere](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

The radius of a sphere is $(2.1\pm0.1)$ cm. Find the percentage error in its volume and in its surface area.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- volume of a sphere → $\propto r^3$, factor $3$
- surface area → $\propto r^2$, factor $2$
- $\tfrac43\pi$ and $4\pi$ → exact numbers, no error

**2. Which idea, and why?** **Power rule:** relative error of $r^n$ = $n$ × relative error of $r$.

**3. My strategy.** Find the relative error of $r$ once. Multiply by $3$ and by $2$. Round only at the end.

📖 **Not clear yet? Read:** [Lesson 9: Multiplying: relative errors add](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

**Step 1.** $\dfrac{\Delta r}r=\dfrac{0.1}{2.1}=4.76\%$.

**Step 2.** Volume: $3\times4.76\%=14.3\%$.

**Step 3.** Surface: $2\times4.76\%=9.5\%$.

**✅ Answer.** $14.3\%$; $9.5\%$

**🔍 Does it make sense?** The volume must have the bigger error, because $r$ enters once more. ✓

**🩺 Where students slip.** Rounding $4.76\%$ to $5\%$ too early. That gives $15\%$ and $10\%$.

</details>

---

<a id="m7"></a>
### M7 · Mean of several readings

![M7 Mean of several readings](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

The time for $20$ swings is measured four times: $39.6,\ 39.9,\ 39.5,\ 40.0$ s. Find the time for one swing with its mean absolute error.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- measured four times → mean and mean deviation
- "for one swing" → divide by $20$ at the end
- "mean absolute error" → deviations without signs

**2. Which idea, and why?** **Repeated readings.** The mean is the best value. The mean size of the deviations is its error.

**3. My strategy.** Work with the $20$ swings until the end. Then divide the value **and** the error by $20$.

📖 **Not clear yet? Read:** [Lesson 7: Every measurement has an error](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

**Step 1.** Mean $=\dfrac{39.6+39.9+39.5+40.0}{4}=\dfrac{159.0}{4}=39.75$ s.

**Step 2.** Deviations without signs: $0.15,\ 0.15,\ 0.25,\ 0.25$. Mean $=\dfrac{0.80}{4}=0.20$ s.

**Step 3.** One swing: $\dfrac{39.75}{20}=1.9875$ s, error $\dfrac{0.20}{20}=0.01$ s. Round to the same place: $(1.99\pm0.01)$ s.

**✅ Answer.** $(1.99\pm0.01)$ s

**🔍 Does it make sense?** All readings lie between $39.5$ and $40.0$, so one swing is between $1.975$ and $2.000$ s. ✓

**🩺 Where students slip.** Adding the deviations with signs. That always gives zero. The mean is exactly the point where plus and minus balance.

</details>

---

<a id="m8"></a>
### M8 · Four measured quantities

![M8 Four measured quantities](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

$P=\dfrac{a^3b^2}{\sqrt c\thinspace d}$. The errors in $a,b,c,d$ are $1\%,2\%,3\%,4\%$. Find the greatest percentage error in $P$. Which quantity should be measured better first?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- $a^3b^2$ → factors $3$ and $2$
- $\sqrt c$ → power $\tfrac12$
- $d$ below the line → still **plus**, power $1$
- "measured better first" → find the biggest contribution

**2. Which idea, and why?** **Relative errors add**, each times the size of its power. The sign of the power does not matter.

**3. My strategy.** Make a list: power × error for each letter. Add them. The largest entry answers the last question.

📖 **Not clear yet? Read:** [Lesson 9: Multiplying: relative errors add](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

**Step 1.** $a$: $3\times1\%=3\%$. $b$: $2\times2\%=4\%$. $c$: $\tfrac12\times3\%=1.5\%$. $d$: $1\times4\%=4\%$.

**Step 2.** Add: $3+4+1.5+4=12.5\%$.

**Step 3.** The largest contributions are from $b$ and $d$, $4\%$ each. Improve these first.

**✅ Answer.** $12.5\%$; $b$ and $d$

**🔍 Does it make sense?** $a$ has the highest power but is measured best, so it is not the worst. ✓

**🩺 Where students slip.** Using a power of $2$ for $\sqrt c$, or giving $c$ and $d$ a minus sign.

</details>

---

<a id="m9"></a>
### M9 · Deriving the pendulum law

![M9 Deriving the pendulum law](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

The period $T$ of a pendulum may depend on its length $\ell$, on $g$ and on the mass $m$. Find the form of the law.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "may depend on" → write a product of unknown powers
- "find the form" → the number in front stays unknown

**2. Which idea, and why?** **Matching powers.** Both sides must have the same power of M, of L and of T. That gives three equations.

**3. My strategy.** Write $T=k\ell^xg^ym^z$. Compare M first: it appears only once.

📖 **Not clear yet? Read:** [Lesson 4: Find a formula without theory](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

**Step 1.** $[\mathrm T]=[\mathrm L]^x[\mathrm{LT^{-2}}]^y[\mathrm M]^z$.

**Step 2.** M: $0=z$. So the mass does not matter.

**Step 3.** T: $1=-2y$, so $y=-\tfrac12$. L: $0=x+y$, so $x=\tfrac12$.

**Step 4.** $T=k\thinspace \ell^{1/2}g^{-1/2}=k\sqrt{\dfrac\ell g}$.

**✅ Answer.** $T=k\sqrt{\dfrac{\ell}{g}}$, independent of mass

**🔍 Does it make sense?** A longer pendulum swings more slowly. On the Moon ($g$ smaller) it is slower too. ✓

**🩺 Where students slip.** Claiming the method gives $2\pi$. The constant $k$ must come from theory or experiment.

</details>

---

<a id="m10"></a>
### M10 · Vibrating string

![M10 Vibrating string](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

The frequency $f$ of a string depends on its tension $F$, length $L$ and mass per unit length $\mu$. Find the form. What happens to $f$ if the tension is made four times?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- mass **per unit length** → $[\mu]=[\mathrm{ML^{-1}}]$
- frequency → $[\mathrm{T^{-1}}]$
- "tension four times" → only the power of $F$ matters

**2. Which idea, and why?** **Matching powers.** Three unknown powers, three equations.

**3. My strategy.** Write $f=kF^xL^y\mu^z$. T appears only in $F$, so start with T.

📖 **Not clear yet? Read:** [Lesson 4: Find a formula without theory](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

**Step 1.** $[\mathrm{T^{-1}}]=[\mathrm{MLT^{-2}}]^x[\mathrm L]^y[\mathrm{ML^{-1}}]^z$.

**Step 2.** T: $-1=-2x$, so $x=\tfrac12$. M: $0=x+z$, so $z=-\tfrac12$.

**Step 3.** L: $0=x+y-z=\tfrac12+y+\tfrac12$, so $y=-1$. Therefore $f=\dfrac kL\sqrt{\dfrac F\mu}$.

**Step 4.** $f\propto\sqrt F$. Four times the tension gives $\sqrt4=2$ times the frequency.

**✅ Answer.** $f=\dfrac kL\sqrt{\dfrac F\mu}$; it doubles

**🔍 Does it make sense?** A guitar string sounds higher when it is tighter, shorter or thinner. ✓

**🩺 Where students slip.** Using the total mass for $\mu$.

</details>

---

<a id="m11"></a>
### M11 · A new system of units

![M11 A new system of units](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

In a new system the units of mass, length and time are $10$ kg, $1$ km and $1$ minute. What is the value of $1$ joule in this system?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- new units of mass, length, time → $M_2=10$ kg, $L_2=1000$ m, $T_2=60$ s
- joule → energy, $[\mathrm{ML^2T^{-2}}]$

**2. Which idea, and why?** **The quantity stays the same:** $n_1u_1=n_2u_2$. So $n_2=n_1\left(\dfrac{M_1}{M_2}\right)^a\left(\dfrac{L_1}{L_2}\right)^b\left(\dfrac{T_1}{T_2}\right)^c$, old unit over new unit.

**3. My strategy.** Read $a,b,c$ from the dimensions of energy. Put in the three ratios old ÷ new.

📖 **Not clear yet? Read:** [Lesson 5: A new system of units](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

**Step 1.** Energy $[\mathrm{ML^2T^{-2}}]$: $a=1,\ b=2,\ c=-2$.

**Step 2.** $n_2=1\cdot\left(\dfrac1{10}\right)^1\left(\dfrac1{1000}\right)^2\left(\dfrac1{60}\right)^{-2}$.

**Step 3.** $=10^{-1}\times10^{-6}\times3600=3.6\times10^{-4}$.

**✅ Answer.** $3.6\times10^{-4}$ new units

**🔍 Does it make sense?** New unit: $10\times\dfrac{1000^2}{60^2}=2778$ J. It is bigger than $1$ J, so the number is small: $\dfrac1{2778}=3.6\times10^{-4}$. ✓

**🩺 Where students slip.** Turning the ratios upside down. A bigger unit must give a smaller number.

</details>

---

<a id="m12"></a>
### M12 · Vernier with positive zero error

![M12 Vernier with positive zero error](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

A vernier has least count $0.1$ mm. With the jaws closed, the vernier zero is to the **right** of the main zero and the 4th vernier line coincides. With an object the reading is $25$ mm and the 6th line coincides. Find the true length.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- jaws closed, zero to the **right** → it shows something although nothing is there: positive zero error
- 4th line coincides → zero error $4\times0.1$ mm
- "true length" → observed − zero error

**2. Which idea, and why?** **Zero error.** The instrument starts from a wrong zero. Every reading contains this extra piece.

**3. My strategy.** Three readings in order: zero error, observed value, true value.

📖 **Not clear yet? Read:** [Lesson 11: The vernier: reading between the lines](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

**Step 1.** Zero error $=+4\times0.1=+0.4$ mm.

**Step 2.** Observed $=25+6\times0.1=25.6$ mm.

**Step 3.** True $=25.6-(+0.4)=25.2$ mm.

**✅ Answer.** $25.2$ mm

**🔍 Does it make sense?** The instrument always shows too much, so the true length must be smaller than $25.6$. ✓

**🩺 Where students slip.** Adding the zero error. True reading = observed reading **minus** zero error.

</details>

---

<a id="m13"></a>
### M13 · Vernier with negative zero error

![M13 Vernier with negative zero error](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

A vernier has $10$ divisions and least count $0.1$ mm. With the jaws closed, the vernier zero is to the **left** of the main zero and the 7th line coincides. An object reads $10.4$ mm. Find its true length.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- zero to the **left** → the instrument starts below zero: negative zero error
- 7th line coincides → this part is counted from $-1$ mm, not from $0$

**2. Which idea, and why?** **Negative zero error.** The vernier zero lies between $-1$ mm and $0$. So the main reading is $-1$ mm, and the vernier part is added to it as always.

**3. My strategy.** Find the zero error with its sign. Then subtract it. Minus a minus becomes plus.

📖 **Not clear yet? Read:** [Lesson 11: The vernier: reading between the lines](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

**Step 1.** The main line before the vernier zero is $-1$ mm. Zero error $=-1+7(0.1)=-0.3$ mm.

**Step 2.** True $=10.4-(-0.3)=10.4+0.3=10.7$ mm.

**✅ Answer.** $10.7$ mm

**🔍 Does it make sense?** The instrument starts too low and shows too little, so the true length is larger. ✓

**🩺 Where students slip.** Taking the zero error as $-0.7$ mm. The $0.7$ mm is counted from $-1$ mm, not from $0$.

</details>

---

<a id="m14"></a>
### M14 · Screw gauge with zero error

![M14 Screw gauge with zero error](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A screw gauge has pitch $0.5$ mm and $50$ circular divisions. When closed it reads $+0.03$ mm. For a wire the main scale shows $2.5$ mm and the 20th circular division is on the line. Find the diameter and the percentage error due to the least count.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- pitch $0.5$ mm, $50$ divisions → least count $0.5/50$
- reads $+0.03$ mm when closed → positive zero error, subtract it
- "error due to the least count" → $\Delta d=0.01$ mm

**2. Which idea, and why?** **Screw gauge reading** = main scale + circular reading × least count. Then correct the zero.

**3. My strategy.** Least count, observed, true. At the end divide the least count by the true value.

📖 **Not clear yet? Read:** [Lesson 12: The screw: a turn becomes a tiny step](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

**Step 1.** Least count $=\dfrac{0.5}{50}=0.01$ mm.

**Step 2.** Observed $=2.5+20\times0.01=2.70$ mm.

**Step 3.** True $=2.70-0.03=2.67$ mm.

**Step 4.** Percentage error $=\dfrac{0.01}{2.67}\times100=0.37\%$.

**✅ Answer.** $2.67$ mm; $0.37\%$

**🔍 Does it make sense?** The circular part, $0.20$ mm, is less than one pitch ($0.5$ mm). It must be. ✓

**🩺 Where students slip.** Assuming the pitch is always $1$ mm. Then the least count would be wrong by a factor of two.

</details>

---

<a id="m15"></a>
### M15 · Small difference, big error

![M15 Small difference, big error](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Two rods are $(5.0\pm0.1)$ cm and $(4.8\pm0.1)$ cm long. Find the percentage error in each length and in their difference.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- difference → **absolute** errors add
- two nearly equal lengths → a small result with a big error

**2. Which idea, and why?** **Errors in a difference.** One rod may be too long and the other too short at the same time.

**3. My strategy.** Find the absolute error of the difference first. Divide by the small difference only at the end.

📖 **Not clear yet? Read:** [Lesson 8: Adding: absolute errors add](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

**Step 1.** $\dfrac{0.1}{5.0}=2\%$ and $\dfrac{0.1}{4.8}=2.1\%$.

**Step 2.** Difference $=5.0-4.8=0.2$ cm. Its error $=0.1+0.1=0.2$ cm.

**Step 3.** Percentage: $\dfrac{0.2}{0.2}\times100=100\%$.

**✅ Answer.** $2\%$, $2.1\%$; difference $(0.2\pm0.2)$ cm, that is $100\%$

**🔍 Does it make sense?** Extreme cases: $5.1-4.7=0.4$ and $4.9-4.9=0$. So $0.2\pm0.2$. ✓

**🩺 Where students slip.** Subtracting the errors to get $(0.2\pm0)$ cm. The errors do not know about each other, so they cannot cancel for sure.

**📌 Remember.** Never get a small quantity by subtracting two big ones.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Resistances in parallel

![A1 Resistances in parallel](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $R_1=(100\pm3)\ \Omega$ and $R_2=(200\pm4)\ \Omega$ are joined in parallel. Find the combined resistance with its error.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Two resistors with errors are joined side by side. The combined $R$ is smaller than each of them. We want its value and its error.

**2. What do the words tell me?**

- parallel → $\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}$
- $\dfrac{R_1R_2}{R_1+R_2}$ → $R_1$ and $R_2$ appear **twice**: the simple product rule is not allowed

**3. What do I want, and what is my plan?**

- I want: $R$ and $\Delta R$.
- **My strategy:** Use the form in which each letter appears **once**, and differentiate it.

**4. Which idea, and why?** **Differentiate.** The derivative of $\dfrac1R$ is $-\dfrac1{R^2}$. Every term gets the same minus sign, so it drops out.

📖 **Not clear yet? Read:** [Lesson 10: Harder: a letter that appears twice](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

**Step 1.** $R=\dfrac{100\times200}{100+200}=\dfrac{20000}{300}=66.7\ \Omega$.

**Step 2.** Differentiate $\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}$: $\dfrac{\Delta R}{R^2}=\dfrac{\Delta R_1}{R_1^2}+\dfrac{\Delta R_2}{R_2^2}$.

**Step 3.** $\Delta R=(66.7)^2\left(\dfrac3{100^2}+\dfrac4{200^2}\right)=4444\thinspace (3\times10^{-4}+1\times10^{-4})=1.8\ \Omega$.

**Step 4.** In percent: $\dfrac{1.8}{66.7}=2.7\%$.

**✅ Answer.** $(66.7\pm1.8)\ \Omega$, that is $2.7\%$

**🔍 Does it make sense?** Largest: $103$ and $204$ in parallel give $68.4$. That is $1.7$ more than $66.7$. ✓

**🩺 Where students slip.** Adding the relative errors of product and sum: $3\%+2\%+2.3\%=7.3\%$. It counts the same errors twice.

**📌 Remember.** Same letter twice? Rewrite it so that it appears once, or differentiate.

</details>

---

<a id="a2"></a>
### A2 · Focal length

![A2 Focal length](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For a mirror, object and image distances have sizes $u=(50.0\pm0.5)$ cm and $v=(20.0\pm0.2)$ cm, with $\dfrac1f=\dfrac1u+\dfrac1v$ (sizes only). Find $f$ with its error.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A mirror forms an image. Both distances were measured with an error. The focal length is calculated from them.

**2. What do the words tell me?**

- $\dfrac1f=\dfrac1u+\dfrac1v$ → the same structure as parallel resistors
- "sizes only" → all numbers positive, no sign convention needed

**3. What do I want, and what is my plan?**

- I want: $f$ and $\Delta f$.
- **My strategy:** Differentiate the formula with $\dfrac1f$ directly. Do not touch $\dfrac{uv}{u+v}$ for the error.

**4. Which idea, and why?** **Differentiate:** $\dfrac{\Delta f}{f^2}=\dfrac{\Delta u}{u^2}+\dfrac{\Delta v}{v^2}$. It is $\dfrac1f$ that is a sum, so the errors of $\dfrac1u$ and $\dfrac1v$ add.

📖 **Not clear yet? Read:** [Lesson 10: Harder: a letter that appears twice](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

**Step 1.** $f=\dfrac{uv}{u+v}=\dfrac{50.0\times20.0}{70.0}=14.3$ cm.

**Step 2.** $\Delta f=f^2\left(\dfrac{\Delta u}{u^2}+\dfrac{\Delta v}{v^2}\right)=204\left(\dfrac{0.5}{2500}+\dfrac{0.2}{400}\right)$.

**Step 3.** $=204\thinspace (0.0002+0.0005)=0.14$ cm, rounded to $0.1$ cm.

**✅ Answer.** $(14.3\pm0.1)$ cm

**🔍 Does it make sense?** Largest: $\dfrac{50.5\times20.2}{70.7}=14.43$ cm. That is $0.14$ above $14.29$. ✓

**🩺 Where students slip.** Writing $\Delta f=\Delta u+\Delta v$. It is $\dfrac1f$ that is a sum, not $f$. That would give $0.7$ cm, five times too much.

</details>

---

<a id="a3"></a>
### A3 · Units made from nature

![A3 Units made from nature](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* The speed of light $c$, gravitational constant $G$ and Planck's constant $h$ are chosen as base quantities. Then the dimensions of<br>(A) length are those of $\sqrt{\dfrac{hG}{c^3}}$<br>(B) mass are those of $\sqrt{\dfrac{hc}{G}}$<br>(C) time are those of $\sqrt{\dfrac{hG}{c^5}}$<br>(D) energy are those of $\sqrt{\dfrac{hc^3}{G}}$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Somebody chooses $c$, $G$ and $h$ as basic quantities. Length, mass, time and energy must now be built from them.

**2. What do the words tell me?**

- "dimensions of ... are those of" → square the root expression and test it
- $hG$ and $\dfrac hG$ appear in all options → calculate them once

**3. What do I want, and what is my plan?**

- I want: To test four given expressions, not to derive them.
- **My strategy:** Work with the **squares**: no roots. Get $[hG]$ and $[h/G]$, then multiply or divide by powers of $c$.

**4. Which idea, and why?** **Dimensions of a product** = product of the dimensions. $[c]=[\mathrm{LT^{-1}}]$, $[G]=[\mathrm{M^{-1}L^3T^{-2}}]$, $[h]=[\mathrm{ML^2T^{-1}}]$.

📖 **Not clear yet? Read:** [Lesson 5: A new system of units](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

**Step 1.** $[hG]=[\mathrm{L^5T^{-3}}]$. Divide by $[c^3]=[\mathrm{L^3T^{-3}}]$: $[\mathrm{L^2}]$. The root is a length. **(A) true.**

**Step 2.** $\left[\dfrac hG\right]=[\mathrm{M^2L^{-1}T}]$. Multiply by $[c]$: $[\mathrm{M^2}]$. The root is a mass. **(B) true.**

**Step 3.** $\left[\dfrac{hG}{c^5}\right]=\dfrac{[\mathrm{L^5T^{-3}}]}{[\mathrm{L^5T^{-5}}]}=[\mathrm{T^2}]$. The root is a time. **(C) true.**

**Step 4.** Energy $=mc^2=\sqrt{\dfrac{hc}G}\cdot c^2=\sqrt{\dfrac{hc^5}G}$, not $\sqrt{\dfrac{hc^3}G}$. **(D) false.**

**✅ Answer.** A, B, C

**🔍 Does it make sense?** Length ÷ time from (A) and (C): $\sqrt{\dfrac{hG}{c^3}\cdot\dfrac{c^5}{hG}}=c$, a velocity. ✓

**🩺 Where students slip.** Solving three equations for each option. Combining known results, as in the last step, is much faster.

</details>

---

<a id="a4"></a>
### A4 · Two unusual verniers

![A4 Two unusual verniers](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Both callipers have $1$ mm main-scale divisions and $10$ vernier divisions. In $C_1$ the $10$ vernier divisions equal $9$ main divisions. In $C_2$ they equal $11$ main divisions. In both, the vernier zero lies between $34$ and $35$ mm and the 6th vernier line coincides. Find the two readings.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Two callipers measure two objects. In $C_1$ the vernier divisions are shorter than $1$ mm, in $C_2$ they are longer.

**2. What do the words tell me?**

- $10$ vernier = $9$ main → one vernier division $0.9$ mm
- $10$ vernier = $11$ main → one vernier division $1.1$ mm
- 6th line coincides → this line stands exactly on a whole millimetre

**3. What do I want, and what is my plan?**

- I want: The position $x$ of the vernier zero, between $34$ and $35$ mm.
- **My strategy:** Forget the least-count formula. Write where the 6th line is: $x+6\times$ (one vernier division) = whole number.

**4. Which idea, and why?** **Geometry of the vernier.** Coinciding means: both lines are at the same place. This is true for every vernier, also a strange one.

📖 **Not clear yet? Read:** [Lesson 11: The vernier: reading between the lines](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

**Step 1.** $C_1$: the 6th line is at $x+6(0.9)=x+5.4$. For $34\lt x\lt 35$ it lies between $39.4$ and $40.4$. So it is $40$.

**Step 2.** $x=40-5.4=34.6$ mm.

**Step 3.** $C_2$: the 6th line is at $x+6(1.1)=x+6.6$, between $40.6$ and $41.6$. So it is $41$.

**Step 4.** $x=41-6.6=34.4$ mm.

**✅ Answer.** $34.6$ mm; $34.4$ mm

**🔍 Does it make sense?** $C_1$ by the usual rule: $34+6(0.1)=34.6$. ✓

**🩺 Where students slip.** Using $34+6(0.1)$ for $C_2$. When the vernier divisions are longer, count from the other end: $34+(10-6)(0.1)$.

</details>

---

<a id="a5"></a>
### A5 · Surface area of a wire

![A5 Surface area of a wire](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A wire is $(4.2\pm0.1)$ cm long. A screw gauge of pitch $1$ mm with $100$ divisions shows $2$ mm on the main scale and $35$ on the circular scale. Find the curved surface area to the correct significant figures, and its percentage error.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A thin wire is a cylinder. The length is measured with a ruler, the diameter with a screw gauge.

**2. What do the words tell me?**

- curved surface → $A=\pi d\ell$, no circles at the ends
- cm and mm → bring both to cm
- $4.2$ cm → two significant figures, the weakest value

**3. What do I want, and what is my plan?**

- I want: $A$ with honest digits, and $\dfrac{\Delta A}A$.
- **My strategy:** Diameter from the screw gauge, then the area, then add the two relative errors.

**4. Which idea, and why?** **Product:** relative errors add, and the fewest significant figures decide.

📖 **Not clear yet? Read:** [Lesson 9: Multiplying: relative errors add](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

**Step 1.** Least count $=\dfrac1{100}=0.01$ mm. $d=2+35(0.01)=2.35$ mm $=0.235$ cm, error $0.001$ cm.

**Step 2.** $A=\pi(0.235)(4.2)=3.10\ \mathrm{cm^2}$. Two figures: $3.1\ \mathrm{cm^2}$.

**Step 3.** $\dfrac{\Delta A}A=\dfrac{\Delta d}d+\dfrac{\Delta\ell}\ell=\dfrac{0.001}{0.235}+\dfrac{0.1}{4.2}=0.43\%+2.38\%=2.8\%$.

**✅ Answer.** $3.1\ \mathrm{cm^2}$; $2.8\%$

**🔍 Does it make sense?** Almost all of the error comes from the ruler, as expected. ✓

**🩺 Where students slip.** Giving three figures because $d$ has three. The weakest measurement decides.

</details>

---

<a id="a6"></a>
### A6 · The same quantity twice

![A6 The same quantity twice](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A ratio is $r=\dfrac{a}{1+a}$ with $a=0.25\pm0.01$. Find $r$ with its error.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** $r$ is calculated from one measured number $a$, which stands above and below the line.

**2. What do the words tell me?**

- $a$ appears twice → the product rule overcounts
- one variable only → an ordinary derivative is enough

**3. What do I want, and what is my plan?**

- I want: $r$ and $\Delta r$.
- **My strategy:** Differentiate $r$ with respect to $a$. Then $\Delta r=\left|\dfrac{dr}{da}\right|\Delta a$.

**4. Which idea, and why?** **Small changes.** If $a$ is too big, top and bottom are both too big, and a part of the error cancels. The derivative takes care of this.

📖 **Not clear yet? Read:** [Lesson 10: Harder: a letter that appears twice](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

**Step 1.** $r=\dfrac{0.25}{1.25}=0.200$.

**Step 2.** $\dfrac{dr}{da}=\dfrac{1\cdot(1+a)-a\cdot1}{(1+a)^2}=\dfrac1{(1+a)^2}=\dfrac1{1.5625}=0.64$.

**Step 3.** $\Delta r=0.64\times0.01=0.0064$, rounded to $0.006$.

**✅ Answer.** $0.200\pm0.006$

**🔍 Does it make sense?** Put in $a=0.26$: $\dfrac{0.26}{1.26}=0.2063$. That is $0.006$ more. ✓

**🩺 Where students slip.** Adding relative errors of top and bottom gives $0.0096$. The rule needs **independent** quantities.

</details>

---

<a id="a7"></a>
### A7 · Error inside an exponential

![A7 Error inside an exponential](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $Q(t)=A^2e^{-\alpha t}$ with $\alpha=0.3\ \mathrm{s^{-1}}$ known exactly. The errors in $A$ and $t$ are $1\%$ and $2\%$. Find the percentage error in $Q$ at $t=5$ s.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A quantity decays with time. $A$ and $t$ were measured with errors, $\alpha$ is exact.

**2. What do the words tell me?**

- $A^2$ → factor $2$ for the relative error of $A$
- $e^{-\alpha t}$ → $t$ sits in an exponent: take the logarithm
- "$2\%$ in $t$" and $t=5$ s → $\Delta t=0.1$ s

**3. What do I want, and what is my plan?**

- I want: $\dfrac{\Delta Q}Q$ at $t=5$ s.
- **My strategy:** Take $\ln$ so that the exponent comes down. Then differentiate.

**4. Which idea, and why?** **Logarithm, then differentiate.** $d(\ln Q)=\dfrac{dQ}Q$ is already the relative error.

📖 **Not clear yet? Read:** [Lesson 10: Harder: a letter that appears twice](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

**Step 1.** $\ln Q=2\ln A-\alpha t$.

**Step 2.** Differentiate, all terms positive: $\dfrac{\Delta Q}Q=2\dfrac{\Delta A}A+\alpha\thinspace \Delta t$.

**Step 3.** $\Delta t=2\%\times5=0.1$ s.

**Step 4.** $\dfrac{\Delta Q}Q=2(1\%)+0.3(0.1)=2\%+3\%=5\%$.

**✅ Answer.** $5\%$

**🔍 Does it make sense?** $e^{-0.3(0.1)}=0.970$: a change of $3\%$ from the time. ✓

**🩺 Where students slip.** Adding $2\%$ for $t$. In an exponent the **absolute** error of $t$ matters.

</details>

---

<a id="a8"></a>
### A8 · Kepler's law from dimensions

![A8 Kepler's law from dimensions](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The period $T$ of a satellite depends on the radius $r$ of its orbit, the mass $M$ of the planet and $G$. Find the law. If one satellite of a planet has $4$ times the orbit radius of another, find the ratio of their periods.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A satellite circles a planet. We do not know the formula, only what it can depend on.

**2. What do the words tell me?**

- "depends on $r$, $M$, $G$" → $T=kr^xM^yG^z$
- "ratio of their periods", same planet → $k$, $M$ and $G$ cancel

**3. What do I want, and what is my plan?**

- I want: The powers $x,y,z$, then $\dfrac{T_2}{T_1}$.
- **My strategy:** T appears only in $G$, so begin with T. Then M, then L. For the ratio use only the power of $r$.

**4. Which idea, and why?** **Matching powers.** The unknown number $k$ does not matter in a ratio.

📖 **Not clear yet? Read:** [Lesson 4: Find a formula without theory](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

**Step 1.** $[\mathrm T]=[\mathrm L]^x[\mathrm M]^y[\mathrm{M^{-1}L^3T^{-2}}]^z$.

**Step 2.** T: $1=-2z$, so $z=-\tfrac12$. M: $0=y-z$, so $y=-\tfrac12$. L: $0=x+3z$, so $x=\tfrac32$.

**Step 3.** $T=k\thinspace r^{3/2}M^{-1/2}G^{-1/2}=k\sqrt{\dfrac{r^3}{GM}}$.

**Step 4.** $\dfrac{T_2}{T_1}=4^{3/2}=(\sqrt4)^3=8$.

**✅ Answer.** $T=k\sqrt{\dfrac{r^3}{GM}}$; $8:1$

**🔍 Does it make sense?** This is Kepler's third law, $T^2\propto r^3$. ✓

**🩺 Where students slip.** Trying to find the period itself. Without $k$ only ratios can be found.

</details>

---

<a id="a9"></a>
### A9 · Radius of an explosion

![A9 Radius of an explosion](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The radius $R$ of a strong blast wave depends on the energy $E$ released, the air density $\rho$ and the time $t$. Find the law. Two explosions are photographed at the same time after they start. One has twice the radius. How many times bigger is its energy?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A strong explosion pushes a round wall of air outwards. Its radius grows with time.

**2. What do the words tell me?**

- "depends on $E$, $\rho$, $t$" → $R=kE^x\rho^yt^z$
- same time, same air → only the power of $E$ matters
- twice the radius → solve for $E$ as a function of $R$

**3. What do I want, and what is my plan?**

- I want: The law, then $\dfrac{E_2}{E_1}$.
- **My strategy:** M gives $y=-x$. Put it into L. T gives $z$ at the end. Then turn the law round.

**4. Which idea, and why?** **Matching powers.** $[E]=[\mathrm{ML^2T^{-2}}]$, $[\rho]=[\mathrm{ML^{-3}}]$.

📖 **Not clear yet? Read:** [Lesson 4: Find a formula without theory](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

**Step 1.** $[\mathrm L]=[\mathrm{ML^2T^{-2}}]^x[\mathrm{ML^{-3}}]^y[\mathrm T]^z$.

**Step 2.** M: $0=x+y$, so $y=-x$. L: $1=2x-3y=5x$, so $x=\tfrac15$ and $y=-\tfrac15$.

**Step 3.** T: $0=-2x+z$, so $z=\tfrac25$. Therefore $R=k\left(\dfrac{Et^2}\rho\right)^{1/5}$.

**Step 4.** At the same $t$ and $\rho$: $E\propto R^5$. Twice the radius: $2^5=32$ times the energy.

**✅ Answer.** $R=k\left(\dfrac{Et^2}{\rho}\right)^{1/5}$; $32$ times

**🔍 Does it make sense?** Dimensions: $\dfrac{[\mathrm{ML^2T^{-2}}][\mathrm{T^2}]}{[\mathrm{ML^{-3}}]}=[\mathrm{L^5}]$. The fifth root is a length. ✓

**🩺 Where students slip.** Guessing $E\propto R^3$ from the volume. The wall is not only bigger at the same time. It also moves faster, and that needs extra energy.

</details>

---

<a id="a10"></a>
### A10 · Flow through a pipe

![A10 Flow through a pipe](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The volume of liquid flowing per second through a pipe depends on the pressure drop per unit length $\dfrac p\ell$, the radius $r$ and the viscosity $\eta$. Find the law. By what factor does the flow fall if the radius is halved?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A liquid is pushed slowly through a pipe. Friction inside the liquid slows it down.

**2. What do the words tell me?**

- volume per second → $[\mathrm{L^3T^{-1}}]$
- pressure drop **per unit length** → one quantity, $[\mathrm{ML^{-2}T^{-2}}]$
- radius halved → only the power of $r$ matters

**3. What do I want, and what is my plan?**

- I want: The powers in $k\left(\dfrac p\ell\right)^xr^y\eta^z$.
- **My strategy:** M gives $z=-x$. T then gives $x$. L gives $y$.

**4. Which idea, and why?** **Matching powers.** There are only three equations. So $p$ and $\ell$ must come together as one quantity.

📖 **Not clear yet? Read:** [Lesson 4: Find a formula without theory](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

**Step 1.** $\left[\dfrac p\ell\right]=\dfrac{[\mathrm{ML^{-1}T^{-2}}]}{[\mathrm L]}=[\mathrm{ML^{-2}T^{-2}}]$, and $[\eta]=[\mathrm{ML^{-1}T^{-1}}]$.

**Step 2.** M: $0=x+z$. T: $-1=-2x-z=-x$. So $x=1$ and $z=-1$.

**Step 3.** L: $3=-2x+y-z=-2+y+1$. So $y=4$.

**Step 4.** Flow $=k\dfrac{pr^4}{\eta\ell}$. Half the radius: $\left(\tfrac12\right)^4=\tfrac1{16}$ of the flow.

**✅ Answer.** Flow $=k\thinspace \dfrac{pr^4}{\eta\ell}$; $16$ times less

**🔍 Does it make sense?** More pressure gives more flow, a thicker liquid gives less. ✓

**🩺 Where students slip.** Expecting $r^2$ from the area. The speed itself also grows as $r^2$.

</details>

---

<a id="a11"></a>
### A11 · Which pairs match?

![A11 Which pairs match?](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* Which pairs have the same dimensions?<br>(A) Torque and energy<br>(B) Surface tension and spring constant<br>(C) Pressure and energy per unit volume<br>(D) Impulse and force

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Write the formula that **defines** each quantity. Then compare, pair by pair.

📖 **Not clear yet? Read:** [Lesson 2: Dimensions: what is it made of?](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Defining formula for each, dimensions, compare.

**Step 1.** Torque $=rF$ and energy $=Fs$: both force × length, $[\mathrm{ML^2T^{-2}}]$. **(A) true.**

**Step 2.** Surface tension $=\dfrac F\ell$ and $k=\dfrac Fx$: both $[\mathrm{MT^{-2}}]$. **(B) true.**

**Step 3.** Energy per volume: $\dfrac{[\mathrm{ML^2T^{-2}}]}{[\mathrm{L^3}]}=[\mathrm{ML^{-1}T^{-2}}]$, the same as pressure. **(C) true.**

**Step 4.** Impulse = force × time $=[\mathrm{MLT^{-1}}]$, force $=[\mathrm{MLT^{-2}}]$. **(D) false.**

**✅ Answer.** A, B, C

**🔍 Does it make sense?** Impulse is a change of momentum, $mv$: $[\mathrm{MLT^{-1}}]$. Not a force. ✓

**🩺 Where students slip.** Concluding that torque **is** energy. Same dimensions do not mean the same quantity.

</details>

---

<a id="a12"></a>
### A12 · Matching: constants

![A12 Matching: constants](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Match each quantity with its dimensions.

| Quantity | Dimensions |
|---|---|
| (P) Boltzmann constant, energy $=k_BT$ | (1) $[\mathrm{ML^2T^{-1}}]$ |
| (Q) Coefficient of viscosity | (2) $[\mathrm{MLT^{-3}K^{-1}}]$ |
| (R) Planck's constant | (3) $[\mathrm{ML^2T^{-2}K^{-1}}]$ |
| (S) Thermal conductivity, $\dfrac{Q}{t}=\dfrac{\kappa A\thinspace \Delta\theta}{d}$ | (4) $[\mathrm{ML^{-1}T^{-1}}]$ |

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Which constants have to do with **temperature**? This splits the table in two halves at once.

📖 **Not clear yet? Read:** [Lesson 2: Dimensions: what is it made of?](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Sort by K first. Then solve each given formula for its constant.

**Step 1.** P: $k_B=\dfrac{\text{energy}}{T}$: $[\mathrm{ML^2T^{-2}K^{-1}}]$ → 3.

**Step 2.** Q: $\eta=\dfrac F{6\pi rv}$: $[\mathrm{ML^{-1}T^{-1}}]$ → 4.

**Step 3.** R: $h=\dfrac E\nu$: $[\mathrm{ML^2T^{-1}}]$ → 1.

**Step 4.** S: $\kappa=\dfrac Qt\cdot\dfrac d{A\thinspace \Delta\theta}$: $\dfrac{[\mathrm{ML^2T^{-3}}][\mathrm L]}{[\mathrm{L^2}][\mathrm K]}=[\mathrm{MLT^{-3}K^{-1}}]$ → 2.

**✅ Answer.** P→3, Q→4, R→1, S→2

**🔍 Does it make sense?** Every number is used exactly once. ✓

**🩺 Where students slip.** Mixing up temperature K with time T.

</details>

---

<a id="a13"></a>
### A13 · A number hidden in nature

![A13 A number hidden in nature](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* From Coulomb's law $F=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r^2}$ find the dimensions of $\varepsilon_0$. Then find the dimensions of $\dfrac{e^2}{\varepsilon_0hc}$, where $e$ is charge.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

First solve Coulomb's law for $\varepsilon_0$. Then work out $\varepsilon_0hc$ as **one** block and compare it with $e^2$.

📖 **Not clear yet? Read:** [Lesson 1: Measuring is counting](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Get $[\varepsilon_0]$, then $[hc]$, multiply, compare with $[e^2]$.

**Step 1.** $\varepsilon_0=\dfrac{q_1q_2}{4\pi Fr^2}$, so $[\varepsilon_0]=\dfrac{[\mathrm{A^2T^2}]}{[\mathrm{MLT^{-2}}][\mathrm{L^2}]}=[\mathrm{M^{-1}L^{-3}T^4A^2}]$.

**Step 2.** $[hc]=[\mathrm{ML^2T^{-1}}][\mathrm{LT^{-1}}]=[\mathrm{ML^3T^{-2}}]$.

**Step 3.** $[\varepsilon_0hc]=[\mathrm{M^{-1}L^{-3}T^4A^2}][\mathrm{ML^3T^{-2}}]=[\mathrm{T^2A^2}]$.

**Step 4.** $[e^2]=[\mathrm{A^2T^2}]$. The ratio has no dimensions.

**✅ Answer.** $[\mathrm{M^{-1}L^{-3}T^4A^2}]$; the second is dimensionless

**🔍 Does it make sense?** Shortcut: $\dfrac{e^2}{\varepsilon_0}$ is force × length², and $hc$ is energy × length. Both are $[\mathrm{ML^3T^{-2}}]$. ✓

**🩺 Where students slip.** Treating $4\pi$ as if it had dimensions.

</details>

---

<a id="a14"></a>
### A14 · How many swings should I count?

![A14 How many swings should I count?](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* You want $g$ to within $1\%$. The pendulum is $(100.0\pm0.1)$ cm long and its period is about $2$ s. Your timing error is $0.1$ s, whatever the total time. Find the least number of swings to count.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

The length already uses a part of the allowed $1\%$. How much is left for the time?

📖 **Not clear yet? Read:** [Lesson 10: Harder: a letter that appears twice](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Error of $g$ = length part + 2 × time part $\le1\%$. Put in $t=2n$ and solve for $n$.

**Step 1.** $g=\dfrac{4\pi^2\ell}{T^2}$: $\dfrac{\Delta g}g=\dfrac{\Delta\ell}\ell+2\dfrac{\Delta t}t$.

**Step 2.** Length part: $\dfrac{0.1}{100.0}=0.1\%$. So $0.9\%=0.009$ is left for the time.

**Step 3.** $2\cdot\dfrac{0.1}{2n}=\dfrac{0.1}n\le0.009$, so $n\ge11.1$.

**Step 4.** $n$ is a whole number: $12$ swings.

**✅ Answer.** $12$ swings

**🔍 Does it make sense?** $n=12$: $0.1\%+0.83\%=0.93\%$, fine. $n=11$: $0.1\%+0.91\%=1.01\%$, just too much. ✓

**🩺 Where students slip.** Rounding $11.1$ down to $11$. Then the error is just above $1\%$.

</details>

---

<a id="a15"></a>
### A15 · Young's modulus of a wire

![A15 Young's modulus of a wire](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Paragraph)* $Y=\dfrac{4MgL}{\pi d^2\ell}$. In an experiment $M=2.00$ kg and $g=9.8\ \mathrm{m/s^2}$ are taken as exact, $L=(2.000\pm0.001)$ m, diameter $d=(0.50\pm0.01)$ mm and extension $\ell=(1.25\pm0.02)$ mm. Find $Y$, its error, and the measurement that should be improved first.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Write down the error contribution of each quantity **separately**. Do not add too early.

📖 **Not clear yet? Read:** [Lesson 10: Harder: a letter that appears twice](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Value of $Y$ in SI units. Then a list: $L$ once, $d$ twice, $\ell$ once. Add, and look at the largest.

**Step 1.** $Y=\dfrac{4(2.00)(9.8)(2.000)}{\pi(0.50\times10^{-3})^2(1.25\times10^{-3})}=1.6\times10^{11}\ \mathrm{N/m^2}$.

**Step 2.** $L$: $\dfrac{0.001}{2.000}=0.05\%$. $d$: $2\cdot\dfrac{0.01}{0.50}=4\%$. $\ell$: $\dfrac{0.02}{1.25}=1.6\%$.

**Step 3.** Sum: $5.65\%$. $\Delta Y=0.0565\times1.6\times10^{11}=0.09\times10^{11}$, rounded to $0.1\times10^{11}$.

**Step 4.** The diameter gives the most, $4\%$. Improve $d$ first.

**✅ Answer.** $(1.6\pm0.1)\times10^{11}\ \mathrm{N/m^2}$; improve $d$

**🔍 Does it make sense?** Steel has about $2\times10^{11}\ \mathrm{N/m^2}$. The size is right. ✓

**🩺 Where students slip.** Improving $L$ because it is the easiest. It hardly contributes.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
