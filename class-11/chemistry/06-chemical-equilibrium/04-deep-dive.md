# Chemical Equilibrium — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Pressures in bar, $R=0.0831$ L bar/(mol K) for gases, $R=8.314$ J/(mol K) for energies.

> 🎮 **Play the chapter:** [The factory of two directions](https://namansinghpatel.github.io/JEE-Forge/play/chemical-equilibrium.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [There and back](#1-why-constant)
2. [The faces of K](#writing-k)
3. [Q against K](#2-q-against-k)
4. [The table with x](#3-choose)
5. [How much is broken?](#5-x-or-alpha)
6. [Only the volume counts](#6-one-method)
7. [When words mislead](#7-mislead)
8. [The thermometer of K](#8-temperature)
9. [Balance in stars](#9-astronomy)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-constant"></a>
## 🤿 1. There and back

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** reactions run.<br>
**The next question:** why do many of them stop half-way, with both sides still there?

🎬 The forward speed falls, the backward speed rises. Where they meet, nothing seems to happen any more.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Both directions become equally fast">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Dynamic equilibrium">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Products can react, too: **backward**.

**Step 2.** Forward speed $=k_f[\mathrm A][\mathrm B]$: falls, as A and B get fewer.

**Step 3.** Backward speed $=k_b[\mathrm C][\mathrm D]$: rises from zero.

**Step 4.** When both are equal, the amounts stay. But the molecules go on all the time: **dynamic equilibrium**.

**Step 5.** Then $\dfrac{[\mathrm C][\mathrm D]}{[\mathrm A][\mathrm B]}=\dfrac{k_f}{k_b}=K$: always the same number at the same temperature.

**⭐ Result.** $$K=\frac{[\mathrm C]^c[\mathrm D]^d}{[\mathrm A]^a[\mathrm B]^b}=\frac{k_f}{k_b}$$

**📎 Also useful.**

- **From energy:** the Gibbs energy of the mixture has a lowest point. There $\Delta G=0$, which gives $\Delta G^\circ=-RT\ln K$. This works for every reaction, also with many steps.
- It does not matter from which side you start.
- A **catalyst** makes both directions faster by the same factor. $K$ stays, you only arrive earlier.
- Needs a closed vessel.

</details>

> 🟡 **Key idea:** Equal speeds, not equal amounts.

> 🟢 **Tip:** Large $K$: mostly products. Small $K$: mostly reactants.

> 🔴 **Careful:** Large $K$ does not mean **fast**.



### ✋ Your turn

Forward $k_f=0.08$, backward $k_b=0.02$ (same units). $K$?

<details><summary>💡 Hint</summary>

Divide.

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$.

</details>

### 🎓 Exam level

$\mathrm{H_2+I_2\rightleftharpoons2HI}$ has $K=64$. Vessel one ($1$ L) starts with $1$ mol $\mathrm{H_2}$ and $1$ mol $\mathrm{I_2}$, vessel two with $2$ mol HI. Compare the ends.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Root of both sides.

</details>

<details><summary>✅ <b>Solution</b></summary>

**One:** $\dfrac{2x}{1-x}=8$: $x=0.8$. So $0.2,\ 0.2,\ 1.6$ mol.

**Two:** $\dfrac{2-2y}y=8$: $y=0.2$. So $0.2,\ 0.2,\ 1.6$ mol.

**The same.** The mixture forgets where it came from.

**🔍 Test.** $\dfrac{1.6^2}{0.2^2}=64$. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B8](./02-solved-numericals.md#b8) · [B15](./02-solved-numericals.md#b15) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P16](./03-practice.md#p16) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** $K$ has many faces. Turn the equation round, and the number changes.

---

<a id="writing-k"></a>
## 🤿 2. The faces of K

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $K$ is products over reactants.<br>
**The next question:** what happens to $K$ when I write the equation in another way?

<img src="./assets/deep/depth2.webp" width="600" alt="2. Writing and changing K">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Equation turned round: $\dfrac1K$. Times $n$: $K^n$. Half: $\sqrt K$.

**Step 2.** Two equations added: $K_1\cdot K_2$.

**Step 3.** **Solids and pure liquids** are left out. Their concentration never changes.

**Step 4.** Gases: with pressures you get $K_p$. Since $P=cRT$: $K_p=K_c(RT)^{\Delta n_g}$.

**Step 5.** So first write the equation, then say its $K$.

**⭐ Result.** $$K_p=K_c(RT)^{\Delta n_g}$$

**📎 Also useful.**

- Example: $\mathrm{CaCO_3(s)\rightleftharpoons CaO(s)+CO_2(g)}$: $K_p=P(\mathrm{CO_2})$. One pressure for each temperature, however much stone there is.
- $R=0.0831$ for bar, $0.0821$ for atm.
- Water as a **solvent** is left out, water as a **gas** is not.

</details>

> 🟡 **Key idea:** $K$ belongs to an equation, not to a reaction vessel.

> 🟢 **Tip:** $\Delta n_g=0$: $K_p=K_c$.

> 🔴 **Careful:** Reverse reaction: $\frac1K$, not $-K$.



### ✋ Your turn

$\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$ has $K=0.25$. What is $K$ for $\mathrm{NH_3\rightleftharpoons\frac12N_2+\frac32H_2}$?

<details><summary>💡 Hint</summary>

Turned and halved.

</details>

<details><summary>✅ Answer</summary>

$\dfrac1{\sqrt{0.25}}=\mathbf2$.

</details>

### 🎓 Exam level

(a) $\mathrm{N_2O_4\rightleftharpoons2NO_2}$: $K_p=0.15$ bar at $298$ K. Find $K_c$. (b) $\mathrm{C+H_2O\rightleftharpoons CO+H_2}$: $3.0$ bar. $\mathrm{CO+H_2O\rightleftharpoons CO_2+H_2}$: $1.4$. Find $K_p$ of $\mathrm{C+2H_2O\rightleftharpoons CO_2+2H_2}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$RT=24.8$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\Delta n=1$: $\dfrac{0.15}{24.8}=\mathbf{6.1\cdot10^{-3}}$ **mol/L**.

**(b)** Sum of both: $3.0\cdot1.4=\mathbf{4.2}$ **bar**.

**🔍 Test.** (b): CO falls out when adding. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B12](./02-solved-numericals.md#b12) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [M12](./02-solved-numericals.md#m12) · [A9](./02-solved-numericals.md#a9) · [A14](./02-solved-numericals.md#a14) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P22](./03-practice.md#p22) · [P24](./03-practice.md#p24) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Somebody disturbs the mixture. Which way will it go?

---

<a id="2-q-against-k"></a>
## 🤿 3. Q against K

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** at equilibrium products over reactants $=K$.<br>
**The next question:** and if it is not at equilibrium yet?

🎬 The ball is the mixture. From both sides it rolls to the same deepest point.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The valley of the mixture">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Direction of the reaction">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Put the present amounts into the same formula. That is $Q$.

**Step 2.** $Q\lt K$: too few products. It goes **forward**.

**Step 3.** $Q\gt K$: too many. **Backward**.

**Step 4.** $Q=K$: rest.

**Step 5.** Reason: $\Delta G=RT\ln\dfrac QK$. Negative means forward.

**⭐ Result.** $$\Delta G=RT\ln\frac QK$$

**📎 Also useful.**

**Le Chatelier's principle is only a memory aid. The real tool is $Q$:**

| Disturbance | What changes | Then |
|---|---|---|
| add reactant | $Q$ becomes smaller | forward |
| add product | $Q$ becomes larger | backward |
| change the volume | $Q$ changes if $\Delta n_g\neq0$ | to restore $Q=K$ |
| change the temperature | $K$ itself changes | to the new $K$ |
| add solid or catalyst | neither | nothing |

The lowest point lies **between** pure reactants and pure products, because mixing increases the entropy. That is why gas reactions never go to exactly $100\thinspace\%$.

</details>

> 🟡 **Key idea:** Only temperature moves $K$. Everything else moves $Q$.

> 🟢 **Tip:** Write Q and K side by side: the arrow points from $Q$ to $K$.

> 🔴 **Careful:** Use concentrations, not moles: divide by the volume.



### ✋ Your turn

$\mathrm{H_2+I_2\rightleftharpoons2HI}$, $K=50$. Now $[\mathrm{H_2}]=[\mathrm{I_2}]=0.1$, $[\mathrm{HI}]=1.0$. Direction?

<details><summary>💡 Hint</summary>

$Q=\frac1{0.01}$.

</details>

<details><summary>✅ Answer</summary>

$100\gt 50$: **backward**.

</details>

### 🎓 Exam level

How large is $\Delta G$ in the last question at $700$ K?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$RT\ln\frac QK$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$8.314\cdot700\cdot\ln2=\mathbf{+4.0}$ **kJ/mol**.

Positive: forward does not run by itself, backward does.

**🔍 Test.** With $Q=K$ the logarithm is zero. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [A2](./02-solved-numericals.md#a2) · [A7](./02-solved-numericals.md#a7) · [P7](./03-practice.md#p7) · [P10](./03-practice.md#p10) · [P14](./03-practice.md#p14) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35)

⬇️ **Why go deeper?** Direction is clear. Now: how far does it go?

---

<a id="3-choose"></a>
## 🤿 4. The table with x

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** direction from $Q$.<br>
**The next question:** how do you find the amounts at the end?

<img src="./assets/deep/depth4.webp" width="600" alt="4. Solving with ICE tables">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Table: start, change, end. The change row follows the coefficients.

**Step 2.** Put the end row into $K$.

**Step 3.** Square over square: take the **root**.

**Step 4.** Very small $K$: leave out $x$ against the start. Then check.

**Step 5.** Otherwise: quadratic equation.

**⭐ Result.** start $\to$ change ($\pm x$ with coefficients) $\to$ end $\to K$

**📎 Also useful.**

**Choosing the way:**

| Shape | Way |
|---|---|
| $\frac{x^2}{(a-x)^2}$ | take the root |
| very small $K$ | leave out $x$, then check |
| $\frac{x^2}{a-x}$ | quadratic |
| very large $K$ | first let the reaction go to the end, then come back by a small $x$ |

The last row is the least known trick. With $K=10^{10}$ and starting from reactants, $x$ is **not** small. But going back from the products it is.

**When may $x$ be left out?** If $x$ is less than about $5\thinspace\%$ of $a$. Quick test for $\frac{x^2}{a-x}=K$: $\frac aK\gt 400$.

| $a$ | $K$ | $\frac aK$ | Leave out? |
|---|---|---|---|
| $0.1$ | $10^{-5}$ | $10^4$ | yes |
| $0.1$ | $4.6\cdot10^{-3}$ | $22$ | no |
| $3$ | $1.8$ | $1.7$ | no |

</details>

> 🟡 **Key idea:** First $Q$: it gives the sign of $x$.

> 🟢 **Tip:** At the end put the numbers back into $K$. Ten seconds.

> 🔴 **Careful:** Never leave out $x$ where it stands **alone**. In $\frac{x(0.5+x)}{\dots}$ only the $x$ inside the bracket may go.



### ✋ Your turn

$K=49$ for $\mathrm{H_2+I_2\rightleftharpoons2HI}$, $1$ mol each in $1$ L. How much HI?

<details><summary>💡 Hint</summary>

Root: $7$.

</details>

<details><summary>✅ Answer</summary>

$x=\frac79$: $\mathbf{1.56}$ **mol**.

</details>

### 🎓 Exam level

$\mathrm{A+B\rightleftharpoons C}$ with $K=10^{10}$. Start: A and B $0.1$ M each. How much A is left?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Go to the end first.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** All reacts: C $=0.1$.

**Step 2.** Back by $y$: $\dfrac{0.1}{y^2}=10^{10}$.

**Step 3.** $y=\mathbf{3.2\cdot10^{-6}}$ **M**.

**🔍 Test.** Tiny against $0.1$, so leaving it out was allowed. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [M4](./02-solved-numericals.md#m4) · [M11](./02-solved-numericals.md#m11) · [A12](./02-solved-numericals.md#a12) · [P2](./03-practice.md#p2) · [P6](./03-practice.md#p6) · [P11](./03-practice.md#p11) · [P17](./03-practice.md#p17) · [P19](./03-practice.md#p19) · [P23](./03-practice.md#p23) · [P29](./03-practice.md#p29) · [P42](./03-practice.md#p42) · [JM4](./06-iit-jee.md#jm4) · [JM5](./06-iit-jee.md#jm5) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Often the question asks for a percentage, and the vessel is weighed, not opened.

---

<a id="5-x-or-alpha"></a>
## 🤿 5. How much is broken?

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** the table.<br>
**The next question:** what has the density of a gas to do with equilibrium?

🎬 Four of eight molecules break. The mass stays, but there are more pieces.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Some break, and the gas gets lighter">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Degree of dissociation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\alpha=\dfrac{\text{broken}}{\text{start}}$, a fraction. $x$ is an amount: $x=a\alpha$.

**Step 2.** $\mathrm{PCl_5\rightleftharpoons PCl_3+Cl_2}$: end $1-\alpha,\ \alpha,\ \alpha$. Together $1+\alpha$.

**Step 3.** Partial pressure $=$ share $\times P$: $K_p=\dfrac{\alpha^2}{1-\alpha^2}P$.

**Step 4.** Same mass, more pieces: the average molar mass falls, $M=\dfrac{M_0}{1+\alpha}$.

**Step 5.** So you weigh the gas and know $\alpha$.

**⭐ Result.** $$K_p=\frac{\alpha^2P}{1-\alpha^2}\qquad\alpha=\frac{M_0}M-1$$

**📎 Also useful.**

- For **2HI** $\rightleftharpoons\mathrm{H_2+I_2}$ with start $a$: if $x$ mol $\mathrm{H_2}$ form, then $2x$ HI are broken, so $\alpha=\frac{2x}a$.
- One piece into $n$: $M=\frac{M_0}{1+(n-1)\alpha}$.
- $\mathrm{N_2O_4\rightleftharpoons2NO_2}$: $K_p=\frac{4\alpha^2}{1-\alpha^2}P$.
- Small $\alpha$: $\alpha\approx\sqrt{K_p/P}$. Less pressure, more breaking.

</details>

> 🟡 **Key idea:** Total moles: $1+\alpha$, not $1$.

> 🟢 **Tip:** Solve for $\alpha$: $\alpha^2=\frac{K_p}{K_p+P}$.

> 🔴 **Careful:** Read the last line of the question twice. "What percentage is dissociated" asks for $\alpha$, not for $x$.



### ✋ Your turn

$2$ mol $\mathrm{PCl_5}$ give $0.5$ mol $\mathrm{Cl_2}$. $\alpha$?

<details><summary>💡 Hint</summary>

Broken over start.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{25\thinspace\%}$.

</details>

### 🎓 Exam level

$\mathrm{PCl_5}$ ($208.5$ g/mol) at $1$ bar has the average molar mass $139$. Find $\alpha$, $K_p$, and $\alpha$ at $3$ bar.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Weigh, then calculate.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\alpha=\dfrac{208.5}{139}-1=\mathbf{0.50}$.

**Step 2.** $K_p=\dfrac{0.25}{0.75}=\mathbf{0.33}$ **bar**.

**Step 3.** $\alpha^2=\dfrac{0.333}{3.333}=0.1$: $\alpha=\mathbf{0.32}$.

**🔍 Test.** More pressure, less breaking. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M7](./02-solved-numericals.md#m7) · [A11](./02-solved-numericals.md#a11) · [A15](./02-solved-numericals.md#a15) · [P1](./03-practice.md#p1) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P36](./03-practice.md#p36) · [P45](./03-practice.md#p45) · [JM6](./06-iit-jee.md#jm6) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** Pressure changed $\alpha$. What about argon, pistons, and larger vessels?

---

<a id="6-one-method"></a>
## 🤿 6. Only the volume counts

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $Q$ and $K$.<br>
**The next question:** how do I answer all pressure questions with one idea?

🎬 The piston comes down: molecules join. It goes up: they part.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Squeeze: fewer pieces">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Pressure, volume and inert gas">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write concentrations as $\dfrac nV$: $K_c=\dfrac{n_C^c\dots}{n_A^a\dots}\cdot\dfrac1{V^{\Delta n}}$.

**Step 2.** So only the **volume** counts.

**Step 3.** Larger volume: the fraction of moles must grow on the side with **more** gas moles.

**Step 4.** Smaller volume: to the side with **fewer** gas moles.

**Step 5.** Argon into a rigid vessel: volume same, nothing happens. Argon at constant pressure: volume larger.

**⭐ Result.** larger volume $\to$ more gas moles $\qquad$ smaller $\to$ fewer

**📎 Also useful.**

$$K_p=\frac{n_C^c\ n_D^d}{n_A^a\ n_B^b}\left(\frac P{n_{total}}\right)^{\Delta n_g}\qquad\frac P{n_{total}}=\frac{RT}V$$

- $\Delta n_g=0$: pressure and volume do nothing at all.
- **Ice** takes more room than water: pressure melts ice.
- Diamonds are denser than graphite: made under high pressure.

</details>

> 🟡 **Key idea:** Translate every pressure question into volume.

> 🟢 **Tip:** "Argon at constant pressure" means: larger volume.

> 🔴 **Careful:** Argon raises the **total** pressure in a rigid vessel, but not the partial pressures. So no shift.



### ✋ Your turn

$\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$: the volume is halved. Direction?

<details><summary>💡 Hint</summary>

$4$ against $2$.

</details>

<details><summary>✅ Answer</summary>

**Forward**, to ammonia.

</details>

### 🎓 Exam level

$\mathrm{PCl_5}$ is broken to $50\thinspace\%$. Argon is let in at constant pressure until the volume has doubled. New $\alpha$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$K_c=\frac{\alpha^2}{1-\alpha}\cdot\frac nV$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Before:** $\dfrac{0.25}{0.5}=0.5$, divided by $V$.

**After:** $\dfrac{\alpha^2}{1-\alpha}=1$, because the volume is $2V$.

$\alpha^2+\alpha-1=0$: $\alpha=\mathbf{0.62}$.

**🔍 Test.** More room, more breaking. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M8](./02-solved-numericals.md#m8) · [A1](./02-solved-numericals.md#a1) · [P8](./03-practice.md#p8) · [P15](./03-practice.md#p15) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** Now you can also see where the famous principle goes wrong.

---

<a id="7-mislead"></a>
## 🤿 7. When words mislead

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $Q$, $K$ and the volume.<br>
**The next question:** is "the system avoids the change" always right?

🎬 The piston is pushed in. The brown colour jumps up and then fades a little, but not back to the start.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: First darker, then a little lighter">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Limits of Le Chatelier and solids">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Brown gas squeezed:** at once darker, since it is denser. Then a shift to colourless $\mathrm{N_2O_4}$: a little lighter. In the end still **darker** than before.

**Step 2.** **Reactant added at constant pressure:** usually forward. But in the ammonia mixture, if more than half of the gas is $\mathrm{N_2}$, more $\mathrm{N_2}$ sends it **backward**.

**Step 3.** **Temperature is not a substance.** Heat shifts only because $K$ changes.

**Step 4.** **Solids:** adding more does nothing. But if none is left, there is no equilibrium.

**Step 5.** If words and numbers disagree, trust $Q$ and $K$.

**⭐ Result.** the change is made smaller, never undone

**📎 Also useful.**

**Solid that gives gases:** $\mathrm{NH_4HS(s)\rightleftharpoons NH_3+H_2S}$: both have $\frac P2$, so $K_p=\frac{P^2}4$.

- $\mathrm{NH_2COONH_4(s)\rightleftharpoons2NH_3+CO_2}$: $K_p=\left(\frac{2P}3\right)^2\frac P3=\frac{4P^3}{27}$.
- **Two solids with one common gas:** $\mathrm{A\to X+Y}$ and $\mathrm{B\to X+Z}$: $p_X=p_Y+p_Z$, so $p_X=\sqrt{K_1+K_2}$ and $P=2\sqrt{K_1+K_2}$.
- **Blue vitriol** loses water when the air is drier than its own vapour pressure.

</details>

> 🟡 **Key idea:** A rule of thumb helps to guess. $Q$ decides.

> 🟢 **Tip:** Solid and gases: the pressure does not depend on the amount of solid or the volume, as long as some solid is left.

> 🔴 **Careful:** Is there **enough** solid to reach that pressure? Calculate it.



### ✋ Your turn

$\mathrm{NH_4HS}$ in an empty vessel gives $0.66$ bar. $K_p$?

<details><summary>💡 Hint</summary>

Each $0.33$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.11}$ **bar²**.

</details>

### 🎓 Exam level

The same solid is put into a vessel that already holds $0.50$ bar of ammonia. Find both pressures at the end.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Table with $p$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $(0.50+p)\cdot p=0.11$.

**Step 2.** $p=\dfrac{-0.5+\sqrt{0.25+0.44}}2=0.165$.

**Step 3.** $\mathrm{H_2S}$ $\mathbf{0.165}$ **bar**, $\mathrm{NH_3}$ $\mathbf{0.665}$ **bar**.

**🔍 Test.** Less $\mathrm{H_2S}$ than in the empty vessel ($0.33$): ammonia holds the solid back. Right.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M15](./02-solved-numericals.md#m15) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A8](./02-solved-numericals.md#a8) · [A10](./02-solved-numericals.md#a10) · [P18](./03-practice.md#p18) · [P26](./03-practice.md#p26) · [P30](./03-practice.md#p30) · [P31](./03-practice.md#p31) · [P37](./03-practice.md#p37) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44)

⬇️ **Why go deeper?** Only one thing really moves $K$: temperature. How much?

---

<a id="8-temperature"></a>
## 🤿 8. The thermometer of K

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $\Delta G^\circ=\Delta H^\circ-T\Delta S^\circ=-RT\ln K$.<br>
**The next question:** how does $K$ change when it gets hotter?

<img src="./assets/deep/depth8.webp" width="600" alt="8. Temperature dependence of K">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Divide by $-RT$: $\ln K=-\dfrac{\Delta H^\circ}R\cdot\dfrac1T+\dfrac{\Delta S^\circ}R$.

**Step 2.** A straight line over $\dfrac1T$, steepness $-\dfrac{\Delta H^\circ}R$.

**Step 3.** Two temperatures: $\ln\dfrac{K_2}{K_1}=\dfrac{\Delta H^\circ}R\left(\dfrac1{T_1}-\dfrac1{T_2}\right)$.

**Step 4.** Takes heat: $K$ **grows** when hotter. Gives heat: $K$ **falls**.

**Step 5.** Industry: ammonia gives heat. Cold is good for the yield, hot for the speed. So they take $700$ K, high pressure and a catalyst.

**⭐ Result.** $$\ln\frac{K_2}{K_1}=\frac{\Delta H^\circ}R\left(\frac1{T_1}-\frac1{T_2}\right)$$

**📎 Also useful.**

- **A feeling for the size:** near room temperature, $\Delta H^\circ=53$ kJ/mol doubles $K$ for every $10$ K. With half the enthalpy it takes about $20$ K.
- Connection with speeds: $E_a$(forward) $-E_a$(backward) $=\Delta H$.

</details>

> 🟡 **Key idea:** Heat helps the direction that swallows heat.

> 🟢 **Tip:** Same sign: $\Delta H$ positive, $T$ up, $K$ up.

> 🔴 **Careful:** On the axis $\frac1T$, **hot is on the left**.



### ✋ Your turn

$K$ doubles from $300$ K to $310$ K. $\Delta H^\circ$?

<details><summary>💡 Hint</summary>

$8.314\cdot0.693$ over $1.075\cdot10^{-4}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{+54}$ **kJ/mol**.

</details>

### 🎓 Exam level

$\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$: $K_p=7\cdot10^5$ at $298$ K, $\Delta H^\circ=-92.4$ kJ. Estimate $K_p$ at $500$ K.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\frac1{298}-\frac1{500}=1.356\cdot10^{-3}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\ln\dfrac{K_2}{K_1}=-\dfrac{92\thinspace400}{8.314}\cdot1.356\cdot10^{-3}=-15.1$.

**Step 2.** Factor $2.9\cdot10^{-7}$: $K_p\approx\mathbf{0.2}$.

**🔍 Test.** In the last chapter $K=1$ was at $465$ K. Above that it must be below $1$. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A13](./02-solved-numericals.md#a13) · [P9](./03-practice.md#p9) · [P25](./03-practice.md#p25) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [P41](./03-practice.md#p41) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** The same balance also rules the light of the stars.

---

<a id="9-astronomy"></a>
## 🤿 9. Balance in stars

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** heat and room favour breaking.<br>
**The next question:** why do stars of different colours show different lines?

🎬 In the thin gas of the giant many atoms have lost their electron. In dense gas they find each other again.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Thin gas holds more ions">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Ionisation in stars">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In hot gas atoms lose and catch electrons: atom $\rightleftharpoons$ ion $+$ electron.

**Step 2.** That is an equilibrium with its own $K$, which grows with temperature. **Meghnad Saha**, $1920$.

**Step 3.** So each temperature has its own lines: the spectrum became a thermometer.

**Step 4.** **Low pressure breaks things**, as with $\mathrm{PCl_5}$: a giant star, with its thin outer gas, has more ions than a small star of the same temperature.

**⭐ Result.** atom $\rightleftharpoons$ ion $+$ electron: hot and thin $\to$ more ions

**📎 Also useful.**

- **The air of Venus:** the surface is at $740$ K under $92$ bar, and the air is almost pure $\mathrm{CO_2}$. One idea is that this pressure is set by an equilibrium between the air and carbonate rocks, as in a lime kiln.
- On Earth the oceans and rocks hold most of the $\mathrm{CO_2}$ as limestone.
- Saha worked in Calcutta and Allahabad. His equation is used for every star today.

</details>

> 🟡 **Key idea:** $\mathrm{PCl_5}$ in a flask and hydrogen in a star: the same formula for $\alpha$.

> 🔵 **Note:** Cecilia Payne used Saha's equation in $1925$ and found that stars are made mostly of hydrogen and helium.



### ✋ Your turn

Two stars have the same temperature. One is a giant with thin gas. Which has more ions?

<details><summary>💡 Hint</summary>

Room.

</details>

<details><summary>✅ Answer</summary>

The **giant**.

</details>

### 🎓 Exam level

In a hot gas $\mathrm{H\rightleftharpoons H^++e^-}$ has $K_p=10^{-3}$ bar. What part of the atoms is ionised at $1$ bar and at $10^{-3}$ bar?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\alpha^2=\frac K{K+P}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**$1$ bar:** $\alpha\approx\sqrt{10^{-3}}=\mathbf{3\thinspace\%}$.

**$10^{-3}$ bar:** $\alpha^2=\dfrac12$: $\mathbf{71\thinspace\%}$.

**🔍 Test.** Same temperature, same $K$, only more room. Right.

</details>

🎯 **More of this kind:** [P40](./03-practice.md#p40)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The constant | 1, 2, 3 | Equal speeds give a constant, and $Q$ runs towards it. |
| The table | 4, 5 | Start, change, end, then into $K$. |
| Moving the balance | 6, 7, 8, 9 | Room helps breaking, heat helps the side that swallows it. |

### 🏁 The last dive

$0.50$ mol of $\mathrm{N_2O_4}$ are put into $10$ L at $300$ K. $\mathrm{N_2O_4\rightleftharpoons2NO_2}$ has $K_c=0.010$ mol/L and takes $57$ kJ. Find (a) the moles at the end and $\alpha$, (b) the total pressure and $K_p$, (c) $\Delta G^\circ$, (d) $\alpha$ after the volume is doubled. (e) Does it get more brown when heated?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Table, $K_c$ with the volume (depth 4).
2. Ideal gas, partial pressures (depths 2, 5).
3. $-RT\ln K_p$ (depths 3, 8).
4. New volume, same $K_c$ (depth 6).
5. Sign of $\Delta H$ (depth 8).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{(2x/10)^2}{(0.5-x)/10}=0.010$: $4x^2=0.1(0.5-x)$: $x=0.10$. $\mathrm{N_2O_4}$ $\mathbf{0.40}$, $\mathrm{NO_2}$ $\mathbf{0.20}$ **mol**, $\alpha=\mathbf{20\thinspace\%}$.

**(b)** $0.60$ mol: $P=\dfrac{0.6\cdot0.0831\cdot300}{10}=\mathbf{1.5}$ **bar**. Parts $1.0$ and $0.5$ bar: $K_p=\dfrac{0.25}{1.0}=\mathbf{0.25}$ **bar**.

**(c)** $-8.314\cdot300\cdot\ln0.25=\mathbf{+3.5}$ **kJ/mol**.

**(d)** $4x^2=0.2(0.5-x)$: $x=0.135$, $\alpha=\mathbf{27\thinspace\%}$.

**(e)** It takes heat: $K$ grows, **more brown**.

**🔍 Does it make sense?** $K_c\cdot RT=0.010\cdot24.9=0.25$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The factory of two directions](https://namansinghpatel.github.io/JEE-Forge/play/chemical-equilibrium.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Put the end values back into $K$.** It must come out.
- **No amount** may be negative.
- **$\alpha$** lies between $0$ and $1$.
- **Atoms.** Count one kind before and after.
- **Direction.** Does your $x$ have the sign that $Q$ demands?

</details>

> 🟢 **Tip:** Small $K$: nearly nothing reacts. Large $K$: nearly everything. If your answer says otherwise, look again.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Solids and pure liquids** are not in $K$ and not in $\Delta n_g$.
> - [ ] **$R=0.0821$ or $0.0831$** in $K_p=K_c(RT)^{\Delta n_g}$.
> - [ ] **Concentration** $=$ moles ÷ **volume**. The volume is not always $1$ L.
> - [ ] **Coefficients:** in the change row **and** as powers.
> - [ ] **$x$ or $\alpha$?** Read the question again.
> - [ ] **Total moles:** $1+\alpha$, not $1$.
> - [ ] **Inert gas:** constant volume or constant pressure?
> - [ ] **Reverse reaction:** $\frac1K$, not $-K$.
> - [ ] **Enough solid there?** If not, no equilibrium.
> - [ ] **$\Delta G=0$** at equilibrium, not $\Delta G^\circ$.
> - [ ] **Large $K$** does not mean fast.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
