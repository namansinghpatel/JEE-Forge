# Haloalkanes and Haloarenes — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> R: alkyl group, Ar: ring, X: halogen, $\mathrm{Nu^-}$: nucleophile.

> 🎮 **Play the chapter:** [The train station of the molecules](https://namansinghpatel.github.io/JEE-Forge/play/haloalkanes-haloarenes.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [A weak spot on carbon](#1-a-plan-for-every-question)
2. [How to put a halogen on](#making-halides)
3. [SN2: the umbrella turns over](#sn2)
4. [SN1: first alone, then flat](#4-how-do-we-know-that-sn1-has)
5. [Which way?](#2-strong-base-strong-nucleophi)
6. [Elimination: two leave, one bond more](#elimination)
7. [New bonds: cyanide and Grignard](#5-from-one-carbon-to-the-next)
8. [The lazy ring](#lazy-ring)
9. [Several halogens, the ozone layer, and the stars](#6-ozone)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. A weak spot on carbon

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** electronegativity: halogens pull.<br>
**The next question:** what does a halogen change in an alkane?

🎬 From F to I the bond gets longer and weaker. Iodine hangs loosely and goes first.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Long bond, weak bond">

<img src="./assets/deep/depth1.webp" width="600" alt="1. The C–X bond and classes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** X pulls electrons: carbon becomes $\delta+$: **nucleophiles** come.

**Step 2.** Bond strength: C–F $452$, C–Cl $351$, C–Br $293$, C–I $234$ kJ/mol. So R–I reacts fastest.

**Step 3.** **Class:** count the C neighbours of the carbon with X: $1^\circ$, $2^\circ$, $3^\circ$.

**Step 4.** **Allylic, benzylic:** X on the carbon **next to** C=C or ring: very lively.

**Step 5.** **Vinylic, aryl:** X **on** C=C or ring: lazy.

**⭐ Result.** fast: R–I $\gt$ R–Br $\gt$ R–Cl $\gg$ R–F

**📎 Also useful.**

**A plan for every question of this chapter**

| You see | Think |
|---|---|
| $\mathrm{CH_3X}$, $1^\circ$, strong nucleophile | SN2, inversion |
| $3^\circ$, water or alcohol | SN1, racemic, maybe a shift |
| $3^\circ$ with strong base | E2 |
| alc. KOH, heat | alkene, Saytzeff |
| tert-butoxide | alkene at the end |
| $\mathrm{NaNH_2}$ and Ar–X | benzyne |
| Mg, ether | Grignard, look for acid H |
| X on C=C or ring | no SN |

- Dipole: $\mathrm{CH_3Cl}$ ($1.86$ D) beats $\mathrm{CH_3F}$ ($1.85$): smaller charge, longer bond.
- Two X on one C: geminal, on neighbours: vicinal.

</details>

> 🟡 **Key idea:** $\delta+$ on carbon: everything in this chapter begins here.

> 🟢 **Tip:** First write the class of the halide. Half of the question is then answered.

> 🔴 **Careful:** **Next to** C=C is fast, **on** C=C is dead.



### ✋ Your turn

Class of 1-bromo-1-phenylethane?

<details><summary>💡 Hint</summary>

Where is Br?

</details>

<details><summary>✅ Answer</summary>

**Benzylic** (and $2^\circ$).

</details>

### 🎓 Exam level

How many structural isomers has $\mathrm{C_4H_9Br}$? Which is $3^\circ$, which is chiral?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Chains first.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Four:** 1-bromobutane, **2-bromobutane (chiral)**, 1-bromo-2-methylpropane, **2-bromo-2-methylpropane ($3^\circ$)**.

**🔍 Test.** $2$ chains, each with $2$ kinds of H: $4$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B15](./02-solved-numericals.md#b15) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P17](./03-practice.md#p17) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** Where do haloalkanes come from?

---

<a id="making-halides"></a>
## 🤿 2. How to put a halogen on

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** alkenes and alcohols.<br>
**The next question:** which way gives one clean product?

🎬 With thionyl chloride both partners fly away as gases. Only R–Cl stays.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The clean way">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Preparation and properties">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** From R–OH: HX ($3^\circ\gt2^\circ\gt1^\circ$; for HCl with ZnCl$_2$), PCl$_5$, or best $\mathrm{SOCl_2}$.

**Step 2.** From alkenes: HX after **Markovnikov**. HBr **with peroxide**: the other way round.

**Step 3.** From alkanes with light: mixtures. Br$_2$ is choosy ($3^\circ$), Cl$_2$ is not.

**Step 4.** NBS with light: Br next to C=C.

**Step 5.** Swap: NaI in acetone (**Finkelstein**), AgF or SbF$_3$ (**Swarts**).

**⭐ Result.** best for R–Cl: $\mathrm{SOCl_2}$; $\quad$ for R–I: NaI, acetone; $\quad$ for R–F: AgF

**📎 Also useful.**

- **Boiling:** R–I $\gt$ R–Br $\gt$ R–Cl $\gt$ R–F; more branches: lower: $102$, $91$, $73$ °C for 1-bromobutane, 2-bromobutane, 2-bromo-2-methylpropane.
- **Melting:** the **para** isomer is highest: it fits best into the crystal.
- Hardly soluble in water; Br and I compounds sink.
- $\mathrm{SOCl_2}$ alone keeps the hand (**retention**), with pyridine it turns it (**inversion**).
- Number of monochloro products = number of different kinds of H.

</details>

> 🟡 **Key idea:** A good method leaves only gases or a solid that falls out.

> 🟢 **Tip:** Finkelstein works because NaCl and NaBr do not dissolve in acetone.

> 🔴 **Careful:** Peroxide effect: **only HBr**, never HCl or HI.



### ✋ Your turn

But-1-ene with HBr, with and without peroxide?

<details><summary>💡 Hint</summary>

Where does Br go?

</details>

<details><summary>✅ Answer</summary>

With: **1-bromobutane**. Without: **2-bromobutane**.

</details>

### 🎓 Exam level

Chlorine and light on 2-methylbutane. How many monochloro products (without mirror images)? Share of each if the speeds for $1^\circ:2^\circ:3^\circ$ are $1:3.8:5$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Kinds of H: $6,3,2,1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Four.** $6\cdot1=6$, $3\cdot1=3$, $2\cdot3.8=7.6$, $1\cdot5=5$; sum $21.6$: $\mathbf{28,\ 14,\ 35,\ 23\%}$.

**🔍 Test.** $28+14+35+23=100$. A messy mixture: no good method. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M7](./02-solved-numericals.md#m7) · [M9](./02-solved-numericals.md#m9) · [M15](./02-solved-numericals.md#m15) · [A10](./02-solved-numericals.md#a10) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P8](./03-practice.md#p8) · [P16](./03-practice.md#p16) · [P19](./03-practice.md#p19) · [P21](./03-practice.md#p21) · [JA7](./06-iit-jee.md#ja7) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Now somebody comes for the $\delta+$ carbon.

---

<a id="sn2"></a>
## 🤿 3. SN2: the umbrella turns over

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** nucleophile: brings a pair.<br>
**The next question:** how does a nucleophile push out the halogen?

🎬 The newcomer arrives from the back. The three groups turn over like an umbrella in the wind.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The umbrella turns over">

<img src="./assets/deep/depth3.webp" width="600" alt="3. SN2 mechanism">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Attack from the **back**, X leaves at the **same** time: one step, one hill.

**Step 2.** Two partners meet: rate $=k[\mathrm{RX}][\mathrm{Nu^-}]$.

**Step 3.** The three groups turn over: **inversion**.

**Step 4.** A crowd at the back is in the way: $\mathrm{CH_3X\gt1^\circ\gt2^\circ\gg3^\circ}$.

**Step 5.** Neopentyl: $1^\circ$, but with a fat neighbour: nearly no SN2.

**⭐ Result.** rate $=k[\mathrm{RX}][\mathrm{Nu^-}]$, $\quad$ inversion

**📎 Also useful.**

- No cation, so **no shifts**.
- Very fast: $\mathrm{C_6H_5COCH_2X}$, allylic, benzylic.
- Twice inversion = retention: e.g. first I⁻, then OH⁻.

</details>

> 🟡 **Key idea:** One step: everything happens at once, nothing in between.

> 🟢 **Tip:** Both concentrations doubled: rate four times as large.

> 🔴 **Careful:** Inversion need not mean R becomes S: look at the priorities.



### ✋ Your turn

[RX] doubled, [Nu⁻] tripled: rate?

<details><summary>💡 Hint</summary>

Multiply.

</details>

<details><summary>✅ Answer</summary>

$\mathbf6$ **times**.

</details>

### 🎓 Exam level

(R)-2-bromobutane with NaI in acetone, then (the product) with $\mathrm{NaSCH_3}$. Configuration at the end, compared with the start? Which is faster with $\mathrm{CN^-}$: 1-bromopropane or 1-bromo-2,2-dimethylpropane?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Count the umbrellas.

</details>

<details><summary>✅ <b>Solution</b></summary>

Two inversions: the new group stands **where Br was**: retention over all.

**1-bromopropane** (neopentyl is blocked, about $10^5$ times slower).

**🔍 Test.** Both are primary; the crowd sits one carbon further. Right.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [P9](./03-practice.md#p9) · [P23](./03-practice.md#p23) · [P31](./03-practice.md#p31) · [P40](./03-practice.md#p40) · [JM4](./06-iit-jee.md#jm4) · [JM5](./06-iit-jee.md#jm5) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** With a $3^\circ$ carbon nobody gets in from the back. Yet it reacts at once. How?

---

<a id="4-how-do-we-know-that-sn1-has"></a>
## 🤿 4. SN1: first alone, then flat

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** carbocations: $3^\circ\gt2^\circ\gt1^\circ$.<br>
**The next question:** what if the halogen leaves before anybody comes?

🎬 X goes alone. The carbon becomes flat, and the newcomer may come from the left or from the right.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: First alone, then flat">

<img src="./assets/deep/depth4.webp" width="600" alt="4. SN1 mechanism">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Slow:** X⁻ leaves, a flat **carbocation** stays. **Fast:** the nucleophile comes.

**Step 2.** Only RX in the slow step: rate $=k[\mathrm{RX}]$.

**Step 3.** From both sides: one chiral carbon becomes nearly **racemic**.

**Step 4.** Stable cation, fast: benzylic, allylic, $3^\circ\gt2^\circ\gt1^\circ$.

**Step 5.** The cation may **rearrange** first: H⁻ or $\mathrm{CH_3^-}$ jumps over, small rings grow.

**⭐ Result.** rate $=k[\mathrm{RX}]$, $\quad$ nearly racemic

**📎 Also useful.**

**How do we know that there is a cation?**

- the rate does not care about the nucleophile
- shifts, like in Class 11 with alkenes
- the optical activity is (nearly) lost
- with $\mathrm{SbF_5}$ one can even see the cation in an NMR spectrum

The leaving X⁻ often still covers the front for a moment. So there is a bit more inversion than retention.

- Order: $\mathrm{(C_6H_5)_3CX\gt(C_6H_5)_2CHX}$ $\mathrm{\gt C_6H_5CH_2X\approx3^\circ\gt2^\circ}$.
- Alcoholic $\mathrm{AgNO_3}$: benzylic, allylic, $3^\circ$: solid at once; $1^\circ$: on warming; aryl, vinylic: never.
- Neopentyl bromide with water: 2-methylbutan-2-ol.
- X at the bridge of a bicycle: neither SN1 nor SN2.

</details>

> 🟡 **Key idea:** The cation is the lake in the middle: what happens there decides the product.

> 🟢 **Tip:** $2^\circ$ cation next to a branched carbon? Draw the shift at once.

> 🔴 **Careful:** Shifts: only with a cation. Never in SN2 or E2.



### ✋ Your turn

[RX] doubled, [Nu⁻] tripled, SN1: rate?

<details><summary>💡 Hint</summary>

Only RX.

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$ **times**.

</details>

### 🎓 Exam level

An SN1 product shows $20\%$ of the optical activity of the pure inverted form. How many percent are inverted, how many retained? And which alcohol comes from 2-bromo-3-methylbutane with water?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Racemic part + rest. Then shift.

</details>

<details><summary>✅ <b>Solution</b></summary>

$80\%$ racemic ($40+40$) and $20\%$ inverted: $\mathbf{60\%}$ inverted, $\mathbf{40\%}$ retained.

H⁻ jumps: $3^\circ$ cation: **2-methylbutan-2-ol**.

**🔍 Test.** $60-40=20$. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M10](./02-solved-numericals.md#m10) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A13](./02-solved-numericals.md#a13) · [A15](./02-solved-numericals.md#a15) · [P10](./03-practice.md#p10) · [P24](./03-practice.md#p24) · [P32](./03-practice.md#p32) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [P44](./03-practice.md#p44)

⬇️ **Why go deeper?** Two ways. Who decides which one is taken?

---

<a id="2-strong-base-strong-nucleophi"></a>
## 🤿 5. Which way?

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** SN1 and SN2.<br>
**The next question:** carbon, nucleophile, solvent, leaving group: what counts for what?

🎬 Blue falls with the crowd, red rises with the cation. In between, at $2^\circ$, the solvent decides.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Crowd or cation">

<img src="./assets/deep/depth5.webp" width="600" alt="5. SN1 or SN2">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Carbon:** $\mathrm{CH_3}$, $1^\circ$: SN2. $3^\circ$: SN1. $2^\circ$: both. Benzylic, allylic: fast in both.

**Step 2.** **Nucleophile:** strong ($\mathrm{CN^-}$, $\mathrm{I^-}$, $\mathrm{RS^-}$): SN2. Weak ($\mathrm{H_2O}$, ROH): SN1.

**Step 3.** **Solvent:** water, alcohol (protic) hold both ions: SN1. Acetone, DMSO (aprotic) leave the anion naked: SN2.

**Step 4.** **Leaving group:** for both $\mathrm{I^-\gt Br^-\gt Cl^-\gg F^-}$.

**Step 5.** **Base** takes H⁺, **nucleophile** takes carbon.

**⭐ Result.** small carbon, strong Nu⁻: SN2; $\quad$ stable cation, water: SN1

**📎 Also useful.**

**Strong base, strong nucleophile:** mostly both go together, but:

- down a group: better nucleophile, weaker base: in water $\mathrm{I^-\gt Br^-\gt Cl^-\gt F^-}$ (small ions hide in a shell of water)
- in DMSO no shell for anions: $\mathrm{F^-\gt Cl^-\gt Br^-\gt I^-}$
- tert-butoxide: strong base, poor nucleophile (too fat)

<a id="3-why-is-iodide-good-at-coming"></a>

**Why is iodide good at coming and good at leaving?** It is large and soft: its electrons reach the carbon early (good nucleophile). As $\mathrm{I^-}$ it is stable, HI is a very strong acid (good leaving group). So a little $\mathrm{I^-}$ speeds up slow SN2 reactions of R–Cl: it comes, makes R–I, and leaves again.

</details>

> 🟡 **Key idea:** Look at the carbon first, then at the nucleophile, last at the solvent.

> 🟢 **Tip:** Good leaving group = anion of a strong acid.

> 🔴 **Careful:** $\mathrm{OH^-}$, $\mathrm{OR^-}$, $\mathrm{NH_2^-}$ do not leave by themselves.



### ✋ Your turn

1-chlorobutane with NaI in acetone: SN1 or SN2?

<details><summary>💡 Hint</summary>

Three hints.

</details>

<details><summary>✅ Answer</summary>

**SN2**.

</details>

### 🎓 Exam level

SN1 or SN2? (a) $\mathrm{C_6H_5CH_2Cl}$ in water, (b) $\mathrm{C_6H_5CH_2Cl}$ with KCN in DMSO, (c) tert-butyl chloride in ethanol. Which reacts faster when the nucleophile is doubled?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Solvent and nucleophile.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** SN1, **(b)** SN2, **(c)** SN1. Only **(b)**.

**🔍 Test.** Benzyl can do both, and the conditions choose. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [A1](./02-solved-numericals.md#a1) · [P11](./03-practice.md#p11) · [P22](./03-practice.md#p22) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JA1](./06-iit-jee.md#ja1) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** A strong base may not want the carbon at all, but an H.

---

<a id="elimination"></a>
## 🤿 6. Elimination: two leave, one bond more

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** base takes H⁺.<br>
**The next question:** when do you get an alkene, and which one?

🎬 The base takes H above, Br leaves below. Between the two carbons a double bond grows.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: H and X leave on opposite sides">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Elimination">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** H goes from the **β** carbon, X from the α carbon: alkene.

**Step 2.** **E2:** strong base, one step, H and X on **opposite** sides (anti). **E1:** over the cation.

**Step 3.** **Saytzeff:** the alkene with more groups at C=C is the main product.

**Step 4.** A **fat** base (tert-butoxide) takes the easy H at the end: the other alkene (**Hofmann**).

**Step 5.** Elimination wins: $3^\circ$, strong or fat base, alcohol as solvent, heat.

**⭐ Result.** alc. KOH, heat: $\mathrm{R{-}CH_2{-}CHX{-}R\to R{-}CH{=}CH{-}R}$

**📎 Also useful.**

| Wins | When |
|---|---|
| substitution | $1^\circ$, water, low temperature, small nucleophile |
| elimination | $3^\circ$, strong or bulky base, alcohol, heat |

- 2-bromobutane: but-2-ene about $80\%$, but-1-ene $20\%$; 1-bromobutane only but-1-ene.
- **Ring:** H and X both axial: trans-1-bromo-2-methylcyclohexane gives only 3-methylcyclohexene.
- meso-2,3-dibromobutane with $\mathrm{I^-}$: trans-but-2-ene; the (R,R) or (S,S) form: cis.
- Two X on neighbours or on one C with $\mathrm{NaNH_2}$: alkyne.

</details>

> 🟡 **Key idea:** aqueous KOH: alcohol. alcoholic KOH: alkene.

> 🟢 **Tip:** Mark all β carbons: each different one gives an alkene. Then check cis and trans.

> 🔴 **Careful:** No β-H, no alkene: $\mathrm{C_6H_5CH_2Br}$, $\mathrm{(CH_3)_3CCH_2Br}$.



### ✋ Your turn

Main alkene from 2-bromo-2-methylbutane and alc. KOH?

<details><summary>💡 Hint</summary>

More groups.

</details>

<details><summary>✅ Answer</summary>

**2-methylbut-2-ene**.

</details>

### 🎓 Exam level

2-bromopentane and alcoholic KOH: how many alkenes (with cis, trans)? Which is the main one? And with tert-butoxide? How does the rate change if the base is doubled?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two β carbons.

</details>

<details><summary>✅ <b>Solution</b></summary>

Pent-1-ene, cis- and **trans-pent-2-ene**: **3**. With tert-butoxide mostly **pent-1-ene**. Rate **doubles** (E2).

**🔍 Test.** Trans is more stable than cis: less crowd. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [M5](./02-solved-numericals.md#m5) · [M12](./02-solved-numericals.md#m12) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P7](./03-practice.md#p7) · [P12](./03-practice.md#p12) · [P18](./03-practice.md#p18) · [P26](./03-practice.md#p26) · [P35](./03-practice.md#p35) · [P41](./03-practice.md#p41) · [P43](./03-practice.md#p43) · [JM1](./06-iit-jee.md#jm1)

⬇️ **Why go deeper?** So far carbon was $\delta+$. Can one turn the charge round?

---

<a id="5-from-one-carbon-to-the-next"></a>
## 🤿 7. New bonds: cyanide and Grignard

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** nucleophiles attack $\delta+$ carbon.<br>
**The next question:** how do you build longer chains?

🎬 Left carbon is plus, right it is minus. With magnesium the prey becomes the hunter.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Magnesium turns the charge">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Nucleophiles and metals">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **KCN:** attack with C: R–CN, one carbon more. **AgCN** is covalent: attack with N: R–NC.

**Step 2.** $\mathrm{KNO_2}$: R–O–N=O (nitrite). $\mathrm{AgNO_2}$: $\mathrm{R{-}NO_2}$.

**Step 3.** **Grignard:** $\mathrm{RX+Mg\to RMgX}$ in dry ether: carbon is now $\delta-$: attacks C=O.

**Step 4.** It is also a strong base: with any O–H, N–H, S–H you get only R–H.

**Step 5.** **Wurtz:** $\mathrm{2RX+2Na\to R{-}R}$. Wurtz–Fittig: ArX + RX. Fittig: 2 ArX.

**⭐ Result.** $\mathrm{R{-}X}\ (\delta+)\ \xrightarrow{\mathrm{Mg}}\ \mathrm{R{-}MgX}\ (\delta-)$

**📎 Also useful.**

| Aim | Way |
|---|---|
| one C more | R–X + KCN, then acid or $\mathrm{LiAlH_4}$ |
| one C more, alcohol | RMgX + HCHO |
| double | Wurtz |
| X from C1 to C2 | alc. KOH, then HBr |
| X from C2 to C1 | alc. KOH, then HBr with peroxide |
| R–Br to R–F | AgF |

- $\mathrm{R'ONa}$: ether (Williamson); $\mathrm{NH_3}$: amines; $\mathrm{R'COOAg}$: ester; $\mathrm{LiAlH_4}$: R–H.
- $\mathrm{RMgX+D_2O\to R{-}D}$: marks the place where X was.
- Count acid H: each gives one $\mathrm{CH_4}$ with $\mathrm{CH_3MgI}$ ($22.4$ L/mol at STP).

</details>

> 🟡 **Key idea:** K⁺: ionic: the better atom (C, O) attacks. Ag⁺: covalent: the other one (N).

> 🟢 **Tip:** Count the carbons of start and goal before you choose the way.

> 🔴 **Careful:** Everything dry. Even the OH of the same molecule kills the Grignard.



### ✋ Your turn

1-bromopropane to butan-1-amine?

<details><summary>💡 Hint</summary>

One C more.

</details>

<details><summary>✅ Answer</summary>

KCN, then $\mathrm{LiAlH_4}$.

</details>

### 🎓 Exam level

(a) $0.37$ g of a compound ($M=74$) give $112$ mL of methane (STP) with $\mathrm{CH_3MgI}$. Acid H per molecule? (b) 1-bromobutane to 2-bromobutane?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Moles. Then over the alkene.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $0.005$ mol and $0.005$ mol: **one** (e.g. butan-1-ol, $\mathrm{C_4H_{10}O}$).

**(b)** alc. KOH: but-1-ene; HBr (no peroxide): 2-bromobutane.

**🔍 Test.** $4\cdot12+10+16=74$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B11](./02-solved-numericals.md#b11) · [M6](./02-solved-numericals.md#m6) · [M8](./02-solved-numericals.md#m8) · [M13](./02-solved-numericals.md#m13) · [A14](./02-solved-numericals.md#a14) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P25](./03-practice.md#p25) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P36](./03-practice.md#p36) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JM10](./06-iit-jee.md#jm10) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** All this was with R–X. Why does Ar–X refuse?

---

<a id="lazy-ring"></a>
## 🤿 8. The lazy ring

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** resonance in the ring.<br>
**The next question:** why does chlorobenzene not react like chloroethane, and how do you force it?

🎬 Left the chlorine pushes a pair into the ring. Right the nitro group pulls it out below: now OH⁻ gets in.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The lazy ring and its helpers">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Haloarenes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** C–X is half a **double bond** (pair of X in the ring), $sp^2$ carbon holds tighter, no attack from the back, no phenyl cation.

**Step 2.** So only by force: NaOH, $623$ K, $300$ atm: phenol (Dow).

**Step 3.** $\mathrm{NO_2}$ in **ortho** or **para** helps much (takes the minus), in meta hardly.

**Step 4.** **Benzyne:** $\mathrm{NaNH_2}$ takes the H beside X, X leaves, $\mathrm{NH_2^-}$ adds to either end.

**Step 5.** **Electrophiles:** slower than benzene ($-I$), but to **ortho and para** ($+R$).

**⭐ Result.** more $\mathrm{NO_2}$ in ortho/para $\Rightarrow$ easier

**📎 Also useful.**

**Making them:** ring + $\mathrm{X_2}$ with $\mathrm{FeX_3}$, or from the diazonium salt $\mathrm{C_6H_5N_2^+}$ ($\mathrm{NaNO_2}$, HCl, $0$ to $5$ °C):

| With | Product | Name |
|---|---|---|
| CuCl/HCl, CuBr/HBr | ArCl, ArBr | Sandmeyer |
| Cu powder, HX | the same, less | Gattermann |
| KI | ArI | |
| $\mathrm{HBF_4}$, heat | ArF | Balz–Schiemann |

| Start with $\mathrm{NaNH_2}$ | Products |
|---|---|
| p-chlorotoluene | m- and p-toluidine |
| o-chlorotoluene | o- and m-toluidine |
| m-chlorotoluene | o-, m- and p-toluidine |

- With nitro groups F leaves **best**: $\mathrm{F\gg Cl\approx Br\gt I}$: the attack is the slow step.

</details>

> 🟡 **Key idea:** Halogen on the ring: pulls through the bond, gives through the ring.

> 🟢 **Tip:** Substitution with help: nitro. With force: benzyne. Without: nothing.

> 🔴 **Careful:** Phenol with HCl does **not** give chlorobenzene.



### ✋ Your turn

Fastest with OH⁻: chlorobenzene, 4-nitro-, 2,4-dinitrochlorobenzene?

<details><summary>💡 Hint</summary>

Count helpers.

</details>

<details><summary>✅ Answer</summary>

**2,4-dinitrochlorobenzene**.

</details>

### 🎓 Exam level

(a) Aniline to fluorobenzene? (b) p-Chlorotoluene and $\mathrm{NaNH_2}$: products and reason? (c) Main product of the nitration of chlorobenzene?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Diazonium, benzyne, directing.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathrm{NaNO_2}$/HCl at $0$ °C, then $\mathrm{HBF_4}$, heat. **(b)** Triple bond between C3 and C4 (counted from $\mathrm{CH_3}$): **m- and p-toluidine**. **(c)** **1-chloro-4-nitrobenzene**.

**🔍 Test.** (b) No H at the place of CH$_3$: the ring of five neighbours stays. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M14](./02-solved-numericals.md#m14) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [P20](./03-practice.md#p20) · [P37](./03-practice.md#p37) · [P42](./03-practice.md#p42) · [JM9](./06-iit-jee.md#jm9) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** What happens with these substances outside the flask?

---

<a id="6-ozone"></a>
## 🤿 9. Several halogens, the ozone layer, and the stars

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** C–Cl breaks with UV light.<br>
**The next question:** why did a harmless gas from spray cans nearly destroy our sunshade?

🎬 Cl takes an O from ozone, gives it away again, and starts anew.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: One chlorine, endless ozone">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Polyhalogen compounds and ozone">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** CFCs like $\mathrm{CF_2Cl_2}$ react with nothing down here. So they rise, for years.

**Step 2.** In the height UV light splits off Cl•.

**Step 3.** $\mathrm{Cl^\bullet+O_3\to ClO^\bullet+O_2}$, $\quad\mathrm{ClO^\bullet+O\to Cl^\bullet+O_2}$.

**Step 4.** The Cl atom **comes back**: one atom destroys up to $100\thinspace000$ ozone molecules.

**Step 5.** Since the treaty of Montreal (1987) these gases are forbidden, and the ozone layer is getting better.

**⭐ Result.** sum: $\mathrm{O_3+O\to2O_2}$, $\quad$ Cl is a catalyst

**📎 Also useful.**

| Compound | Remember |
|---|---|
| $\mathrm{CH_2Cl_2}$ | solvent, paint remover |
| $\mathrm{CHCl_3}$ | with air and light: poison gas phosgene $\mathrm{COCl_2}$: dark, full bottles |
| $\mathrm{CHI_3}$ | iodoform, antiseptic: free iodine works |
| $\mathrm{CCl_4}$ | solvent, harms the liver |
| DDT | $\mathrm{(ClC_6H_4)_2CH{-}CCl_3}$, not broken down in nature |

**In the sky**

- **Chloromethane** $\mathrm{CH_3Cl}$ was found in 2017 in the gas around a young double star and at the comet Churyumov–Gerasimenko: haloalkanes form without any life.
- **Viking** heated the soil of Mars in 1976 and found a little $\mathrm{CH_3Cl}$. Probably perchlorate of the soil had burnt organic matter in the oven.

</details>

> 🟡 **Key idea:** What reacts with nothing lives long, and long means far.

> 🟢 **Tip:** Cl consumed in step 1, made in step 2: catalyst.

> 🔴 **Careful:** Ozone up there protects, ozone down here harms the lungs.



### ✋ Your turn

Why a little ethanol in chloroform bottles?

<details><summary>💡 Hint</summary>

It catches the poison.

</details>

<details><summary>✅ Answer</summary>

It turns $\mathrm{COCl_2}$ into harmless diethyl carbonate.

</details>

### 🎓 Exam level

DDT is made from chloral $\mathrm{CCl_3CHO}$ ($147.5$) and two chlorobenzene. $14.75$ g chloral give how much DDT ($354.5$) at $80\%$ yield? Formula?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Moles.

</details>

<details><summary>✅ <b>Solution</b></summary>

$0.1$ mol: $35.45$ g, $80\%$: $\mathbf{28.4}$ **g**. $\mathrm{C_{14}H_9Cl_5}$.

**🔍 Test.** $14\cdot12+9+5\cdot35.5=354.5$. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M11](./02-solved-numericals.md#m11) · [P15](./03-practice.md#p15) · [P30](./03-practice.md#p30)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Plus meets minus | 1, 2, 7 | Carbon is δ+ beside a halogen and δ− beside magnesium. |
| Crowd or cation | 3, 4, 5, 6 | Little crowd: in one step from the back. Stable cation: alone first. Strong base and heat: alkene. |
| The ring and the sky keep what they have | 8, 9 | On the ring X is held; in the height only UV sets it free. |

### 🏁 The last dive

A bromide A, $\mathrm{C_4H_9Br}$, reacts at once with alcoholic $\mathrm{AgNO_3}$. (a) Structure of A? (b) With water: product, mechanism, and what happens to the rate if water gets a little NaOH? (c) With alcoholic KOH: alkene B. How many alkenes are possible? (d) B with HBr and peroxide: C. Is C an isomer of A, and how fast is SN2 with A and C? (e) C with Mg in dry ether, then HCHO, then water: D? (f) What goes wrong if the ether is wet?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Silver likes stable cations (depth 4).
2. $3^\circ$ with water (depth 4).
3. β carbons (depth 6).
4. Anti-Markovnikov (depth 2).
5. Crowd (depth 3).
6. Turned charge (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $3^\circ$: **2-bromo-2-methylpropane**.

**(b)** tert-Butanol, **SN1**: the rate does **not** change (but a little more alkene).

**(c)** Only one: all β-H are alike: **2-methylpropene**.

**(d)** $\mathrm{(CH_3)_2CHCH_2Br}$: an isomer. A: no SN2. C: $1^\circ$, but branched beside it: works, slower than 1-bromobutane.

**(e)** $\mathrm{(CH_3)_2CHCH_2CH_2OH}$: **3-methylbutan-1-ol**.

**(f)** $\mathrm{RMgBr+H_2O}$: only 2-methylpropane.

**🔍 Does it make sense?** $4$ C $+1$ C from HCHO $=5$ C ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The train station of the molecules](https://namansinghpatel.github.io/JEE-Forge/play/haloalkanes-haloarenes.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Class** of the halide?
- **Solvent:** water or alcohol, protic or not?
- **Cation?** Then look for a shift.
- **β-H** there, and anti?
- **Acid H** near the Grignard?

</details>

> 🟢 **Tip:** Count the carbons of start and product. One more: CN or HCHO. Double: Wurtz. Fewer: you made a mistake.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Peroxide effect: only HBr.
> - [ ] Inversion need not mean R to S: look at the priorities.
> - [ ] Neopentyl: $1^\circ$, but nearly no SN2.
> - [ ] Shifts: only with a cation.
> - [ ] AgCN: isocyanide.
> - [ ] Grignard with alcohol, acid, amine: only RH.
> - [ ] Vinylic and allylic are opposites.
> - [ ] Halogen on the ring: slower, but ortho/para.
> - [ ] 1-bromobutane gives only but-1-ene with alc. KOH.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
