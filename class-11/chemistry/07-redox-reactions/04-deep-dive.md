# Redox Reactions — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Standard potentials are in volt at $25$ °C.

> 🎮 **Play the chapter:** [The rusty pirate ship](https://namansinghpatel.github.io/JEE-Forge/play/redox.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Electrons change their owner](#electrons-move)
2. [The book of electrons](#2-what-an-oxidation-number-rea)
3. [Who changes, and how?](#1-a-plan-for-the-exam)
4. [Cross, charge, water](#3-three-ways-to-get-the-coeffi)
5. [Count the whole formula](#4-more-than-one-atom-changes)
6. [One way for all titrations](#5-moles-of-electrons-one-way-f)
7. [The ladder](#8-the-ladder-of-potentials)
8. [The detour that gives light](#through-the-wire)
9. [Red planets and blue ones](#9-redox-in-space)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="electrons-move"></a>
## 🤿 1. Electrons change their owner

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** atoms hold electrons more or less tightly.<br>
**The next question:** what do rust, fire, a battery and breathing have in common?

🎬 Zinc hands two electrons to the copper ion. Zinc becomes an ion, copper becomes metal.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Two electrons change their owner">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Oxidation and reduction">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In all of them electrons move from one partner to the other.

**Step 2.** **Oxidation:** gives electrons. Its number goes **up**.

**Step 3.** **Reduction:** takes electrons. Its number goes **down**.

**Step 4.** One never happens without the other.

**Step 5.** The one who **takes** is the oxidising agent: it makes the other give.

**⭐ Result.** electrons given $=$ electrons taken

**📎 Also useful.**

- The name comes from oxygen, the best known taker. But chlorine, $\mathrm{Fe^{3+}}$ or permanganate also do it.
- **Half equations:** $\mathrm{Zn\to Zn^{2+}+2e^-}$ and $\mathrm{Cu^{2+}+2e^-\to Cu}$. Add them so that the electrons cancel.
- $1$ mol of electrons: $96\thinspace500$ C.

</details>

> 🟡 **Key idea:** Follow the electrons. All the rest is bookkeeping.

> 🟢 **Tip:** "OIL RIG": Oxidation Is Loss, Reduction Is Gain.

> 🔴 **Careful:** The oxidising agent is itself **reduced**.



### ✋ Your turn

$\mathrm{2Mg+O_2\to2MgO}$. Who is oxidised, and who is the oxidising agent?

<details><summary>💡 Hint</summary>

Who gives?

</details>

<details><summary>✅ Answer</summary>

**Mg** is oxidised, $\mathbf{O_2}$ is the oxidising agent.

</details>

### 🎓 Exam level

A zinc rod stands in blue $\mathrm{CuSO_4}$ solution. $13.0$ g of zinc ($65$ g/mol) dissolve. How many coulombs have moved, and how does the mass of the rod change, if all copper ($63.5$) sticks to it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two electrons each.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $0.20$ mol Zn: $0.40$ mol electrons $=\mathbf{38\thinspace600}$ **C**.

**Step 2.** $0.20$ mol Cu $=12.7$ g. The rod gets $\mathbf{0.3}$ **g lighter**.

**🔍 Test.** Same number of atoms, copper is slightly lighter. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B7](./02-solved-numericals.md#b7) · [B10](./02-solved-numericals.md#b10) · [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [P1](./03-practice.md#p1) · [P9](./03-practice.md#p9) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15)

⬇️ **Why go deeper?** In $\mathrm{SO_2}$ nobody gives electrons away completely. How can we still keep the books?

---

<a id="2-what-an-oxidation-number-rea"></a>
## 🤿 2. The book of electrons

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** giving and taking.<br>
**The next question:** how do you count in molecules, where electrons are shared?

<img src="./assets/deep/depth2.webp" width="600" alt="2. Oxidation number">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Pretend: both electrons of a bond belong to the more electronegative atom. The charge that results is the **oxidation number**.

**Step 2.** Element: $0$. Simple ion: its charge. Sum: the charge of the particle.

**Step 3.** F always $-1$. Group 1: $+1$, group 2: $+2$.

**Step 4.** H: $+1$ (with metals $-1$). O: $-2$ (in peroxides $-1$, in $\mathrm{OF_2}$ $+2$).

**Step 5.** The unknown atom follows from the **sum rule**.

**⭐ Result.** sum of all oxidation numbers $=$ charge

**📎 Also useful.**

There are three ways to share the electrons of a bond:

| | Bond electrons go | CO: C and O |
|---|---|---|
| oxidation number | both to the more electronegative atom | $+2$, $-2$ |
| formal charge | one to each atom | $-1$, $+1$ |
| real charge | somewhere between | nearly $0$ |

So Mn in $\mathrm{MnO_4^-}$ has no real charge of $+7$. The number only tells how many electrons are missing in the bookkeeping. The book must balance, and that is why it works.

- **Names:** iron(III) oxide. The Roman number is the oxidation number.
- Number too high, or a fraction? Then atoms of one kind are bound to each other (O–O, S–S), or two kinds are mixed ($\mathrm{Fe_3O_4}$: $2\times+3$, $1\times+2$).

</details>

> 🟡 **Key idea:** Highest number: all outer electrons. Lowest: that minus $8$.

> 🟢 **Tip:** S in a chain: a middle S bound only to S has $0$.

> 🔴 **Careful:** O is $-1$ in $\mathrm{H_2O_2}$, $\mathrm{BaO_2}$.



### ✋ Your turn

Oxidation number of Cr in $\mathrm{K_2Cr_2O_7}$?

<details><summary>💡 Hint</summary>

$2+2x-14=0$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{+6}$.

</details>

### 🎓 Exam level

Find the numbers of (a) Cr in the blue $\mathrm{CrO_5}$ and (b) each S in $\mathrm{S_4O_6^{2-}}$ (chain $\mathrm{O_3S-S-S-SO_3}$).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Limits: Cr at most $+6$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** With all O at $-2$ Cr would be $+10$: impossible. So two O–O groups: four O with $-1$, one with $-2$: Cr $\mathbf{+6}$.

**(b)** Middle S: bound only to S: $\mathbf0$. The ends: $2x-12=-2$: $\mathbf{+5}$ each. Average $2.5$.

**🔍 Test.** $5+0+0+5=10$, and $10-12=-2$. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JA1](./06-iit-jee.md#ja1) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** With the numbers you see at once who changes, and how.

---

<a id="1-a-plan-for-the-exam"></a>
## 🤿 3. Who changes, and how?

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** oxidation numbers.<br>
**The next question:** which kinds of redox reactions are there?

🎬 Of two equal chlorine atoms one goes up, one goes down.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: One element, two ways">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Types of redox reactions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write the numbers on both sides. Look who changes.

**Step 2.** **Combination, decomposition, displacement:** two different elements change.

**Step 3.** **Disproportionation:** one element goes up **and** down. It must be in a **middle** number.

**Step 4.** **Comproportionation:** the reverse. Two numbers of one element meet in the middle.

**Step 5.** Element in its highest number: can only take. In its lowest: can only give.

**⭐ Result.** highest: only oxidising $\qquad$ lowest: only reducing $\qquad$ middle: both

**📎 Also useful.**

**A plan for the exam:**

| The question asks for | Do this |
|---|---|
| an oxidation number | sum rule. Above the limit? Look for O–O or S–S |
| the agents | which number goes down? That is the oxidising agent |
| the type | how many elements change? One: disproportionation or comproportionation |
| coefficients | cross the electrons, then charge, then water |
| volumes, percentages | $n_1\cdot$ moles$_1=n_2\cdot$ moles$_2$, no full equation needed |
| does it run? | $E^\circ$ of the reduced one minus $E^\circ$ of the oxidised one |

- Cold alkali: $\mathrm{Cl^-}$ and $\mathrm{ClO^-}$. Hot: $\mathrm{5Cl^-}$ and $\mathrm{ClO_3^-}$.
- $\mathrm{H_2O_2}$ (O $-1$) can do both.
- F cannot disproportionate: it has no positive number.

</details>

> 🟡 **Key idea:** No number changes? Then it is not redox: acid and base, or a precipitate.

> 🟢 **Tip:** Disproportionation candidates: $\mathrm{Cl_2,\ H_2O_2,\ Cu^+,\ P_4,\ S_8,\ NO_2,\ MnO_4^{2-}}$.

> 🔴 **Careful:** Chromate to dichromate is **not** redox: both Cr $+6$.



### ✋ Your turn

$\mathrm{2H_2O_2\to2H_2O+O_2}$. Type?

<details><summary>💡 Hint</summary>

O $-1$.

</details>

<details><summary>✅ Answer</summary>

To $-2$ and $0$: **disproportionation**.

</details>

### 🎓 Exam level

White phosphorus reacts with lye: $\mathrm{P_4+OH^-+H_2O\to PH_3+H_2PO_2^-}$. Balance it.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

P: $0\to-3$ and $0\to+1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Electrons:** one P takes $3$, so three P give $1$ each: $\mathrm{PH_3}$ and $\mathrm{3H_2PO_2^-}$.

**Charge:** $\mathrm{3OH^-}$. **H:** right $3+6=9$, so $\mathrm{3H_2O}$.

$\mathbf{P_4+3OH^-+3H_2O\to PH_3+3H_2PO_2^-}$.

**🔍 Test.** O: $6=6$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B11](./02-solved-numericals.md#b11) · [M4](./02-solved-numericals.md#m4) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [A10](./02-solved-numericals.md#a10) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P18](./03-practice.md#p18) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P37](./03-practice.md#p37) · [JM4](./06-iit-jee.md#jm4) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Balancing by trying takes ages. With electrons it takes a minute.

---

<a id="3-three-ways-to-get-the-coeffi"></a>
## 🤿 4. Cross, charge, water

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** how many electrons each partner moves.<br>
**The next question:** how do you get all coefficients without guessing?

<img src="./assets/deep/depth4.webp" width="600" alt="4. Balancing redox equations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Electrons per formula: one side $6$, the other $2$.

**Step 2.** **Cross** them: $1$ and $3$ (shortened). Now electrons are equal.

**Step 3.** **Charge:** put in $\mathrm{H^+}$ (acid) or $\mathrm{OH^-}$ (base) until both sides have the same.

**Step 4.** **Hydrogen:** count, add water.

**Step 5.** **Oxygen** must fit by itself. That is the free check.

**⭐ Result.** cross $\to$ charge $\to$ water $\to$ check oxygen

**📎 Also useful.**

**Example** $\mathrm{Cr_2O_7^{2-}}$ and $\mathrm{C_2O_4^{2-}}$ in acid:

- **Crossing:** n-factors $6$ and $2$, so $1:3$.
- **Charge:** left $-2-6+x$, right $2\cdot3=6$. So $x=14$ $\mathrm{H^+}$.
- **Hydrogen:** $7$ $\mathrm{H_2O}$.
- **Check with oxygen:** $7+12=19$ and $12+7=19$.

$\mathrm{Cr_2O_7^{2-}+3C_2O_4^{2-}+14H^+}$ $\mathrm{\to2Cr^{3+}+6CO_2+7H_2O}$

</details>

> 🟡 **Key idea:** Balance the charge **before** you count water. With the charge you get $\mathrm{H^+}$ in one step.

> 🟢 **Tip:** In base you may first do it with $\mathrm{H^+}$ and then add the same number of $\mathrm{OH^-}$ on both sides.

> 🔴 **Careful:** Base: no $\mathrm{H^+}$ in the answer.



### ✋ Your turn

Balance $\mathrm{MnO_4^-+Fe^{2+}\to Mn^{2+}+Fe^{3+}}$ in acid.

<details><summary>💡 Hint</summary>

$5$ and $1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{MnO_4^-+5Fe^{2+}+8H^+\to Mn^{2+}+5Fe^{3+}+4H_2O}$.

</details>

### 🎓 Exam level

Balance in base: $\mathrm{MnO_4^-+SO_3^{2-}\to MnO_2+SO_4^{2-}}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$3$ and $2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Cross:** $2$ and $3$.

**Charge:** left $-2-6=-8$. Right $-6$, so $\mathrm{2OH^-}$ on the right.

**H:** one $\mathrm{H_2O}$ on the left.

$\mathbf{2MnO_4^-+3SO_3^{2-}+H_2O\to2MnO_2+3SO_4^{2-}+2OH^-}$.

**🔍 Test.** O: $8+9+1=18$ and $4+12+2=18$. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [P13](./03-practice.md#p13) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P30](./03-practice.md#p30) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JA3](./06-iit-jee.md#ja3) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Some formulas hold two or three atoms that change at the same time.

---

<a id="4-more-than-one-atom-changes"></a>
## 🤿 5. Count the whole formula

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** electrons per atom.<br>
**The next question:** what if iron **and** carbon give electrons?

🎬 Iron gives one electron, each carbon one: three together.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: One formula gives three electrons">

<img src="./assets/deep/depth5.webp" width="600" alt="5. n-factor with several atoms">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **n-factor:** electrons that one **formula** moves.

**Step 2.** Add all atoms that change: $\mathrm{FeC_2O_4}$: $1+2\cdot1=3$.

**Step 3.** $\mathrm{Cu_2S\to Cu^{2+},SO_2}$: $2\cdot1+6=8$.

**Step 4.** Same substance, other partner: other n. $\mathrm{KMnO_4}$: acid $5$, neutral $3$, strong base $1$.

**Step 5.** Ratio of moles $=$ inverse ratio of the n-factors.

**⭐ Result.** n-factor $=$ sum over all atoms (number $\times$ change)

**📎 Also useful.**

For $\mathrm{As_2S_3}$ to $\mathrm{AsO_4^{3-}}$ and $\mathrm{SO_4^{2-}}$: $2(5-3)+3(6+2)=28$.

**A trick that never fails:** if you do not know the numbers in the start substance, give all atoms zero. For a neutral formula the sum is the same: $2\cdot5+3\cdot6=28$. It works because the sum of the oxidation numbers of a neutral formula is zero anyway. For $\mathrm{FeS_2}$ with $\mathrm{Fe^{3+}}$ and $\mathrm{SO_2}$: $3+2\cdot4=11$.

| Substance | n |
|---|---|
| $\mathrm{KMnO_4}$ in acid | $5$ |
| $\mathrm{K_2Cr_2O_7}$ in acid | $6$ |
| $\mathrm{H_2C_2O_4}$, $\mathrm{H_2O_2}$, $\mathrm{SO_2}$ | $2$ |
| $\mathrm{Na_2S_2O_3}$ with $\mathrm{I_2}$ | $1$ |
| $\mathrm{KIO_3}$ to $\mathrm{I^-}$ | $6$ |

Disproportionation, n for the whole substance: $\frac{n_1n_2}{n_1+n_2}$.

</details>

> 🟡 **Key idea:** n belongs to the reaction, not to the substance.

> 🟢 **Tip:** Equivalent mass $=\frac Mn$.

> 🔴 **Careful:** Oxalate has **two** C. $\mathrm{Cr_2O_7^{2-}}$ has two Cr.



### ✋ Your turn

How many moles of $\mathrm{KMnO_4}$ (acid) oxidise $1$ mol of $\mathrm{FeC_2O_4}$?

<details><summary>💡 Hint</summary>

$\frac35$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.6}$.

</details>

### 🎓 Exam level

$\mathrm{Cu_2S}$ is oxidised by acid $\mathrm{MnO_4^-}$ to $\mathrm{Cu^{2+}}$ and $\mathrm{SO_2}$. In which ratio do they react? Balance it.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$8$ and $5$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Cross:** $5\ \mathrm{Cu_2S}$ and $8\ \mathrm{MnO_4^-}$.

**Charge:** right $10\cdot2+8\cdot2=36$, left $-8+x$: $x=44$.

$\mathbf{5Cu_2S+8MnO_4^-+44H^+\to10Cu^{2+}+5SO_2+8Mn^{2+}+22H_2O}$.

**🔍 Test.** O: $32=10+22$. Right.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A11](./02-solved-numericals.md#a11) · [A15](./02-solved-numericals.md#a15) · [P26](./03-practice.md#p26) · [P36](./03-practice.md#p36) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10) · [JA4](./06-iit-jee.md#ja4) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Now measure: how much iron is in a stone? One burette is enough.

---

<a id="5-moles-of-electrons-one-way-f"></a>
## 🤿 6. One way for all titrations

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** n-factors.<br>
**The next question:** must I know every equation for a titration?

🎬 The blue bucket fills drop by drop. When both are equal, the next drop keeps its colour.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Two buckets of electrons">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Redox titrations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** No. Follow the electrons: **taken by all** $=$ **given by all**.

**Step 2.** Solutions: $n_1M_1V_1=n_2M_2V_2$.

**Step 3.** **Back titration:** too much of one, measure what is left: $2n(\mathrm{MnO_2})+5n(\mathrm{KMnO_4})=2n(\text{oxalic acid})$.

**Step 4.** **Iodine:** the oxidiser sets $\mathrm{I_2}$ free, thiosulphate counts it. Electrons are the same.

**Step 5.** Mixtures: one equation for acid (NaOH), one for electrons ($\mathrm{KMnO_4}$).

**⭐ Result.** $$n_1M_1V_1=n_2M_2V_2$$

**📎 Also useful.**

**Colours you should know:**

| Species | Colour |
|---|---|
| $\mathrm{MnO_4^-}$ | purple |
| $\mathrm{MnO_4^{2-}}$ | green |
| $\mathrm{MnO_2}$ | brown-black solid |
| $\mathrm{Mn^{2+}}$ | nearly colourless |
| $\mathrm{Cr_2O_7^{2-}}$ | orange |
| $\mathrm{CrO_4^{2-}}$ | yellow |
| $\mathrm{Cr^{3+}}$ | green |
| $\mathrm{I_2}$ in KI | brown, with starch blue |

One substance can have two n-factors: $\mathrm{H_2C_2O_4}$ has $2$ and $2$, $\mathrm{NaHC_2O_4}$ has $1$ as an acid and $2$ as a reducing agent.

**Why warm the oxalate?** Permanganate and oxalate are slow at first, although the voltage is large. So warm the flask to about $60$ °C. After the first drops it gets faster by itself: the $\mathrm{Mn^{2+}}$ that forms is a **catalyst**.

</details>

> 🟡 **Key idea:** mmol of electrons is the currency. Everything is exchanged into it.

> 🟢 **Tip:** $\mathrm{KMnO_4}$ is its own indicator: the first pink that stays.

> 🔴 **Careful:** Use sulphuric acid, not HCl: permanganate would also oxidise $\mathrm{Cl^-}$.



### ✋ Your turn

$25$ mL of $0.1$ M $\mathrm{Fe^{2+}}$. How many mL of $0.02$ M $\mathrm{KMnO_4}$ in acid?

<details><summary>💡 Hint</summary>

$2.5$ mmol electrons.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{2.5}{5\cdot0.02}=\mathbf{25}$ **mL**.

</details>

### 🎓 Exam level

$0.50$ g of an ore with $\mathrm{MnO_2}$ ($87$ g/mol) are boiled with $50$ mL of $0.10$ M oxalic acid. The rest needs $16$ mL of $0.050$ M $\mathrm{KMnO_4}$. How many per cent $\mathrm{MnO_2}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Electrons: given $2\cdot5$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Given:** $10$ mmol. **Taken by $\mathrm{KMnO_4}$:** $16\cdot0.05\cdot5=4$ mmol.

**By $\mathrm{MnO_2}$:** $6$ mmol, so $3$ mmol $=0.261$ g: $\mathbf{52\thinspace\%}$.

**🔍 Test.** Without ore $40$ mL would be needed. $16$ is less. Right.

</details>

🎯 **More of this kind:** [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [A12](./02-solved-numericals.md#a12) · [A13](./02-solved-numericals.md#a13) · [P23](./03-practice.md#p23) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** So far we believed that the reactions run. Who decides that?

---

<a id="8-the-ladder-of-potentials"></a>
## 🤿 7. The ladder

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** takers and givers.<br>
**The next question:** who can take electrons from whom?

<img src="./assets/deep/depth7.webp" width="600" alt="7. Standard potentials">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Every pair, like $\mathrm{Fe^{3+}/Fe^{2+}}$, has a **potential** $E^\circ$: how strongly it pulls electrons. $\mathrm{H^+/H_2}$ is set to $0$.

**Step 2.** Write the pairs as a ladder, strongest pull on top.

**Step 3.** The **upper left** partner takes electrons from the **lower right** one.

**Step 4.** Voltage: $E^\circ_{cell}=E^\circ(\text{taker})-E^\circ(\text{giver})$.

**Step 5.** Positive: it runs by itself.

**⭐ Result.** down and to the right: this diagonal always runs

**📎 Also useful.**

| Oxidised form | Reduced form | $E^\circ$ in V |
|---|---|---|
| $\mathrm{MnO_4^-}$ | $\mathrm{Mn^{2+}}$ | $1.51$ |
| $\mathrm{Cl_2}$ | $\mathrm{Cl^-}$ | $1.36$ |
| $\mathrm{Fe^{3+}}$ | $\mathrm{Fe^{2+}}$ | $0.77$ |
| $\mathrm{I_2}$ | $\mathrm{I^-}$ | $0.54$ |
| $\mathrm{Cu^{2+}}$ | Cu | $0.34$ |
| $\mathrm{H^+}$ | $\mathrm{H_2}$ | $0$ |
| $\mathrm{Fe^{2+}}$ | Fe | $-0.44$ |

- Iron in acid gives $\mathrm{Fe^{2+}}$, not $\mathrm{Fe^{3+}}$: $\mathrm{H^+}$ is below $0.77$.
- $\mathrm{Fe^{3+}}$ dissolves copper: used for circuit boards.
- $\mathrm{FeI_3}$ does not exist in water.
- **Zinc coat:** zinc stands lower and gives first. So it protects iron even if it is scratched.

</details>

> 🟡 **Key idea:** High $E^\circ$: strong taker. Low $E^\circ$: strong giver (Li, K, Na, Mg …).

> 🟢 **Tip:** A middle form disproportionates if its upper step is more positive than its lower one.

> 🔴 **Careful:** $E^\circ$ tells **whether** a reaction can run, never **how fast**.



### ✋ Your turn

Does $\mathrm{Fe^{3+}}$ oxidise $\mathrm{I^-}$? And $\mathrm{Br^-}$ ($1.07$)?

<details><summary>💡 Hint</summary>

$0.77$.

</details>

<details><summary>✅ Answer</summary>

Iodide **yes** ($0.23$ V), bromide **no**.

</details>

### 🎓 Exam level

$\mathrm{Cu^{2+}/Cu^+}$: $0.15$ V, $\mathrm{Cu^+/Cu}$: $0.52$ V. Can $\mathrm{Cu^+}$ live in water? Find $K$ of $\mathrm{2Cu^+\to Cu^{2+}+Cu}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\log K=\frac{nE}{0.059}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$E=0.52-0.15=+0.37$ V: it **disproportionates**.

$\log K=\dfrac{0.37}{0.059}=6.3$: $K\approx\mathbf{2\cdot10^6}$.

**🔍 Test.** $\mathrm{CuSO_4}$ is blue and common, $\mathrm{Cu_2SO_4}$ falls apart in water. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [A14](./02-solved-numericals.md#a14) · [P29](./03-practice.md#p29) · [P43](./03-practice.md#p43) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** If the electrons must fall anyway, let them work on the way.

---

<a id="through-the-wire"></a>
## 🤿 8. The detour that gives light

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** zinc gives to copper ions.<br>
**The next question:** how do you turn that into a battery?

🎬 Giver and taker stand in two glasses. The electrons must use the wire, and light the lamp.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The electrons take the wire">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Galvanic cell">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Separate the two halves. Now the electrons can only go through a wire.

**Step 2.** **Minus pole:** where electrons are given (oxidation, anode). **Plus pole:** where they are taken (reduction, cathode).

**Step 3.** A **salt bridge** lets ions pass, so that both glasses stay neutral.

**Step 4.** Voltage $E^\circ_{cell}=0.34-(-0.76)=1.10$ V.

**Step 5.** Work: $\Delta G^\circ=-nFE^\circ$.

**⭐ Result.** $$\Delta G^\circ=-nFE^\circ\qquad\log K=\frac{nE^\circ}{0.059}$$

**📎 Also useful.**

- Short form: $\mathrm{Zn|Zn^{2+}||Cu^{2+}|Cu}$. Left the giver.
- $E^\circ$ is **never multiplied** when you double an equation: voltage is energy **per charge**.
- **Adding half steps:** add $nE^\circ$, not $E^\circ$. $\mathrm{Fe^{3+}\to Fe}$: $\frac{1\cdot0.77+2\cdot(-0.44)}3=-0.04$ V.
- More in Class 12: Electrochemistry.

</details>

> 🟡 **Key idea:** Voltage: height of the fall. Current: how many fall per second.

> 🟢 **Tip:** **An Ox, Red Cat:** anode oxidation, reduction cathode.

> 🔴 **Careful:** Without the bridge the current stops at once.



### ✋ Your turn

Voltage of a cell from $\mathrm{Zn}$ ($-0.76$) and $\mathrm{Ag^+/Ag}$ ($+0.80$)?

<details><summary>💡 Hint</summary>

Taker minus giver.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1.56}$ **V**.

</details>

### 🎓 Exam level

Find $\Delta G^\circ$ and $K$ for $\mathrm{Zn+Cu^{2+}\to Zn^{2+}+Cu}$ ($1.10$ V).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$n=2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\Delta G^\circ=-2\cdot96\thinspace500\cdot1.10=\mathbf{-212}$ **kJ/mol**.

$\log K=\dfrac{2.20}{0.059}=37$: $K\approx\mathbf{10^{37}}$.

**🔍 Test.** Practically all copper falls out. In the glass the blue colour really disappears. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [P29](./03-practice.md#p29)

⬇️ **Why go deeper?** The largest redox reaction of all was done by tiny bacteria.

---

<a id="9-redox-in-space"></a>
## 🤿 9. Red planets and blue ones

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** iron $+2$ and $+3$, oxygen $0$ and $-2$.<br>
**The next question:** why is Mars red, and where does our oxygen come from?

🎬 Bubbles of oxygen meet dissolved iron. Red iron(III) sinks to the ground.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: How the sea got red stones">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Redox on Earth and Mars">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The first oceans held much dissolved $\mathrm{Fe^{2+}}$. The air had no $\mathrm{O_2}$.

**Step 2.** Bacteria learned to split water with light: $\mathrm{O_2}$ came out.

**Step 3.** It oxidised the iron. $\mathrm{Fe(OH)_3}$ sank: these red bands are mined today as iron ore.

**Step 4.** Only when the iron was used up did $\mathrm{O_2}$ stay in the air.

**Step 5.** **Mars:** its dust is full of iron(III) oxide.

**⭐ Result.** $$\mathrm{4Fe^{2+}+O_2+10H_2O\to4Fe(OH)_3+8H^+}$$

**📎 Also useful.**

- In $2008$ the probe Phoenix found **perchlorate**, $\mathrm{ClO_4^-}$, in the soil of Mars: Cl in its highest oxidation number.
- **A sign of life?** $\mathrm{O_2}$ and $\mathrm{CH_4}$ react with each other. If both are seen in the air of a far planet, something must make them all the time.
- **Rocket fuel:** oxidising agent and reducing agent fly together, because there is no air: $\mathrm{2H_2+O_2\to2H_2O}$.
- **Breathing** is the slow fire: sugar gives electrons, oxygen takes them.

</details>

> 🟡 **Key idea:** Oxygen in the air is not normal. Something must make it again and again.

> 🔵 **Note:** If all green plants stopped, the oxygen would slowly disappear into rocks, within some million years.



### ✋ Your turn

Oxidation number of Cl in $\mathrm{ClO_4^-}$?

<details><summary>💡 Hint</summary>

$x-8=-1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{+7}$.

</details>

### 🎓 Exam level

A rocket burns hydrogen with oxygen. In which mass ratio must they fly, so that nothing is left? How many moles of electrons does $1$ kg of the mixture move?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$2$ electrons per $\mathrm{H_2}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Ratio:** $2\cdot2=4$ g to $32$ g: $\mathbf{1:8}$.

**$1$ kg:** $111$ g $\mathrm{H_2}$ $=55.6$ mol, $\mathbf{111}$ **mol** electrons.

**🔍 Test.** $889$ g oxygen $=27.8$ mol, times $4$ electrons $=111$. Right.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9) · [P40](./03-practice.md#p40)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The book of electrons | 1, 2, 3 | Numbers up, numbers down, and both sums are equal. |
| Counting | 4, 5, 6 | Electrons are the currency for equations and titrations. |
| The fall | 7, 8, 9 | Who stands higher on the ladder takes, and a wire makes the fall useful. |

### 🏁 The last dive

$1.44$ g of iron(II) oxalate $\mathrm{FeC_2O_4}$ ($144$ g/mol) are dissolved in sulphuric acid. (a) Find all oxidation numbers and the n-factor. (b) Balance the reaction with $\mathrm{MnO_4^-}$. (c) How many mL of $0.10$ M $\mathrm{KMnO_4}$ are needed? (d) $E^\circ$: $\mathrm{MnO_4^-}$ $1.51$, $\mathrm{Fe^{3+}}$ $0.77$, $\mathrm{CO_2/H_2C_2O_4}$ $-0.49$ V. Who is oxidised first, if there is too little $\mathrm{KMnO_4}$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Sum rule (depth 2), all atoms (depth 5).
2. Cross, charge, water (depth 4).
3. mmol of electrons (depth 6).
4. Ladder (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Fe $+2$, C $+3$, O $-2$. To $+3$ and $+4$: n $=1+2=\mathbf3$.

**(b)** Cross $5$ and $3$: $\mathbf{5FeC_2O_4+3MnO_4^-+24H^+\to5Fe^{3+}+10CO_2+3Mn^{2+}+12H_2O}$.
Charge: $-3+24=21$, $15+6=21$. ✓ Oxygen: $20+12=32$, $20+12=32$. ✓

**(c)** $10$ mmol, $30$ mmol electrons: $\dfrac{30}{5\cdot0.10}=\mathbf{60}$ **mL**.

**(d)** Oxalate has the lower potential, so by the ladder it would give first. But it is **slow**. In the cold flask $\mathrm{Fe^{2+}}$ is oxidised first. That is why you warm it.

**🔍 Does it make sense?** $E^\circ$ says whether, not how fast. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The rusty pirate ship](https://namansinghpatel.github.io/JEE-Forge/play/redox.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Charge** equal on both sides.
- **Oxygen** equal on both sides, without having been used.
- **Oxidation number** inside the limits: group number and group number $-8$.
- **Electrons.** Given $=$ taken.
- **Medium.** $\mathrm{H^+}$ only in acid, $\mathrm{OH^-}$ only in base.

</details>

> 🟢 **Tip:** Learn four n-factors: $\mathrm{KMnO_4}$ $5$, $\mathrm{K_2Cr_2O_7}$ $6$, oxalic acid $2$, thiosulphate $1$. They carry most titrations.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **The oxidising agent** is **reduced**.
> - [ ] **O** is $-1$ in peroxides, $+2$ in $\mathrm{OF_2}$.
> - [ ] **H** is $-1$ in metal hydrides.
> - [ ] **Oxalate** has **two** C.
> - [ ] **$\mathrm{FeC_2O_4}$:** three electrons.
> - [ ] **Base:** no $\mathrm{H^+}$ in the answer.
> - [ ] **$\mathrm{KMnO_4}$:** ask for the medium before you take $5$.
> - [ ] **Thiosulphate with $\mathrm{I_2}$:** n-factor $1$.
> - [ ] **$E^\circ$** is never multiplied.
> - [ ] **Chromate to dichromate** is no redox reaction.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
