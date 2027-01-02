# Ionic Equilibrium — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> At $25$ °C: $K_w=10^{-14}$. Acetic acid and ammonia: $K=1.8\cdot10^{-5}$, $\mathrm pK=4.74$.

> 🎮 **Play the chapter:** [The coral lagoon](https://namansinghpatel.github.io/JEE-Forge/play/ionic-equilibrium.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Who gives the proton?](#proton-partners)
2. [Water keeps the balance](#8-heat-and-the-constant-of-wat)
3. [Only a few break](#5-when-may-i-use-the-short-for)
4. [Salts are not always neutral](#salts-in-water)
5. [The guard of the pH](#3-who-is-there-at-which-ph)
6. [The jump](#6-why-does-the-ph-jump)
7. [Full is full](#7-compare-s-not-the-constant)
8. [Pushing salts about](#common-ion-and-ph)
9. [Acids in space](#9-acids-and-salts-in-space)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="proton-partners"></a>
## 🤿 1. Who gives the proton?

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** equilibrium: there and back.<br>
**The next question:** what do all acids have in common?

🎬 The red proton goes from one to the other and back. Whoever gives it is the acid.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The proton changes its owner">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Acids, bases and partners">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Acid:** gives a proton. **Base:** takes one (Brønsted).

**Step 2.** After giving, the acid is a base: it could take the proton back. HA and $\mathrm{A^-}$ are **partners**.

**Step 3.** Strong acid: gives easily, so its partner is a very weak base. And the other way round.

**Step 4.** How strong? $K_a=\dfrac{[\mathrm{H^+}][\mathrm{A^-}]}{[\mathrm{HA}]}$. $\mathrm pK_a=-\log K_a$: small means strong.

**Step 5.** For partners: $K_a\cdot K_b=K_w$.

**⭐ Result.** $$K_a\cdot K_b=K_w\qquad\mathrm pK_a+\mathrm pK_b=14$$

**📎 Also useful.**

- **Lewis:** acid takes an electron pair ($\mathrm{BF_3}$, $\mathrm{AlCl_3}$, $\mathrm{H^+}$), base gives one ($\mathrm{NH_3}$).
- **Both:** water, $\mathrm{HCO_3^-}$, $\mathrm{HSO_4^-}$ can give and take.
- Strong acids: HCl, HBr, HI, $\mathrm{HNO_3}$, $\mathrm{H_2SO_4}$ (first step), $\mathrm{HClO_4}$. Strong bases: NaOH, KOH, $\mathrm{Ba(OH)_2}$, $\mathrm{Ca(OH)_2}$.
- Each further proton comes off much harder: $K_1\gg K_2\gg K_3$.

</details>

> 🟡 **Key idea:** The reaction runs towards the **weaker** acid and the **weaker** base.

> 🟢 **Tip:** Partner base: take away one $\mathrm{H^+}$. Partner acid: add one. Mind the charge.

> 🔴 **Careful:** $\mathrm{H_2SO_4}$ and $\mathrm{SO_4^{2-}}$ are **not** partners: two protons apart.



### ✋ Your turn

Partner base of $\mathrm{HSO_4^-}$? Partner acid of $\mathrm{NH_3}$?

<details><summary>💡 Hint</summary>

One proton less, one more.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{SO_4^{2-}}$ and $\mathbf{NH_4^+}$.

</details>

### 🎓 Exam level

$\mathrm{HF+CN^-\rightleftharpoons F^-+HCN}$ with $K_a(\mathrm{HF})=6.8\cdot10^{-4}$ and $K_a(\mathrm{HCN})=6.2\cdot10^{-10}$. Find $K$. Which side wins?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

First minus second equation.

</details>

<details><summary>✅ <b>Solution</b></summary>

$K=\dfrac{K_a(\mathrm{HF})}{K_a(\mathrm{HCN})}=\mathbf{1.1\cdot10^6}$: far to the **right**.

HCN is the weaker acid, so it keeps the proton.

**🔍 Test.** For two equal acids $K$ would be $1$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B9](./02-solved-numericals.md#b9) · [P2](./03-practice.md#p2) · [P7](./03-practice.md#p7)

⬇️ **Why go deeper?** Water can do both, even with itself. That is the origin of pH.

---

<a id="8-heat-and-the-constant-of-wat"></a>
## 🤿 2. Water keeps the balance

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** water gives and takes protons.<br>
**The next question:** how many $\mathrm{H^+}$ are in a glass?

🎬 When H⁺ grows, OH⁻ shrinks. Each step on the scale is a factor of ten.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Water holds the balance">

<img src="./assets/deep/depth2.webp" width="600" alt="2. pH and the constant of water">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\mathrm{H_2O\rightleftharpoons H^++OH^-}$: $[\mathrm{H^+}][\mathrm{OH^-}]=10^{-14}$, in **every** solution in water.

**Step 2.** The numbers are ugly, so take the logarithm: $\mathrm{pH}=-\log[\mathrm{H^+}]$.

**Step 3.** Pure water: $10^{-7}$ each, pH $7$.

**Step 4.** One step of pH is a factor of $10$.

**Step 5.** Base: first pOH, then $\mathrm{pH}=14-\mathrm{pOH}$.

**⭐ Result.** $$\mathrm{pH}=-\log[\mathrm{H^+}]\qquad\mathrm{pH+pOH}=14$$

**📎 Also useful.**

**Ionisation of water takes $57$ kJ/mol.** So $K_w$ grows with temperature:

| Temperature | $K_w$ | neutral pH |
|---|---|---|
| $0$ °C | $0.11\cdot10^{-14}$ | $7.47$ |
| $25$ °C | $1.0\cdot10^{-14}$ | $7.00$ |
| $37$ °C | $2.5\cdot10^{-14}$ | $6.80$ |
| $60$ °C | $10\cdot10^{-14}$ | $6.5$ |

- **Heat of neutralisation:** strong with strong always gives $57$ kJ/mol, because it is always the same reaction $\mathrm{H^++OH^-\to H_2O}$. With a weak acid it is a little less.
- Mixing: first count mmol of $\mathrm{H^+}$ and $\mathrm{OH^-}$, then divide what is left by the total volume.
- $\log2=0.30$, $\log3=0.48$.

</details>

> 🟡 **Key idea:** Neutral means $[\mathrm{H^+}]=[\mathrm{OH^-}]$. That is $7$ only at $25$ °C.

> 🟢 **Tip:** $[\mathrm{H^+}]=2\cdot10^{-3}$: pH $=3-0.3=2.7$.

> 🔴 **Careful:** $\mathrm{Ba(OH)_2}$ gives two $\mathrm{OH^-}$.



### ✋ Your turn

pH of $0.01$ M $\mathrm{Ba(OH)_2}$?

<details><summary>💡 Hint</summary>

$[\mathrm{OH^-}]=0.02$.

</details>

<details><summary>✅ Answer</summary>

pOH $1.7$: $\mathbf{12.3}$.

</details>

### 🎓 Exam level

What is the pH of $10^{-8}$ M HCl?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Not $8$! An acid cannot make water basic.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Water gives $x$ of each: $(10^{-8}+x)\cdot x=10^{-14}$.

**Step 2.** $x=9.5\cdot10^{-8}$, $[\mathrm{H^+}]=1.05\cdot10^{-7}$.

**Step 3.** pH $=\mathbf{6.98}$.

**🔍 Test.** A tiny bit acidic. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [P1](./03-practice.md#p1) · [P3](./03-practice.md#p3) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P16](./03-practice.md#p16) · [P26](./03-practice.md#p26) · [P31](./03-practice.md#p31) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM8](./06-iit-jee.md#jm8) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Strong acids give all their protons. Vinegar does not. How sour is it?

---

<a id="5-when-may-i-use-the-short-for"></a>
## 🤿 3. Only a few break

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $K_a$ and the table with $x$.<br>
**The next question:** what is the pH of a weak acid?

🎬 Left every molecule has lost its proton. Right only one of ten.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Strong and weak: 10 molecules each">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Weak acids">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\mathrm{HA\rightleftharpoons H^++A^-}$: end $c-x,\ x,\ x$.

**Step 2.** $K_a=\dfrac{x^2}{c-x}$. $x$ is small: $x\approx\sqrt{K_ac}$.

**Step 3.** Part that breaks: $\alpha=\dfrac xc=\sqrt{\dfrac{K_a}c}$.

**Step 4.** Dilute: $\alpha$ grows, but $[\mathrm{H^+}]$ falls.

**Step 5.** Is $\alpha$ above $5\thinspace\%$? Then solve the quadratic equation.

**⭐ Result.** $$[\mathrm{H^+}]=\sqrt{K_ac}\qquad\mathrm{pH}=\frac12(\mathrm pK_a-\log c)$$

**📎 Also useful.**

**Short or exact?** For $K_a=1.8\cdot10^{-5}$:

| $c$ in M | short | exact |
|---|---|---|
| $1$ | $2.37$ | $2.37$ |
| $0.1$ | $2.87$ | $2.88$ |
| $0.001$ | $3.87$ | $3.90$ |
| $10^{-5}$ | $4.87$ | $5.15$ |

With very little acid it is ionised almost completely, and then even $[\mathrm{H^+}]=c$ is better.

**One equation behind everything** is the charge balance $[\mathrm{H^+}]=[\mathrm{A^-}]+[\mathrm{OH^-}]$:

- forget $[\mathrm{OH^-}]$ and put $[\mathrm{HA}]\approx c$: $[\mathrm{H^+}]^2=K_ac$
- forget nothing: $[\mathrm{H^+}]=\frac{K_ac}{K_a+[\mathrm{H^+}]}+\frac{K_w}{[\mathrm{H^+}]}$
- with $\mathrm{Na^+}$ from the salt: $[\mathrm{H^+}]+[\mathrm{Na^+}]=[\mathrm{A^-}]+[\mathrm{OH^-}]$, which gives the buffer formula

- Two weak acids: $[\mathrm{H^+}]=\sqrt{K_1c_1+K_2c_2}$. With a strong acid beside it, the strong one decides.

</details>

> 🟡 **Key idea:** Strong: $c$. Weak: $\sqrt{K_ac}$.

> 🟢 **Tip:** Weak base: the same with $K_b$, and you get $[\mathrm{OH^-}]$.

> 🔴 **Careful:** Strong is not the same as concentrated. $10^{-5}$ M HCl is a strong but very dilute acid.



### ✋ Your turn

pH of $0.1$ M acetic acid?

<details><summary>💡 Hint</summary>

$\sqrt{1.8\cdot10^{-6}}$.

</details>

<details><summary>✅ Answer</summary>

$1.34\cdot10^{-3}$: pH $\mathbf{2.87}$.

</details>

### 🎓 Exam level

$0.1$ M HF has $K_a=6.8\cdot10^{-4}$. Find the pH. May you use the root?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Test $\alpha$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Short:** $\sqrt{6.8\cdot10^{-5}}=8.2\cdot10^{-3}$: $\alpha=8\thinspace\%$. Too large.

**Exact:** $x^2+6.8\cdot10^{-4}x-6.8\cdot10^{-5}=0$: $x=7.9\cdot10^{-3}$: pH $=\mathbf{2.10}$.

**🔍 Test.** Short it would be $2.08$. A small difference, but it is there. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A13](./02-solved-numericals.md#a13) · [P11](./03-practice.md#p11) · [P18](./03-practice.md#p18) · [P20](./03-practice.md#p20) · [P32](./03-practice.md#p32) · [P40](./03-practice.md#p40) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Now the surprise: some salts are sour, some are soapy. Salts!

---

<a id="salts-in-water"></a>
## 🤿 4. Salts are not always neutral

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** the partner of a weak acid is a base.<br>
**The next question:** why is soda basic, though it contains no $\mathrm{OH^-}$?

<img src="./assets/deep/depth4.webp" width="600" alt="4. Hydrolysis of salts">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Salt falls into ions. Ask for each ion: **whose partner is it?**

**Step 2.** Partner of a strong one ($\mathrm{Na^+,\ Cl^-,\ NO_3^-}$): sleeps.

**Step 3.** Partner of a **weak acid** ($\mathrm{CH_3COO^-,\ CN^-,\ CO_3^{2-}}$): takes $\mathrm{H^+}$ from water, $\mathrm{OH^-}$ stays: basic.

**Step 4.** Partner of a **weak base** ($\mathrm{NH_4^+}$): gives $\mathrm{H^+}$: acidic.

**Step 5.** Calculate as for a weak base or acid, with $K_b=\dfrac{K_w}{K_a}$.

**⭐ Result.** basic salt: $\mathrm{pH}=7+\frac12(\mathrm pK_a+\log c)\qquad$ acidic: $7-\frac12(\mathrm pK_b+\log c)$

**📎 Also useful.**

- **Both weak:** $\mathrm{pH}=7+\frac12(\mathrm pK_a-\mathrm pK_b)$, no $c$ in it.
- **The middle ion** ($\mathrm{HCO_3^-}$, $\mathrm{H_2PO_4^-}$): $\mathrm{pH}=\frac12(\mathrm pK_1+\mathrm pK_2)$, no $c$ either.
- Small, highly charged metal ions ($\mathrm{Fe^{3+},\ Al^{3+}}$) are acidic: they pull the electrons of their water molecules.

</details>

> 🟡 **Key idea:** "The stronger one wins": strong base with weak acid gives a basic salt.

> 🟢 **Tip:** Ammonium acetate: both $\mathrm pK$ are $4.74$, so pH $7$ exactly.

> 🔴 **Careful:** Do not say "salts are neutral". Only if both parents are strong.



### ✋ Your turn

pH of $0.1$ M sodium acetate?

<details><summary>💡 Hint</summary>

$7+\frac12(4.74-1)$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{8.87}$.

</details>

### 🎓 Exam level

Order these $0.1$ M solutions by pH and give the values: NaOH, $\mathrm{NH_4Cl}$, $\mathrm{NaHCO_3}$ ($\mathrm pK_1=6.35$, $\mathrm pK_2=10.33$), HCl, NaCl, $\mathrm{CH_3COONa}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Six different methods.

</details>

<details><summary>✅ <b>Solution</b></summary>

HCl $\mathbf1$, $\mathrm{NH_4Cl}$ $7-\frac12(4.74-1)=\mathbf{5.13}$, NaCl $\mathbf7$, $\mathrm{NaHCO_3}$ $\mathbf{8.34}$, $\mathrm{CH_3COONa}$ $\mathbf{8.87}$, NaOH $\mathbf{13}$.

**🔍 Test.** Ammonium chloride and sodium acetate lie mirrored around $7$, as both $\mathrm pK$ are equal. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [A1](./02-solved-numericals.md#a1) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P19](./03-practice.md#p19) · [P22](./03-practice.md#p22) · [P33](./03-practice.md#p33) · [P35](./03-practice.md#p35)

⬇️ **Why go deeper?** Put a weak acid and its partner together in one glass. Then something useful happens.

---

<a id="3-who-is-there-at-which-ph"></a>
## 🤿 5. The guard of the pH

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** HA and $\mathrm{A^-}$.<br>
**The next question:** why does the pH of blood hardly change, whatever we eat?

🎬 At low pH there is nearly only HA, at high pH only A⁻. In the middle, both.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Who is there at which pH?">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Buffers">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** From $K_a$: $\mathrm{pH}=\mathrm pK_a+\log\dfrac{[\mathrm{A^-}]}{[\mathrm{HA}]}$.

**Step 2.** Equal amounts: $\mathrm{pH}=\mathrm pK_a$.

**Step 3.** Add acid: $\mathrm{A^-}$ catches it and becomes HA. Add base: HA catches it. The **ratio** changes only a little.

**Step 4.** That is a **buffer**. It works about one unit on each side of $\mathrm pK_a$.

**Step 5.** Ratio decides the pH, amounts decide how much it can take.

**⭐ Result.** $$\mathrm{pH}=\mathrm pK_a+\log\frac{[\mathrm{salt}]}{[\mathrm{acid}]}$$

**📎 Also useful.**

| pH | $\mathrm{A^-}$ |
|---|---|
| $\mathrm pK_a-2$ | $1\thinspace\%$ |
| $\mathrm pK_a-1$ | $9\thinspace\%$ |
| $\mathrm pK_a$ | $50\thinspace\%$ |
| $\mathrm pK_a+1$ | $91\thinspace\%$ |
| $\mathrm pK_a+2$ | $99\thinspace\%$ |

- **Indicators** are weak acids with two colours: the change needs about two units.
- **Medicine:** aspirin is a neutral molecule in the acid stomach and an ion in blood.

**Buffer capacity:** $0.1$ mol NaOH into $1$ L:

| Buffer | before | after |
|---|---|---|
| $1$ M / $1$ M | $4.74$ | $4.83$ |
| $0.2$ M / $0.2$ M | $4.74$ | $5.22$ |
| $0.1$ M / $0.1$ M | $4.74$ | $9.0$ (acid used up) |

A buffer that you dilute keeps its pH, but gets weaker. Basic buffer: $\mathrm{pOH}=\mathrm pK_b+\log\frac{[\mathrm{salt}]}{[\mathrm{base}]}$.

</details>

> 🟡 **Key idea:** A buffer needs a weak acid **and** its partner, both in good amounts.

> 🟢 **Tip:** In the ratio you may put mmol, because the volume cancels.

> 🔴 **Careful:** Weak acid with **half** as much NaOH is also a buffer. With equally much it is not: then only the salt is left.



### ✋ Your turn

$0.2$ M acetic acid and $0.1$ M sodium acetate. pH?

<details><summary>💡 Hint</summary>

$\log\frac12=-0.30$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{4.44}$.

</details>

### 🎓 Exam level

$1$ L of buffer has $0.2$ mol acetic acid and $0.2$ mol acetate. Add $0.1$ mol of NaOH. New pH? And what would happen in pure water?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Table in mmol.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Buffer.** Acid $0.1$, acetate $0.3$: $4.74+\log3=\mathbf{5.22}$.

**Water.** $0.1$ M $\mathrm{OH^-}$: $\mathbf{13}$.

**🔍 Test.** Half a unit against six. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A6](./02-solved-numericals.md#a6) · [A15](./02-solved-numericals.md#a15) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P21](./03-practice.md#p21) · [P25](./03-practice.md#p25) · [P28](./03-practice.md#p28) · [P38](./03-practice.md#p38) · [P43](./03-practice.md#p43) · [P45](./03-practice.md#p45) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Add base drop by drop. First nearly nothing, then a wild jump. Why?

---

<a id="6-why-does-the-ph-jump"></a>
## 🤿 6. The jump

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** strong, weak, salt, buffer.<br>
**The next question:** how does the pH run when you add base?

🎬 The dot walks along the curve of the weak acid: slowly, then the jump, then slowly again.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: The jump">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Titration curves">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Start:** only weak acid, $\sqrt{K_ac}$.

**Step 2.** **Between:** acid and salt, a buffer. Half way: $\mathrm{pH}=\mathrm pK_a$.

**Step 3.** **Equivalence:** only the salt. For a weak acid **above** $7$.

**Step 4.** **After:** too much strong base, only this counts.

**Step 5.** Near the end the smallest rest decides: $0.1$ mL less or more changes $[\mathrm{H^+}]$ by powers of ten.

**⭐ Result.** ask: **what is in the glass now?**

**📎 Also useful.**

**A plan for the exam:**

| Left over | Method |
|---|---|
| strong acid or base | its concentration in the total volume |
| only a weak acid | $\sqrt{K_ac}$ |
| weak acid and its salt | buffer formula |
| only the salt | $\sqrt{K_bc}$ with $K_b=\frac{K_w}{K_a}$ |
| the middle ion | mean of two $\mathrm pK$ |
| a solid | $Q$ against $K_{sp}$ |

**$50$ mL $0.1$ M HCl with $0.1$ M NaOH:**

| NaOH in mL | left | pH |
|---|---|---|
| $49$ | $\mathrm{H^+}$ | $3.0$ |
| $49.9$ | $\mathrm{H^+}$ | $4.0$ |
| $50$ | – | $7.0$ |
| $50.1$ | $\mathrm{OH^-}$ | $10.0$ |
| $51$ | $\mathrm{OH^-}$ | $11.0$ |

Two tenths of a millilitre: six units. So the exact indicator does not matter much. With a **weak** acid the jump is smaller, from about $7.4$ to $10$. Methyl orange ($3.1$ to $4.4$) would change much too early, phenolphthalein ($8.2$ to $10$) is right.

</details>

> 🟡 **Key idea:** First count mmol, then ask what is left, then take the formula.

> 🟢 **Tip:** The indicator must change inside the jump: $\mathrm pK_{In}$ near the pH of the end point.

> 🔴 **Careful:** At the equivalence point the volume is larger. Use the new concentration of the salt.



### ✋ Your turn

$20$ mL of a weak acid need $16$ mL of base. At $8$ mL the pH is $5.2$. $K_a$?

<details><summary>💡 Hint</summary>

Half way.

</details>

<details><summary>✅ Answer</summary>

$\mathrm pK_a=5.2$: $\mathbf{6.3\cdot10^{-6}}$.

</details>

### 🎓 Exam level

$50$ mL of $0.1$ M acetic acid get $0.1$ M NaOH. Find the pH at $0$, $25$, $50$ and $51$ mL.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Four different cases.

</details>

<details><summary>✅ <b>Solution</b></summary>

**$0$:** $\mathbf{2.87}$. **$25$:** half way, $\mathbf{4.74}$.

**$50$:** salt with $0.05$ M: $7+\frac12(4.74-1.30)=\mathbf{8.72}$.

**$51$:** $0.1$ mmol in $101$ mL: $10^{-3}$ M: $\mathbf{11.0}$.

**🔍 Test.** Always rising. Right.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15) · [A5](./02-solved-numericals.md#a5) · [P34](./03-practice.md#p34) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** So far everything stayed dissolved. What if not?

---

<a id="7-compare-s-not-the-constant"></a>
## 🤿 7. Full is full

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** solids are left out of $K$.<br>
**The next question:** how much of a hardly soluble salt dissolves?

🎬 A few ions leave the crystal. Then as many come back as go.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Full means full">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Solubility product">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\mathrm{AgCl(s)\rightleftharpoons Ag^++Cl^-}$: $K_{sp}=[\mathrm{Ag^+}][\mathrm{Cl^-}]$. The solid is not in it.

**Step 2.** If $s$ mol per litre dissolve: $K_{sp}=s\cdot s$.

**Step 3.** $\mathrm{Ag_2CrO_4}$: $2s$ and $s$, so $(2s)^2s=4s^3$.

**Step 4.** General $\mathrm{A_xB_y}$: $K_{sp}=x^xy^y\ s^{x+y}$.

**Step 5.** Mix two solutions: $Q\gt K_{sp}$: it falls out.

**⭐ Result.** AB: $s^2\qquad\mathrm{AB_2}$: $4s^3\qquad\mathrm{AB_3}$: $27s^4$

**📎 Also useful.**

- $K_{sp}$ has different units for different types. So **compare $s$**, not the constants.
- **Mohr's titration uses this:** $\mathrm{Ag^+}$ goes into a solution with $\mathrm{Cl^-}$ and a little $\mathrm{CrO_4^{2-}}$. White AgCl falls out first. When the chloride is gone, the red-brown $\mathrm{Ag_2CrO_4}$ appears. That is the end point.
- In real life the anion may react with water ($\mathrm{CO_3^{2-},\ PO_4^{3-},\ S^{2-}}$). Then more dissolves than $K_{sp}$ alone tells.

</details>

> 🟡 **Key idea:** $s$ is how much dissolves. $K_{sp}$ is the product that must not be exceeded.

> 🟢 **Tip:** After mixing, first use the **new** volumes, then $Q$.

> 🔴 **Careful:** $\mathrm{Ag_2CrO_4}$: $4s^3$, not $2s^3$. Coefficient inside **and** as a power.



### ✋ Your turn

AgCl: $K_{sp}=1.8\cdot10^{-10}$. Solubility in water?

<details><summary>💡 Hint</summary>

Root.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1.3\cdot10^{-5}}$ **M**.

</details>

### 🎓 Exam level

Which dissolves better in water, AgCl ($1.8\cdot10^{-10}$) or $\mathrm{Ag_2CrO_4}$ ($1.1\cdot10^{-12}$)? How many times?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$4s^3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**$\mathrm{Ag_2CrO_4}$:** $s=\sqrt[3]{2.75\cdot10^{-13}}=6.5\cdot10^{-5}$ M.

**AgCl:** $1.34\cdot10^{-5}$ M.

The chromate, about $\mathbf5$ **times** better, though its constant is smaller.

**🔍 Test.** $(1.3\cdot10^{-4})^2\cdot6.5\cdot10^{-5}=1.1\cdot10^{-12}$. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M11](./02-solved-numericals.md#m11) · [M13](./02-solved-numericals.md#m13) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [P13](./03-practice.md#p13) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P27](./03-practice.md#p27) · [P29](./03-practice.md#p29) · [P39](./03-practice.md#p39) · [P42](./03-practice.md#p42) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Can we make a salt dissolve better, or worse, as we like?

---

<a id="common-ion-and-ph"></a>
## 🤿 8. Pushing salts about

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $K_{sp}$ stays the same.<br>
**The next question:** how do you get a metal out of water, or a stone into it?

<img src="./assets/deep/depth8.webp" width="600" alt="8. Common ion, pH and separation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Common ion:** chloride is already there. $s\cdot(s+0.1)=K_{sp}$, so $s\approx\dfrac{K_{sp}}{0.1}$: much less dissolves.

**Step 2.** **Take an ion away:** acid catches $\mathrm{OH^-,\ CO_3^{2-},\ F^-}$: more dissolves. So acid eats limestone and teeth.

**Step 3.** **Complex:** ammonia catches $\mathrm{Ag^+}$ as $\mathrm{[Ag(NH_3)_2]^+}$: AgCl dissolves.

**Step 4.** **Separate:** choose the pH so that only one hydroxide falls out.

**Step 5.** Calculate for each metal: from which $[\mathrm{OH^-}]$ on does it begin, when is it finished?

**⭐ Result.** ion added: less dissolves $\qquad$ ion caught: more dissolves

**📎 Also useful.**

- Weak acid salt MA at a given pH: $s=\sqrt{K_{sp}\left(1+\frac{[\mathrm{H^+}]}{K_a}\right)}$.
- AgCl in ammonia: $K=K_{sp}\cdot K_f$, $\frac sc\approx\sqrt K$.
- **$\mathrm{NH_4Cl}$ added to ammonia** pushes the base back. So few $\mathrm{OH^-}$ that only $\mathrm{Fe^{3+},\ Al^{3+},\ Cr^{3+}}$ fall out, not $\mathrm{Mg^{2+}}$.
- Sulfides: in acid only those with very small $K_{sp}$ (CuS) fall, in base also ZnS.

</details>

> 🟡 **Key idea:** Write $K_{sp}$ and fill in what is really in the glass.

> 🟢 **Tip:** "Finished" usually means $10^{-5}$ M left.

> 🔴 **Careful:** Very much common ion can dissolve it again as a complex ($\mathrm{[AgCl_2]^-}$).



### ✋ Your turn

How much AgCl dissolves in $0.1$ M NaCl?

<details><summary>💡 Hint</summary>

$\frac{1.8\cdot10^{-10}}{0.1}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1.8\cdot10^{-9}}$ **M**, ten thousand times less.

</details>

### 🎓 Exam level

A solution has $0.1$ M $\mathrm{Fe^{3+}}$ and $0.1$ M $\mathrm{Mg^{2+}}$. $K_{sp}$: $\mathrm{Fe(OH)_3}$ $10^{-38}$, $\mathrm{Mg(OH)_2}$ $1.8\cdot10^{-11}$. Between which pH values can you separate them (iron down to $10^{-5}$ M)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

When is iron finished, when does magnesium begin?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Iron finished:** $[\mathrm{OH^-}]^3=\dfrac{10^{-38}}{10^{-5}}$: $10^{-11}$: pH $\mathbf3$.

**Magnesium begins:** $[\mathrm{OH^-}]^2=1.8\cdot10^{-10}$: $1.3\cdot10^{-5}$: pH $\mathbf{9.1}$.

Between $3$ and $9.1$.

**🔍 Test.** An ammonia buffer with $\mathrm{NH_4Cl}$ lies just there. Right.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12) · [M14](./02-solved-numericals.md#m14) · [A2](./02-solved-numericals.md#a2) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [A14](./02-solved-numericals.md#a14) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [P41](./03-practice.md#p41) · [P44](./03-practice.md#p44) · [JM5](./06-iit-jee.md#jm5) · [JM9](./06-iit-jee.md#jm9) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Seas, rain and other worlds have a pH, too.

---

<a id="9-acids-and-salts-in-space"></a>
## 🤿 9. Acids in space

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** carbonate, buffers, pH.<br>
**The next question:** what does pH tell us about other worlds and about our own sea?

<img src="./assets/deep/depth9.webp" width="600" alt="9. pH of seas and planets">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Our sea** takes up $\mathrm{CO_2}$ from burning coal and oil: $\mathrm{CO_2+H_2O+CO_3^{2-}\rightleftharpoons2HCO_3^-}$. Less carbonate is left for corals and shells.

**Step 2.** **Enceladus**, a moon of Saturn, sprays water from its ocean into space. Cassini flew through it and found salts and $\mathrm{CO_2}$: the sea there is **basic**.

**Step 3.** **Clouds of Venus:** droplets of concentrated sulphuric acid.

**Step 4.** **Mars:** the rover Opportunity found jarosite. It only forms in **acidic** water. So there was water, but not good for drinking.

**⭐ Result.** pH $8.2\to8.1$: $10^{0.1}=1.26$, so $26\thinspace\%$ more $\mathrm{H^+}$

**📎 Also useful.**

- The estimates for the pH of the ocean of Enceladus reach from about $8.5$ to $11$.
- The sea is a buffer of $\mathrm{CO_2}$, $\mathrm{HCO_3^-}$ and $\mathrm{CO_3^{2-}}$, as our blood is.
- Blood: pH $7.4$. Breathing out $\mathrm{CO_2}$ raises it. So after a run we breathe fast.

</details>

> 🟡 **Key idea:** A small change of pH is a large change of $\mathrm{H^+}$.

> 🔵 **Note:** Clean rain is not neutral: dissolved $\mathrm{CO_2}$ gives it pH $5.6$.



### ✋ Your turn

By how many per cent does $[\mathrm{H^+}]$ grow from pH $8.2$ to $8.1$?

<details><summary>💡 Hint</summary>

$10^{0.1}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{26\thinspace\%}$.

</details>

### 🎓 Exam level

In rain about $1.4\cdot10^{-5}$ M $\mathrm{CO_2}$ are dissolved ($K_1=4.3\cdot10^{-7}$). Find the pH.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Weak acid.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\sqrt{4.3\cdot10^{-7}\cdot1.4\cdot10^{-5}}=2.5\cdot10^{-6}$: pH $=\mathbf{5.6}$.

**🔍 Test.** $\alpha=18\thinspace\%$, so the exact value is $5.65$. Nearly the same. Right.

</details>

🎯 **More of this kind:** [P14](./03-practice.md#p14) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The proton market | 1, 2, 3 | Who gives, who takes, and water keeps the product. |
| Acid and partner together | 4, 5, 6 | Ask what is in the glass, then the formula is clear. |
| Solid and ions | 7, 8, 9 | The product of the ions must not get larger than $K_{sp}$. |

### 🏁 The last dive

$100$ mL of $0.2$ M acetic acid are in a glass. Find the pH (a) at the start, (b) after $100$ mL of $0.1$ M NaOH, (c) then after $5$ mmol of HCl gas, (d) if instead $200$ mL of the NaOH are added at the start. (e) In the last solution there is also $0.1$ M $\mathrm{Mg^{2+}}$. Does $\mathrm{Mg(OH)_2}$ ($1.8\cdot10^{-11}$) fall out?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Each time: mmol, what is left? (depth 6)
2. Weak acid (3), buffer (5), buffer (5), salt (4).
3. $Q$ against $K_{sp}$ (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\sqrt{1.8\cdot10^{-5}\cdot0.2}=1.9\cdot10^{-3}$: $\mathbf{2.72}$.

**(b)** $20$ mmol acid, $10$ mmol base: $10$ and $10$: $\mathbf{4.74}$.

**(c)** Acid $15$, acetate $5$: $4.74-0.48=\mathbf{4.26}$.

**(d)** $20$ mmol acetate in $300$ mL: $0.067$ M: $7+\frac12(4.74-1.18)=\mathbf{8.78}$.

**(e)** $[\mathrm{OH^-}]=6\cdot10^{-6}$: $Q=0.1\cdot3.6\cdot10^{-11}=3.6\cdot10^{-12}$, less than $K_{sp}$: **no**.

**🔍 Does it make sense?** Start, buffer, back a bit, end above $7$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The coral lagoon](https://namansinghpatel.github.io/JEE-Forge/play/ionic-equilibrium.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Side.** Acid below $7$, base above. Is your answer on the right side?
- **Range.** Between $0$ and $14$ for usual solutions.
- **Dilution** moves every pH towards $7$, never past it.
- **Buffer.** pH within one unit of $\mathrm pK_a$.
- **Charge.** All plus $=$ all minus.

</details>

> 🟢 **Tip:** Work with mmol in mL. And learn $\log2=0.30$, $\log3=0.48$: then you need no calculator.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Mixed solutions:** use the **total** volume.
> - [ ] **$\mathrm{Ba(OH)_2}$** gives two $\mathrm{OH^-}$.
> - [ ] **$10^{-8}$ M HCl:** pH $6.98$.
> - [ ] **pH of a base:** first pOH.
> - [ ] **Neutral** is not always $7$.
> - [ ] **Half neutralised:** $\mathrm{pH}=\mathrm pK_a$.
> - [ ] **Equivalence point** with a weak acid: above $7$.
> - [ ] **$\mathrm{Ag_2CrO_4}$:** $4s^3$.
> - [ ] **Never compare $K_{sp}$** of different types.
> - [ ] **Dilution:** $\alpha$ up, $[\mathrm{H^+}]$ down.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
