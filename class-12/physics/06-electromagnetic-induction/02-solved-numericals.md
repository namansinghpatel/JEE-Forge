# Electromagnetic Induction — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\Phi$ flux through one turn, $\mathcal E$ induced emf, $L$ self-inductance, $M$ mutual inductance, $\tau=\frac LR$. $\otimes$ into the page. $\mu_0=4\pi\times10^{-7}$ T m/A. $g=10\ \mathrm{m/s^2}$ if not given. Coils are ideal unless a resistance is given.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Flux · [B2](#b2) Growing field · [B3](#b3) Flux as a function · [B4](#b4) North pole comes · [B5](#b5) Moving rod · [B6](#b6) Aeroplane · [B7](#b7) Turning rod · [B8](#b8) Generator · [B9](#b9) Self-induction · [B10](#b10) Energy in a coil · [B11](#b11) Two coils · [B12](#b12) Solenoid · [B13](#b13) Time constant · [B14](#b14) Thin sheets · [B15](#b15) Charge

**🟡 Medium** — [M1](#m1) Pulled rod · [M2](#m2) Loop leaves the field · [M3](#m3) Turned over · [M4](#m4) Copper disc · [M5](#m5) Loop in a solenoid · [M6](#m6) Frame beside a wire · [M7](#m7) Half the current · [M8](#m8) Energy of two fields · [M9](#m9) Joined inductors · [M10](#m10) Find M · [M11](#m11) Pull a loop out · [M12](#m12) Read the graph · [M13](#m13) First and last moment · [M14](#m14) What the generator costs · [M15](#m15) Switched off

**🔴 Advanced** — [A1](#a1) Falling rod · [A2](#a2) One push · [A3](#a3) Rod with a capacitor · [A4](#a4) Field in rings · [A5](#a5) Rod in a growing field · [A6](#a6) Ring that starts to turn · [A7](#a7) Two rods · [A8](#a8) Fastest storing · [A9](#a9) Core pulled out · [A10](#a10) Turning rod on a ring · [A11](#a11) Small loop in a large one · [A12](#a12) Half a disc of wire · [A13](#a13) Shared heat · [A14](#a14) Two reasons at once · [A15](#a15) Falling magnets

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Flux

![B1 Flux](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

A loop of $0.020\ \mathrm{m^2}$ is in a field of $0.50$ T. Its normal makes $60°$ with the field. Find the flux.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "normal makes $60°$" → $\cos60°$

**2. Which idea, and why?** Only the part along the normal goes through.

📖 **Not clear yet? Read:** [Lesson 1: Counting lines](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $0.5\cdot0.02\cdot\cos60°$.

**✅ Answer.** $5.0\times10^{-3}$ Wb

**🔍 Does it make sense?** $0.01\cdot0.5=0.005$. ✓

**🩺 Where students slip.** $\sin60°$.

</details>

---

<a id="b2"></a>
### B2 · Growing field

![B2 Growing field](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

A coil ($50$ turns, $0.020\ \mathrm{m^2}$) stands across a field that grows from $0.10$ T to $0.40$ T in $0.050$ s. Find the average emf.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- field grows in a time → $N\dfrac{\Delta\Phi}{\Delta t}$

**2. Which idea, and why?** Area and angle stay.

📖 **Not clear yet? Read:** [Lesson 2: A change makes a voltage](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $50\cdot\dfrac{0.02\cdot0.30}{0.05}$.

**✅ Answer.** $6.0$ V

**🔍 Does it make sense?** $0.006\cdot50=0.3$; $\dfrac{0.3}{0.05}=6$. ✓

</details>

---

<a id="b3"></a>
### B3 · Flux as a function

![B3 Flux as a function](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

The flux through a loop is $\Phi=6t^2+7t+1$ (in mWb, $t$ in s), $R=2.0\ \Omega$. Find emf and current at $t=2$ s.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- $\Phi(t)$ as a formula → derivative

**2. Which idea, and why?** The emf is the slope.

📖 **Not clear yet? Read:** [Lesson 2: A change makes a voltage](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $\lvert\mathcal E\rvert=12t+7$ in mV.

**✅ Answer.** $31$ mV; $15.5$ mA

**🔍 Does it make sense?** $24+7=31$; $\dfrac{31}2=15.5$. ✓

**🩺 Where students slip.** Putting $t=2$ into $\Phi$.

</details>

---

<a id="b4"></a>
### B4 · North pole comes

![B4 North pole comes](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

The north pole of a magnet comes near a loop. Which way does the current run, seen from the magnet?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "north pole comes near" → the loop pushes it back

**2. Which idea, and why?** Lenz: against the change.

📖 **Not clear yet? Read:** [Lesson 3: Against the change](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** The loop shows it a north pole. North faces you when the current runs against the clock.

**✅ Answer.** against the clock

**🔍 Does it make sense?** North against north: repulsion. ✓

</details>

---

<a id="b5"></a>
### B5 · Moving rod

![B5 Moving rod](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

A rod of $0.50$ m moves with $10$ m/s at right angles to $0.40$ T. Find the emf.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- rod, all at right angles → $Blv$

**2. Which idea, and why?** The force on the charges sorts them to the ends.

📖 **Not clear yet? Read:** [Lesson 4: A wire that flies](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $Blv$.

**✅ Answer.** $2.0$ V

**🔍 Does it make sense?** $0.4\cdot0.5\cdot10=2$. ✓

</details>

---

<a id="b6"></a>
### B6 · Aeroplane

![B6 Aeroplane](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

A plane with $25$ m wing span flies level with $1800$ km/h. Field $5.0\times10^{-5}$ T, dip $30°$. Find the emf between the tips.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "level", dip → vertical part of $B$

**2. Which idea, and why?** Wings and speed are both horizontal.

📖 **Not clear yet? Read:** [Lesson 4: A wire that flies](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** Only the vertical part counts: $B\sin30°$. $v=500$ m/s.

**Step 2.** $2.5\times10^{-5}\cdot25\cdot500$.

**✅ Answer.** $0.31$ V

**🔍 Does it make sense?** $625\cdot5\times10^{-4}=0.3125$. ✓

**🩺 Where students slip.** km/h not changed.

</details>

---

<a id="b7"></a>
### B7 · Turning rod

![B7 Turning rod](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

A rod of $1.0$ m turns about one end with $400$ rad/s across $0.50$ T. Find the emf between its ends.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- "turns about one end" → $\dfrac12B\omega l^2$

**2. Which idea, and why?** The average speed is half the speed of the tip.

📖 **Not clear yet? Read:** [Lesson 6: Turning rods and discs](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $\frac12B\omega l^2$.

**✅ Answer.** $100$ V

**🔍 Does it make sense?** $0.5\cdot1\cdot200=100$. ✓

</details>

---

<a id="b8"></a>
### B8 · Generator

![B8 Generator](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

A coil with $200$ turns of $0.050\ \mathrm{m^2}$ turns with $100$ rad/s in $0.30$ T. Find the greatest emf, and the emf at $t=0.010$ s (flux greatest at $t=0$).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- turning coil → $NBA\omega$, sine

**2. Which idea, and why?** At the start the flux is greatest, so the emf is zero.

📖 **Not clear yet? Read:** [Lesson 7: The generator](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $NBA\omega$.

**Step 2.** $300\sin(1.0\text{ rad})=300\cdot0.841$.

**✅ Answer.** $300$ V; $252$ V

**🔍 Does it make sense?** $200\cdot0.3\cdot0.05\cdot100=300$. ✓

**🩺 Where students slip.** Calculator in degrees.

</details>

---

<a id="b9"></a>
### B9 · Self-induction

![B9 Self-induction](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

The current in a coil of $0.50$ H changes from $2$ A to $6$ A in $0.10$ s. Find the emf.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $L$, change of current → $L\dfrac{\Delta I}{\Delta t}$

**2. Which idea, and why?** The change counts, not the current.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $0.5\cdot\dfrac4{0.1}$.

**✅ Answer.** $20$ V

**🔍 Does it make sense?** $0.5\cdot40=20$. ✓

</details>

---

<a id="b10"></a>
### B10 · Energy in a coil

![B10 Energy in a coil](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

A coil of $0.80$ H carries $4.0$ A. Find its energy.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "energy of a coil" → $\dfrac12LI^2$

**2. Which idea, and why?** Work against the induced voltage.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $\frac12LI^2$.

**✅ Answer.** $6.4$ J

**🔍 Does it make sense?** $0.4\cdot16=6.4$. ✓

</details>

---

<a id="b11"></a>
### B11 · Two coils

![B11 Two coils](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Two coils have $M=0.020$ H. The current in one changes by $5.0$ A/s. Find the emf in the other.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- $M$ and $\dfrac{dI}{dt}$ → product

**2. Which idea, and why?** Flux of one goes through the other.

📖 **Not clear yet? Read:** [Lesson 10: Two coils](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $M\dfrac{dI}{dt}$.

**✅ Answer.** $0.10$ V

**🔍 Does it make sense?** $0.02\cdot5=0.1$. ✓

</details>

---

<a id="b12"></a>
### B12 · Solenoid

![B12 Solenoid](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find $L$ of a solenoid with $500$ turns, $50$ cm long, $10\ \mathrm{cm^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $N$, length, area → $\dfrac{\mu_0N^2A}l$

**2. Which idea, and why?** $N$ counts twice: for the field and for the flux.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\dfrac{4\pi\times10^{-7}\cdot500^2\cdot10^{-3}}{0.5}$.

**✅ Answer.** $6.3\times10^{-4}$ H

**🔍 Does it make sense?** $4\pi\times10^{-7}\cdot500=6.28\times10^{-4}$. ✓

</details>

---

<a id="b13"></a>
### B13 · Time constant

![B13 Time constant](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

A coil with $2.0$ H and $10\ \Omega$ is joined to $20$ V. Find $\tau$, the final current, and the current after $\tau$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- coil with resistance → $\tau$, $\dfrac VR$, $63\%$

**2. Which idea, and why?** At the end the coil is a wire.

📖 **Not clear yet? Read:** [Lesson 11: The current needs time](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\tau=\dfrac LR$, $I_0=\dfrac VR$, $0.63I_0$.

**✅ Answer.** $0.20$ s; $2.0$ A; $1.3$ A

**🔍 Does it make sense?** $2\cdot0.63=1.26$. ✓

</details>

---

<a id="b14"></a>
### B14 · Thin sheets

![B14 Thin sheets](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Why is the core of a transformer made of thin insulated sheets?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "thin insulated sheets" → eddy currents

**2. Which idea, and why?** Small closed ways: small emf, large resistance.

📖 **Not clear yet? Read:** [Lesson 8: Currents in a block of metal](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** Eddy currents need wide closed ways. The sheets cut these ways: little current, little heat.

**✅ Answer.** to make eddy currents small

**🔍 Does it make sense?** The sheets lie along the field, so the field is not weakened. ✓

</details>

---

<a id="b15"></a>
### B15 · Charge

![B15 Charge](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

A coil ($100$ turns, $10\ \mathrm{cm^2}$, $20\ \Omega$) stands across $0.50$ T. The field is switched off. Find the charge that flows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "charge that flows" → $\dfrac{N\Delta\Phi}R$

**2. Which idea, and why?** $I\thinspace \Delta t$: the time cancels.

📖 **Not clear yet? Read:** [Lesson 2: A change makes a voltage](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $\dfrac{N\Delta\Phi}R=\dfrac{100\cdot10^{-3}\cdot0.5}{20}$.

**✅ Answer.** $2.5$ mC

**🔍 Does it make sense?** $\dfrac{0.05}{20}=0.0025$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Pulled rod

![M1 Pulled rod](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

A rod of $20$ cm is pulled with $4.0$ m/s over rails in $0.50$ T. The circuit has $0.40\ \Omega$. Find current, force and power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- rod on rails, constant speed → pull = brake

**2. Which idea, and why?** The rod is a battery.

**3. My strategy.** Emf → current → force → power.

📖 **Not clear yet? Read:** [Lesson 5: On rails](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Rod = battery, then $BIl$.

**Step 1.** $\mathcal E=0.40$ V, $I=1.0$ A.

**Step 2.** $F=0.5\cdot1\cdot0.2$, $P=Fv$.

**✅ Answer.** $1.0$ A; $0.10$ N; $0.40$ W

**🔍 Does it make sense?** $I^2R=1\cdot0.4=0.4$. ✓

**🩺 Where students slip.** Forgetting that the hand must pull although the speed is constant.

</details>

---

<a id="m2"></a>
### M2 · Loop leaves the field

![M2 Loop leaves the field](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

A loop $8$ cm × $2$ cm with a small cut leaves a field of $0.30$ T with $1.0$ cm/s. Find the emf and how long it lasts, if it moves at right angles to (a) the long side, (b) the short side.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- loop leaves the field → one side cuts lines

**2. Which idea, and why?** The other sides are along the motion or outside.

**3. My strategy.** Side across the motion; time = way ÷ speed.

📖 **Not clear yet? Read:** [Lesson 4: A wire that flies](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** The side across the motion counts.

**Step 1.** (a) $0.3\cdot0.08\cdot0.01$, way $2$ cm.

**Step 2.** (b) $0.3\cdot0.02\cdot0.01$, way $8$ cm.

**✅ Answer.** (a) $2.4\times10^{-4}$ V, $2$ s; (b) $6\times10^{-5}$ V, $8$ s

**🔍 Does it make sense?** Both: $\mathcal E\thinspace t=4.8\times10^{-4}$ Wb $=BA$. ✓

**🩺 Where students slip.** Taking the side along the motion.

</details>

---

<a id="m3"></a>
### M3 · Turned over

![M3 Turned over](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

A coil ($500$ turns, radius $10$ cm, $2.0\ \Omega$) stands across the horizontal field of the Earth ($3.0\times10^{-5}$ T) and is turned by $180°$ in $0.25$ s. Find the average emf and current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "turned by $180°$" → flux changes its sign

**2. Which idea, and why?** From $+BA$ to $-BA$.

**3. My strategy.** $2BA$, times $N$, by $t$, by $R$.

📖 **Not clear yet? Read:** [Lesson 2: A change makes a voltage](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $\Delta\Phi=2BA$.

**Step 1.** $500\cdot\dfrac{2\cdot3\times10^{-5}\cdot0.0314}{0.25}$.

**✅ Answer.** $3.8$ mV; $1.9$ mA

**🔍 Does it make sense?** $500\cdot1.88\times10^{-6}=9.4\times10^{-4}$; $\dfrac{9.4}{2.5}=3.8$. ✓

**🩺 Where students slip.** $\Delta\Phi=0$, because the coil looks the same.

</details>

---

<a id="m4"></a>
### M4 · Copper disc

![M4 Copper disc](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A copper disc with radius $10$ cm turns $20$ times per second across a field of $0.20$ T. Find the emf between axis and rim.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- disc, axis to rim → rod of length $r$

**2. Which idea, and why?** All radii have the same voltage.

**3. My strategy.** $\omega=2\pi f$, then $\dfrac12B\omega r^2$.

📖 **Not clear yet? Read:** [Lesson 6: Turning rods and discs](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Every radius is a turning rod.

**Step 1.** $\omega=2\pi\cdot20=125.7$ rad/s.

**Step 2.** Each radius is a rod that turns about one end: $\mathcal E=\dfrac12B\omega r^2$.

**Step 3.** $\dfrac12\cdot0.2\cdot125.7\cdot0.01=0.13$ V. All radii are in parallel: the same voltage.

**✅ Answer.** $0.13$ V

**🔍 Does it make sense?** $0.1\cdot1.257=0.126$. ✓

**🩺 Where students slip.** Multiplying with the number of radii: they are in parallel.

</details>

---

<a id="m5"></a>
### M5 · Loop in a solenoid

![M5 Loop in a solenoid](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

A loop of $2.0\ \mathrm{cm^2}$ lies in a long solenoid with $15$ turns per cm, across the axis. The current grows from $2.0$ A to $4.0$ A in $0.10$ s. Find the emf in the loop.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- loop inside a solenoid → $B=\mu_0nI$

**2. Which idea, and why?** The field inside is even.

**3. My strategy.** $n$ per metre, $\dfrac{dI}{dt}=20$, product.

📖 **Not clear yet? Read:** [Lesson 10: Two coils](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $\mathcal E=\mu_0nA\frac{dI}{dt}$.

**Step 1.** $4\pi\times10^{-7}\cdot1500\cdot2\times10^{-4}\cdot20$.

**✅ Answer.** $7.5\times10^{-6}$ V

**🔍 Does it make sense?** $1.885\times10^{-3}\cdot4\times10^{-3}=7.5\times10^{-6}$. ✓

**🩺 Where students slip.** $n=15$: it must be per metre.

</details>

---

<a id="m6"></a>
### M6 · Frame beside a wire

![M6 Frame beside a wire](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

A rectangular frame ($20$ cm along the wire, $10$ cm wide) lies beside a long wire, near side $5.0$ cm away. Find $M$, and the emf when the current grows with $50$ A/s.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- frame beside a wire → $B$ changes with $x$

**2. Which idea, and why?** On one thin strip $B$ is constant.

**3. My strategy.** Integrate the flux, divide by $I$, then times $50$.

📖 **Not clear yet? Read:** [Lesson 10: Two coils](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Strips of width $dx$: $\Phi=\int\frac{\mu_0I}{2\pi x}b\thinspace dx$.

**Step 1.** $M=\dfrac{\mu_0b}{2\pi}\ln\dfrac{15}5=4\times10^{-8}\cdot1.10$.

**✅ Answer.** $4.4\times10^{-8}$ H; $2.2\ \mathrm{\mu V}$

**🔍 Does it make sense?** $4.4\times10^{-8}\cdot50=2.2\times10^{-6}$. ✓

**🩺 Where students slip.** Using $B$ in the middle of the frame times the area.

</details>

---

<a id="m7"></a>
### M7 · Half the current

![M7 Half the current](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

A coil has $0.30$ H and $6.0\ \Omega$. How long after switching on is the current half of its final value?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "half of its final value" → $e^{-t/\tau}=\dfrac12$

**2. Which idea, and why?** The missing part halves.

**3. My strategy.** $\tau$, then $\ln2$.

📖 **Not clear yet? Read:** [Lesson 11: The current needs time](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $1-e^{-t/\tau}=\frac12$.

**Step 1.** $I=I_0\left(1-e^{-t/\tau}\right)=\dfrac{I_0}2$, so $e^{-t/\tau}=\dfrac12$.

**Step 2.** $\tau=\dfrac LR=\dfrac{0.30}{6.0}=50$ ms.

**Step 3.** $t=\tau\ln2=50\cdot0.693=35$ ms.

**✅ Answer.** $35$ ms

**🔍 Does it make sense?** $50\cdot0.693=34.7$. ✓

**🩺 Where students slip.** $t=\frac\tau2$.

</details>

---

<a id="m8"></a>
### M8 · Energy of two fields

![M8 Energy of two fields](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find the energy density of $B=1.0$ T, and of $E=3.0\times10^6$ V/m. Ratio?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "energy density" → two formulas

**2. Which idea, and why?** $\mu_0$ stands below, $\varepsilon_0$ above.

**3. My strategy.** Both values, ratio.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** $\frac{B^2}{2\mu_0}$, $\frac12\varepsilon_0E^2$.

**Step 1.** $u_B=\dfrac{B^2}{2\mu_0}=\dfrac1{2\cdot4\pi\times10^{-7}}=3.98\times10^5$ J/m³.

**Step 2.** $u_E=\dfrac12\varepsilon_0E^2=\dfrac12\cdot8.85\times10^{-12}\cdot9\times10^{12}=39.8$ J/m³.

**Step 3.** Ratio $10^4$.

**✅ Answer.** $4.0\times10^5$ and $40\ \mathrm{J/m^3}$; $10^4$

**🔍 Does it make sense?** $\dfrac{1}{2.51\times10^{-6}}=3.98\times10^5$. ✓

**🩺 Where students slip.** $\frac12\mu_0B^2$.

</details>

---

<a id="m9"></a>
### M9 · Joined inductors

![M9 Joined inductors](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Two coils of $3.0$ H and $6.0$ H are far from each other. Find $L$ in series and in parallel.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "far from each other" → no $M$

**2. Which idea, and why?** Series: voltages add. Parallel: currents add.

**3. My strategy.** Like resistors.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Same rules as resistors, if there is no coupling.

**Step 1.** Far apart: no flux of one goes through the other.

**Step 2.** Series: same current, voltages add: $3+6=9$ H.

**Step 3.** Parallel: $\dfrac{3\cdot6}{3+6}=2$ H.

**✅ Answer.** $9.0$ H; $2.0$ H

**🔍 Does it make sense?** $\dfrac13+\dfrac16=\dfrac12$. ✓

**🩺 Where students slip.** Using the rules of capacitors.

</details>

---

<a id="m10"></a>
### M10 · Find M

![M10 Find M](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Two coils in series have together $10$ mH. After turning round the ends of one coil they have $6.0$ mH. Find $M$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- ends turned round → sign of $M$ changes

**2. Which idea, and why?** Once the fields help, once they fight.

**3. My strategy.** Subtract the two values.

📖 **Not clear yet? Read:** [Lesson 10: Two coils](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $L_1+L_2\pm2M$.

**Step 1.** Helping: $L_1+L_2+2M=10$ mH.

**Step 2.** Against each other: $L_1+L_2-2M=6$ mH.

**Step 3.** Subtract: $4M=4$ mH, $M=1.0$ mH.

**✅ Answer.** $1.0$ mH

**🔍 Does it make sense?** $8+2=10$, $8-2=6$. ✓

**🩺 Where students slip.** Difference $=2M$.

</details>

---

<a id="m11"></a>
### M11 · Pull a loop out

![M11 Pull a loop out](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

A square loop (side $10$ cm, $0.010\ \Omega$) is pulled out of a field of $0.50$ T with $0.20$ m/s. Find force and power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- pulled out, $R$ given → $\dfrac{B^2l^2v}R$

**2. Which idea, and why?** Emf, current and force contain $B$ twice.

**3. My strategy.** Force, then times $v$.

📖 **Not clear yet? Read:** [Lesson 5: On rails](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** $F=\frac{B^2l^2v}R$.

**Step 1.** Only one side is still in the field: $\mathcal E=Blv=0.5\cdot0.1\cdot0.2=0.010$ V.

**Step 2.** $I=\dfrac{0.010}{0.010}=1.0$ A.

**Step 3.** $F=BIl=0.5\cdot1.0\cdot0.1=0.050$ N.

**Step 4.** $P=Fv=0.050\cdot0.20=0.010$ W.

**✅ Answer.** $0.050$ N; $0.010$ W

**🔍 Does it make sense?** $\mathcal E=0.01$ V: $\dfrac{10^{-4}}{0.01}=0.01$ W. ✓

**🩺 Where students slip.** Counting two sides: only one is still in the field.

</details>

---

<a id="m12"></a>
### M12 · Read the graph

![M12 Read the graph](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

The flux through a loop grows evenly from $0$ to $6.0$ mWb in $2.0$ ms, stays for $3.0$ ms, and falls evenly to $0$ in $1.0$ ms. Find the emf in the three parts.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- graph of the flux → slope

**2. Which idea, and why?** Flat part: no change.

**3. My strategy.** Three slopes with a minus sign.

📖 **Not clear yet? Read:** [Lesson 2: A change makes a voltage](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** Minus slope.

**Step 1.** $\mathcal E=-\dfrac{\Delta\Phi}{\Delta t}$; mWb per ms are volts.

**Step 2.** Rise: $-\dfrac{6.0}{2.0}=-3.0$ V.

**Step 3.** Flat: $0$.

**Step 4.** Fall: $-\dfrac{-6.0}{1.0}=+6.0$ V.

**✅ Answer.** $-3.0$ V; $0$; $+6.0$ V

**🔍 Does it make sense?** $3\cdot2=6\cdot1$: the same flux comes and goes. ✓

**🩺 Where students slip.** Taking the emf largest where the flux is largest.

</details>

---

<a id="m13"></a>
### M13 · First and last moment

![M13 First and last moment](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

A battery of $12$ V feeds $R_1=4.0\ \Omega$, after it $R_2=8.0\ \Omega$ and an ideal coil lie parallel. Find the current of the battery just after closing the switch and long after.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "just after", "long after" → coil open, coil a wire

**2. Which idea, and why?** The current of a coil cannot jump.

**3. My strategy.** Draw both circuits.

📖 **Not clear yet? Read:** [Lesson 11: The current needs time](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** New: open. Old: wire.

**Step 1.** First: $R_1+R_2=12\ \Omega$.

**Step 2.** Later: the coil bridges $R_2$: only $R_1$.

**✅ Answer.** $1.0$ A; $3.0$ A

**🔍 Does it make sense?** $\dfrac{12}{12}=1$; $\dfrac{12}4=3$. ✓

**🩺 Where students slip.** Using $R_1+R_2$ both times.

</details>

---

<a id="m14"></a>
### M14 · What the generator costs

![M14 What the generator costs](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A coil ($100$ turns, $0.010\ \mathrm{m^2}$) turns with $100$ rad/s in $0.50$ T and feeds $25\ \Omega$. Find the greatest emf, current and torque and the average power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- generator with a load → torque against the turning

**2. Which idea, and why?** The load current makes a force.

**3. My strategy.** Peak values, then average with $\dfrac12$.

📖 **Not clear yet? Read:** [Lesson 7: The generator](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Torque $NIAB\sin\theta$, average of $\sin^2$ is $\frac12$.

**Step 1.** $\mathcal E_0=50$ V, $I_0=2.0$ A.

**Step 2.** $\tau_0=100\cdot2\cdot0.01\cdot0.5$, $P=\frac12\mathcal E_0I_0$.

**✅ Answer.** $50$ V; $2.0$ A; $1.0$ N m; $50$ W

**🔍 Does it make sense?** $\dfrac12\tau_0\omega=\dfrac12\cdot1\cdot100=50$. ✓

**🩺 Where students slip.** $P=\mathcal E_0I_0$.

</details>

---

<a id="m15"></a>
### M15 · Switched off

![M15 Switched off](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

A solenoid ($30$ cm, $25\ \mathrm{cm^2}$, $500$ turns) carries $2.5$ A. The current is cut off in $1.0$ ms. Find the average emf.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "cut off" in a short time → $L\dfrac{\Delta I}{\Delta t}$

**2. Which idea, and why?** The coil's own flux disappears.

**3. My strategy.** $L$ of the solenoid, then the emf.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $N\Delta\Phi$, or $L\frac{\Delta I}{\Delta t}$.

**Step 1.** $L=\dfrac{4\pi\times10^{-7}\cdot500^2\cdot25\times10^{-4}}{0.3}=2.6$ mH.

**Step 2.** $L\cdot\dfrac{2.5}{10^{-3}}$.

**✅ Answer.** $6.5$ V

**🔍 Does it make sense?** $2.62\cdot2.5=6.5$. ✓

**🩺 Where students slip.** Using $N$ only once.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Falling rod

![A1 Falling rod](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A rod ($10$ g, $20$ cm) slides down on vertical rails in a horizontal field of $0.50$ T, circuit resistance $0.20\ \Omega$. Find its greatest speed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A rod falls, makes a current, and the current brakes it.

**2. What do the words tell me?**

- "greatest speed" → no acceleration

**3. What do I want, and what is my plan?**

- I want: $v$.
- **My strategy:** Weight = $\dfrac{B^2l^2v}R$.

**4. Which idea, and why?** The brake grows with the speed until it **equals** the weight.

📖 **Not clear yet? Read:** [Lesson 13: Free rods, and currents that cannot jump](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Weight = magnetic force.

**Step 1.** $mg=\dfrac{B^2l^2v}R$.

**Step 2.** $v=\dfrac{0.1\cdot0.2}{0.25\cdot0.04}$.

**✅ Answer.** $2.0$ m/s

**🔍 Does it make sense?** $\mathcal E=0.2$ V, $I=1$ A, $BIl=0.1$ N $=mg$. ✓

**🩺 Where students slip.** Looking for a time: it only comes closer and closer.

</details>

---

<a id="a2"></a>
### A2 · One push

![A2 One push](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A rod ($20$ g, $0.50$ m) on level rails gets the speed $3.0$ m/s. $B=1.0$ T, $R=0.50\ \Omega$. How far does it go, and how much heat appears?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A rod slides freely and is slowed down by its own current.

**2. What do the words tell me?**

- "how far" → way instead of time

**3. What do I want, and what is my plan?**

- I want: Distance and heat.
- **My strategy:** $m\dfrac{dv}{dt}=-\dfrac{B^2l^2}R\dfrac{dx}{dt}$: sum up; energy.

**4. Which idea, and why?** $v\thinspace dt=dx$ removes the time.

📖 **Not clear yet? Read:** [Lesson 13: Free rods, and currents that cannot jump](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** $m\thinspace dv=-\frac{B^2l^2}Rdx$.

**Step 1.** The speed falls evenly with the **way**: $x=\dfrac{mv_0R}{B^2l^2}$.

**Step 2.** Heat $=\frac12mv_0^2$.

**✅ Answer.** $0.12$ m; $0.090$ J

**🔍 Does it make sense?** $\dfrac{0.02\cdot3\cdot0.5}{0.25}=0.12$; $0.01\cdot9=0.09$. ✓

**🩺 Where students slip.** Constant braking force.

</details>

---

<a id="a3"></a>
### A3 · Rod with a capacitor

![A3 Rod with a capacitor](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A rod ($10$ g, $0.50$ m) falls on vertical rails without friction, $B=1.0$ T, joined through a capacitor of $0.020$ F, no resistance. Find the acceleration.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A rod falls and charges a capacitor on the way.

**2. What do the words tell me?**

- capacitor, no $R$ → current needs **acceleration**

**3. What do I want, and what is my plan?**

- I want: $a$.
- **My strategy:** $q$ from $v$, $I$ from $a$, Newton.

**4. Which idea, and why?** $B^2l^2C$ acts like extra mass.

📖 **Not clear yet? Read:** [Lesson 13: Free rods, and currents that cannot jump](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** $q=CBlv$, so $I=CBla$.

**Step 1.** $mg-BIl=ma$ with $BIl=B^2l^2Ca$.

**Step 2.** $a=\dfrac{0.1}{0.01+0.005}$.

**✅ Answer.** $6.7\ \mathrm{m/s^2}$

**🔍 Does it make sense?** $0.015\cdot6.67=0.1$. ✓

**🩺 Where students slip.** Expecting a greatest speed.

</details>

---

<a id="a4"></a>
### A4 · Field in rings

![A4 Field in rings](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* In a cylinder of radius $10$ cm the field along the axis grows with $0.020$ T/s. Find $E$ at $5.0$ cm and at $20$ cm from the axis.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A growing field makes electric rings around the axis.

**2. What do the words tell me?**

- $r$ inside and outside → which area has field?

**3. What do I want, and what is my plan?**

- I want: $E$ at two places.
- **My strategy:** $E\cdot2\pi r$ = change of flux, twice.

**4. Which idea, and why?** Outside only the **cylinder** area counts.

📖 **Not clear yet? Read:** [Lesson 12: Electric field without charges](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $E\cdot2\pi r=\frac{d\Phi}{dt}$.

**Step 1.** Inside: $\dfrac r2\dfrac{dB}{dt}$.

**Step 2.** Outside: $\dfrac{R^2}{2r}\dfrac{dB}{dt}$.

**✅ Answer.** $5.0\times10^{-4}$ V/m at both

**🔍 Does it make sense?** $0.025\cdot0.02=\dfrac{0.01}{0.4}\cdot0.02$. ✓

**🩺 Where students slip.** $E=0$ outside, because $B=0$ there.

</details>

---

<a id="a5"></a>
### A5 · Rod in a growing field

![A5 Rod in a growing field](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* In the same cylinder a rod of $10$ cm lies with both ends on the edge. Find the emf in it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A rod lies in a field that grows. No motion, but a voltage.

**2. What do the words tell me?**

- rod and centre → a triangle

**3. What do I want, and what is my plan?**

- I want: The emf in the rod.
- **My strategy:** Area of the triangle × $\dfrac{dB}{dt}$.

**4. Which idea, and why?** $E$ is at right angles to the radii: only the rod counts.

📖 **Not clear yet? Read:** [Lesson 12: Electric field without charges](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Triangle with the centre: the radii give nothing.

**Step 1.** Sides $10$, $10$, $10$ cm: area $\dfrac{\sqrt3}4\cdot0.01$.

**Step 2.** $4.33\times10^{-3}\cdot0.020$.

**✅ Answer.** $8.7\times10^{-5}$ V

**🔍 Does it make sense?** $0.433\cdot0.01\cdot0.02=8.7\times10^{-5}$. ✓

**🩺 Where students slip.** Using the area of the circle.

</details>

---

<a id="a6"></a>
### A6 · Ring that starts to turn

![A6 Ring that starts to turn](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A thin ring with charge $1.0$ mC and mass $10$ g can turn freely about its axis. A uniform field of $1.0$ T along the axis fills the ring and is switched off. Find the angular speed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A field disappears and a charged ring begins to turn.

**2. What do the words tell me?**

- "switched off", charge → induced $E$ pushes

**3. What do I want, and what is my plan?**

- I want: $\omega$.
- **My strategy:** Torque, sum over time, $=mr^2\omega$.

**4. Which idea, and why?** While $B$ falls there **is** an electric field.

📖 **Not clear yet? Read:** [Lesson 12: Electric field without charges](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $E$ in rings pushes the charge.

**Step 1.** $E=\dfrac r2\dfrac{dB}{dt}$, torque $qEr$.

**Step 2.** $mr^2\omega=\dfrac{qr^2B}2$: $\omega=\dfrac{qB}{2m}$.

**✅ Answer.** $0.050$ rad/s

**🔍 Does it make sense?** $\dfrac{10^{-3}}{0.02}=0.05$. ✓

**🩺 Where students slip.** No turning, because the field is gone at the end.

</details>

---

<a id="a7"></a>
### A7 · Two rods

![A7 Two rods](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(More than one correct)* Two equal rods lie on long level rails without friction in a vertical field. One gets the speed $v_0$. (A) At the end both have $\frac{v_0}2$. (B) The momentum stays. (C) The heat is $\frac14mv_0^2$. (D) At the end a constant current flows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** One rod runs, the other is pulled along.

**2. What do the words tell me?**

- free rods, no outer force → momentum

**3. What do I want, and what is my plan?**

- I want: The true statements.
- **My strategy:** Common speed, energy before and after.

**4. Which idea, and why?** The forces are **opposite and equal**, like in a soft collision.

📖 **Not clear yet? Read:** [Lesson 13: Free rods, and currents that cannot jump](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** The forces on the rods are opposite and equal.

**Step 1.** Total force $0$: (B), so (A).

**Step 2.** $\frac12mv_0^2-2\cdot\frac12m\frac{v_0^2}4=\frac14mv_0^2$: (C). Equal speeds: flux constant, no current.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $\dfrac12-\dfrac14=\dfrac14$. ✓

**🩺 Where students slip.** Thinking that both come to rest.

</details>

---

<a id="a8"></a>
### A8 · Fastest storing

![A8 Fastest storing](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A coil with $R=6.0\ \Omega$ is joined to $12$ V. Find the greatest power with which energy goes into the magnetic field.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A coil fills with energy: first slowly, then faster, then not at all.

**2. What do the words tell me?**

- "greatest power into the field" → $P(I)$

**3. What do I want, and what is my plan?**

- I want: The maximum.
- **My strategy:** $VI-I^2R$, top of the parabola.

**4. Which idea, and why?** At the start $I=0$, at the end all goes into $R$.

📖 **Not clear yet? Read:** [Lesson 11: The current needs time](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** $P=VI-I^2R$.

**Step 1.** The battery gives $VI$, the resistance takes $I^2R$; the rest goes into the field: $P=VI-I^2R$.

**Step 2.** Largest at $I=\dfrac V{2R}=1.0$ A.

**Step 3.** $P=12\cdot1-6\cdot1=6.0$ W.

**✅ Answer.** $6.0$ W

**🔍 Does it make sense?** $12\cdot1-1\cdot6=6$. ✓

**🩺 Where students slip.** At $t=0$ or $t=\infty$: there it is $0$.

</details>

---

<a id="a9"></a>
### A9 · Core pulled out

![A9 Core pulled out](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A superconducting closed coil carries $5.0$ A at $L=0.40$ H. Its core is pulled out and $L$ falls to $0.20$ H. Find the new current and the work done.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** No resistance, no battery. Only the shape of the coil changes.

**2. What do the words tell me?**

- "superconducting closed" → flux cannot change

**3. What do I want, and what is my plan?**

- I want: Current and work.
- **My strategy:** $LI$ constant, then the energies.

**4. Which idea, and why?** Without $R$ any change of flux would need a voltage.

📖 **Not clear yet? Read:** [Lesson 13: Free rods, and currents that cannot jump](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Flux $LI$ stays.

**Step 1.** $I'=10$ A.

**Step 2.** $\frac12\cdot0.2\cdot100-\frac12\cdot0.4\cdot25=10-5$.

**✅ Answer.** $10$ A; $5.0$ J

**🔍 Does it make sense?** $0.4\cdot5=0.2\cdot10$. ✓

**🩺 Where students slip.** Keeping the energy constant.

</details>

---

<a id="a10"></a>
### A10 · Turning rod on a ring

![A10 Turning rod on a ring](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A rod of $40$ cm turns about one end with $50$ rad/s; its other end slides on a ring. $B=0.50$ T, resistance between axis and ring $0.50\ \Omega$. Find current, power and the torque needed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A turning rod is a battery. Somebody must keep it turning.

**2. What do the words tell me?**

- "torque needed" → power by $\omega$

**3. What do I want, and what is my plan?**

- I want: $I$, $P$, $\tau$.
- **My strategy:** Emf, Ohm, energy balance.

**4. Which idea, and why?** Energy avoids the sum over the rod.

📖 **Not clear yet? Read:** [Lesson 6: Turning rods and discs](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** $\mathcal E=\frac12B\omega l^2$, $P=\tau\omega$.

**Step 1.** $\mathcal E=2.0$ V, $I=4.0$ A, $P=8.0$ W.

**Step 2.** $\tau=\dfrac8{50}$. Check: $\int BIr\thinspace dr=\frac12BIl^2=0.16$.

**✅ Answer.** $4.0$ A; $8.0$ W; $0.16$ N m

**🔍 Does it make sense?** $\dfrac12\cdot0.5\cdot4\cdot0.16=0.16$. ✓

**🩺 Where students slip.** Force $BIl$ at the end of the rod: it acts in the middle.

</details>

---

<a id="a11"></a>
### A11 · Small loop in a large one

![A11 Small loop in a large one](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A small loop ($r=1.0$ cm) lies in the centre of a large one ($R=20$ cm), same plane. Which flux goes through the **large** loop when the small one carries $1.0$ A?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

The field of a small loop at all those places is hard. Which other flux has the same $M$?

📖 **Not clear yet? Read:** [Lesson 10: Two coils](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Current in the large loop, $M$, then back.

> **Key idea.** $M_{12}=M_{21}$: calculate the easy way.

**Step 1.** Large carries $I$: $B=\dfrac{\mu_0I}{2R}$ is nearly uniform over the small one.

**Step 2.** $M=\dfrac{\mu_0\pi r^2}{2R}$.

**✅ Answer.** $9.9\times10^{-10}$ Wb

**🔍 Does it make sense?** $\dfrac{4\pi\times10^{-7}\cdot3.14\times10^{-4}}{0.4}=9.9\times10^{-10}$. ✓

**🩺 Where students slip.** Trying to integrate the field of the small loop.

</details>

---

<a id="a12"></a>
### A12 · Half a disc of wire

![A12 Half a disc of wire](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A loop in the shape of a half circle ($r=0.30$ m) turns with $20$ rad/s about the centre of its diameter, which lies on the straight edge of a field of $0.20$ T (axis along $\vec B$). Find size and time behaviour of the emf.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

How much area comes into the field in each second? Does this change?

📖 **Not clear yet? Read:** [Lesson 6: Turning rods and discs](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** $\dfrac12r^2\omega$ per second, times $B$.

> **Key idea.** Area in the field grows evenly.

**Step 1.** $\dfrac{dA}{dt}=\frac12r^2\omega$: $\mathcal E=\frac12\cdot0.2\cdot0.09\cdot20$.

**Step 2.** Half a turn in, half a turn out.

**✅ Answer.** $0.18$ V, constant, changes its sign every half turn

**🔍 Does it make sense?** $0.1\cdot0.09\cdot20=0.18$. ✓

**🩺 Where students slip.** A sine curve.

</details>

---

<a id="a13"></a>
### A13 · Shared heat

![A13 Shared heat](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A coil with $0.50$ H carries $4.0$ A. It is cut off from the battery and runs down through $10\ \Omega$ and $30\ \Omega$ **in parallel**. Find the heat in each.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

What is the same for both resistors at every moment?

📖 **Not clear yet? Read:** [Lesson 11: The current needs time](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Total energy, then share with $\dfrac1R$.

> **Key idea.** Same voltage at every moment: heat $\propto\frac1R$.

**Step 1.** Total $\frac12\cdot0.5\cdot16=4.0$ J.

**Step 2.** $3:1$.

**✅ Answer.** $3.0$ J in $10\ \Omega$; $1.0$ J in $30\ \Omega$

**🔍 Does it make sense?** $3+1=4$; $3\cdot10=1\cdot30$. ✓

**🩺 Where students slip.** Sharing as in series.

</details>

---

<a id="a14"></a>
### A14 · Two reasons at once

![A14 Two reasons at once](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A square loop (side $12$ cm, $4.5\ \mathrm{m\Omega}$) moves with $8.0$ cm/s in $+x$. The field, across the loop, falls by $0.10$ T for each metre in $+x$ and falls by $1.0\times10^{-3}$ T in each second. Find the current.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Why does the field in the loop change? Look for more than one reason.

📖 **Not clear yet? Read:** [Lesson 12: Electric field without charges](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Add both changes per second, times the area, by $R$.

> **Key idea.** $\frac{dB}{dt}=\frac{\partial B}{\partial t}+v\frac{\partial B}{\partial x}$.

**Step 1.** $10^{-3}+0.08\cdot0.1=9.0\times10^{-3}$ T/s.

**Step 2.** $\mathcal E=0.0144\cdot9\times10^{-3}=1.3\times10^{-4}$ V.

**✅ Answer.** $2.9\times10^{-2}$ A, its field helps the falling one

**🔍 Does it make sense?** $\dfrac{1.3\times10^{-4}}{4.5\times10^{-3}}=0.029$. ✓

**🩺 Where students slip.** Taking only one of the two reasons.

</details>

---

<a id="a15"></a>
### A15 · Falling magnets

![A15 Falling magnets](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(More than one correct)* A magnet falls through (A) a long copper tube: it reaches a constant speed. (B) a copper tube with a slit along its whole length: the braking is weaker. (C) a copper ring with a cut: there is an emf in the ring. (D) the ring with a cut: the magnet is braked as strongly as by a whole ring.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Separate two questions: Is there a changing flux? Is there a closed way?

📖 **Not clear yet? Read:** [Lesson 8: Currents in a block of metal](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Check both questions for each statement.

> **Key idea.** Which closed ways are left?

**Step 1.** (B): large rings are cut, small eddies stay. (C): emf without current. (D): no current around the ring, no such force.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** An open battery has a voltage too, without current. ✓

**🩺 Where students slip.** No current, so no emf.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
