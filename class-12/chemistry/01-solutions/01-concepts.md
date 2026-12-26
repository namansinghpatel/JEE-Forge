# Solutions — Concepts

> **Class 12 · Chemistry · Chapter 1** — concentration, Henry's law, Raoult's law, boiling and freezing points, osmotic pressure, van't Hoff factor
> **Prerequisites:** mole concept (Class 11, Ch 1), vapour pressure and equilibrium (Class 11, Ch 6), $K_a$ and degree of ionisation (Ionic Equilibrium)
> **JEE weightage:** High: one or two questions in every JEE Main paper, nearly always numerical (freezing point, osmotic pressure, $i$). In Advanced: vapour composition, graphs, $\alpha$ from $\Delta T_f$.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Ways to say how much](#1-ways-to-say-how-much)
2. [From one unit to the other](#2-from-one-unit-to-the-other)
3. [Gas in a liquid: Henry](#3-gas-in-a-liquid-henry)
4. [Raoult's law](#4-raoult-s-law)
5. [What is in the vapour?](#5-what-is-in-the-vapour)
6. [Ideal or not?](#6-ideal-or-not)
7. [Azeotropes](#7-azeotropes)
8. [Lowering of the vapour pressure](#8-lowering-of-the-vapour-press)
9. [Boiling higher, freezing lower](#9-boiling-higher-freezing-lowe)
10. [Osmosis](#10-osmosis)
11. [Van't Hoff factor](#11-van-t-hoff-factor)

**Advanced (JEE Main & Advanced depth):**

12. [Degree of dissociation from i](#12-degree-of-dissociation-from)
13. [Two solutes, two solutions](#13-two-solutes-two-solutions)
14. [Ice that separates](#14-ice-that-separates)
15. [Where do the constants come from?](#15-where-do-the-constants-come)
16. [Dew point, bubble point](#16-dew-point-bubble-point)
17. [Strong solutions and vapour in a closed box](#17-strong-solutions-and-vapour)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Solutions concept map](./assets/cards/c0.webp)

---

<a id="1-ways-to-say-how-much"></a>
## 1. Ways to say how much

![1. Ways to say how much](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Name | Formula | With temperature |
|---|---|---|
| mass % | $\dfrac{\text{mass of solute}}{\text{mass of solution}}\cdot100$ | constant |
| ppm | the same, times $10^6$ | constant |
| mole fraction | $x_B=\dfrac{n_B}{n_A+n_B}$ | constant |
| molality | $m=\dfrac{n_B}{\text{kg of solvent}}$ | constant |
| molarity | $M=\dfrac{n_B}{\text{litres of solution}}$ | changes |

> [!TIP]
> Everything with a **volume** changes when it gets warm. Everything with masses only does not.

> [!WARNING]
> Molality: kg of **solvent**. Molarity: litre of **solution**.

</details>

---

<a id="2-from-one-unit-to-the-other"></a>
## 2. From one unit to the other

![2. From one unit to the other](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Take $1$ litre of solution. Mass: $1000d$ (density $d$ in g/mL).

$$\boxed{M=\frac{10\cdot d\cdot(\text{mass \%})}{M_B}\qquad m=\frac{1000M}{1000d-M\thinspace M_B}}$$

$$m=\frac{1000\thinspace x_B}{M_A\thinspace x_A}$$

Water: $M_A=18$. In $1$ kg there are $55.5$ mol.

**Mixing:** $M=\dfrac{M_1V_1+M_2V_2}{V_1+V_2}$. **Diluting:** $M_1V_1=M_2V_2$.

> [!TIP]
> Very dilute in water: $m\approx M$, because $1$ L is about $1$ kg.

</details>

---

<a id="3-gas-in-a-liquid-henry"></a>
## 3. Gas in a liquid: Henry

![3. Gas in a liquid: Henry](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{p=K_H\cdot x}$$

$p$ partial pressure of the gas above, $x$ its mole fraction in the liquid.

- **large** $K_H$ = **badly** soluble
- warmer: $K_H$ larger, less gas dissolves (dissolving gives off heat)

| Use | Reason |
|---|---|
| soda bottles | high pressure of $\mathrm{CO_2}$ |
| divers | $\mathrm{N_2}$ under pressure dissolves in blood, helium less |
| climbers | low $p$ of $\mathrm{O_2}$: little in the blood |
| cold water | more $\mathrm{O_2}$: fish prefer it |

> [!WARNING]
> Not for gases that react with water, like HCl or $\mathrm{NH_3}$ in larger amounts.

</details>

---

<a id="4-raoult-s-law"></a>
## 4. Raoult's law

![4. Raoult's law](./assets/cards/c4.webp)

🎬 **Moving picture.** The mixture changes from pure A to pure B. The two shares are added to the total pressure.

![Moving picture: raoult](./assets/anim/raoult.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Each volatile liquid gives its share:
$$\boxed{p_A=x_A\thinspace p_A^\circ\qquad p=x_Ap_A^\circ+x_Bp_B^\circ}$$

$$p=p_A^\circ+(p_B^\circ-p_A^\circ)\thinspace x_B$$

Straight line between the two pure liquids. Raoult is a special case of Henry with $K_H=p^\circ$.

</details>

---

<a id="5-what-is-in-the-vapour"></a>
## 5. What is in the vapour?

![5. What is in the vapour?](./assets/cards/c5.webp)

🎬 **Moving picture.** Evaporate and condense again and again. The staircase leads to the pure, more volatile liquid.

![Moving picture: still](./assets/anim/still.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{y_A=\frac{p_A}p=\frac{x_Ap_A^\circ}p\qquad\frac{y_A}{y_B}=\frac{x_A}{x_B}\cdot\frac{p_A^\circ}{p_B^\circ}}$$

The vapour is **richer in the more volatile** liquid (larger $p^\circ$, lower boiling point).

**Distilling** = evaporate, condense, evaporate again. Each step makes it purer.

> [!TIP]
> $x$: mole fraction in the liquid. $y$: in the vapour. $p^\circ$ always belongs to $x$.

</details>

---

<a id="6-ideal-or-not"></a>
## 6. Ideal or not?

![6. Ideal or not?](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Ideal | Positive deviation | Negative deviation |
|---|---|---|---|
| attraction A–B | like A–A, B–B | **weaker** | **stronger** |
| $p$ | Raoult | larger | smaller |
| $\Delta_{mix}H$ | $0$ | $>0$, gets cold | $\lt0$, gets warm |
| $\Delta_{mix}V$ | $0$ | $>0$ | $\lt0$ |
| examples | benzene + toluene, hexane + heptane | ethanol + water, ethanol + acetone, $\mathrm{CS_2}$ + acetone | **chloroform + acetone**, $\mathrm{HNO_3}$ + water, HCl + water, phenol + aniline |

> [!WARNING]
> Chloroform + acetone is **negative**: a new hydrogen bond $\mathrm{Cl_3C{-}H\cdots O{=}C}$ forms.

</details>

---

<a id="7-azeotropes"></a>
## 7. Azeotropes

![7. Azeotropes](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Mixtures that boil **without changing**: liquid and vapour have the same composition. They cannot be separated by distilling.

| Large deviation | Azeotrope | Example |
|---|---|---|
| positive | minimum boiling | ethanol $95\%$ by volume, water: $78.1$ °C |
| negative | maximum boiling | $\mathrm{HNO_3}$ $68\%$ by mass, water: $120.5$ °C |

> [!TIP]
> High vapour pressure = low boiling point. So **positive** gives a **minimum** boiling point.

</details>

---

<a id="8-lowering-of-the-vapour-press"></a>
## 8. Lowering of the vapour pressure

![8. Lowering of the vapour pressure](./assets/cards/c8.webp)

🎬 **Moving picture.** Solute particles stand at the surface. Fewer molecules of the solvent can leave.

![Moving picture: surface](./assets/anim/surface.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A solute that does not evaporate: only the solvent counts.

$$\boxed{\frac{p^\circ-p}{p^\circ}=x_B\qquad\frac{p^\circ-p}p=\frac{n_B}{n_A}}$$

- the second form is **exact**, too, and quicker to calculate
- only the **number** of particles counts: a **colligative** property

**Colligative:** relative lowering of vapour pressure, $\Delta T_b$, $\Delta T_f$, $\pi$.

</details>

---

<a id="9-boiling-higher-freezing-lowe"></a>
## 9. Boiling higher, freezing lower

![9. Boiling higher, freezing lower](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Delta T_b=K_b\cdot m\qquad\Delta T_f=K_f\cdot m}$$

Molar mass from an experiment ($w$ in g): $M_B=\dfrac{1000\thinspace K_f\thinspace w_B}{\Delta T_f\thinspace w_A}$.

- $K_b$, $K_f$ belong to the **solvent**, not to the solute
- when freezing, **pure** solvent crystallises
- antifreeze in cars, salt on icy roads

</details>

---

<a id="10-osmosis"></a>
## 10. Osmosis

![10. Osmosis](./assets/cards/c10.webp)

🎬 **Moving picture.** Water passes the membrane in both directions, but more often towards the sugar. The level rises until the pressure stops it.

![Moving picture: osmosis](./assets/anim/osmosis.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Solvent goes through a membrane to the **more concentrated** side. The pressure that stops it:

$$\boxed{\pi=CRT=\frac{n}VRT}$$

- **isotonic**: equal $\pi$. Blood: $0.9\%$ NaCl. In a hypertonic solution cells shrink, in a hypotonic one they swell
- **reverse osmosis**: pressure above $\pi$ pushes pure water out of sea water
- best method for **large molecules** (proteins, polymers): $\pi$ is measurable even for tiny $C$, at room temperature

> [!TIP]
> $0.1$ M gives $2.5$ atm, but only $0.19$ K lower freezing.

</details>

---

<a id="11-van-t-hoff-factor"></a>
## 11. Van't Hoff factor

![11. Van't Hoff factor](./assets/cards/c11.webp)

🎬 **Moving picture.** Three glasses with the same number of formula units. The number of particles is different.

![Moving picture: factor](./assets/anim/factor.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{i=\frac{\text{particles in the solution}}{\text{particles put in}}=\frac{\text{measured}}{\text{calculated}}=\frac{\text{true molar mass}}{\text{found molar mass}}}$$

$$\Delta T_f=iK_fm\qquad\pi=iCRT$$

| Solute | $i$ if complete |
|---|---|
| glucose, urea | $1$ |
| NaCl, $\mathrm{MgSO_4}$ | $2$ |
| $\mathrm{CaCl_2}$, $\mathrm{K_2SO_4}$ | $3$ |
| $\mathrm{AlCl_3}$, $\mathrm{K_3[Fe(CN)_6]}$ | $4$ |
| $\mathrm{Al_2(SO_4)_3}$, $\mathrm{K_4[Fe(CN)_6]}$ | $5$ |
| acetic or benzoic acid **in benzene** (pairs) | $\frac12$ |

> [!WARNING]
> Found molar mass too **small**: it fell apart. Too **large**: it sticks together.

</details>

---

<a id="12-degree-of-dissociation-from"></a>
## 12. Degree of dissociation from i

![12. Degree of dissociation from i](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{i=1+(n-1)\alpha\ \text{(into }n\text{ parts)}\qquad i=1-\left(1-\tfrac1n\right)\alpha\ \text{(}n\text{ join)}}$$

For a weak acid HA: $i=1+\alpha$, then $K_a=\dfrac{C\alpha^2}{1-\alpha}$.

**Chain:** $\Delta T_f\to i\to\alpha\to K_a\to$ pH. And backwards.

**Pairs in benzene** $\mathrm{2A\rightleftharpoons A_2}$: $i=1-\dfrac\alpha2$, $\ K=\dfrac{\alpha/2}{C(1-\alpha)^2}$.

> [!TIP]
> Complexes: $i$ tells how many ions are **outside** the bracket. $\mathrm{[Co(NH_3)_5Cl]Cl_2}$: $i=3$.

</details>

---

<a id="13-two-solutes-two-solutions"></a>
## 13. Two solutes, two solutions

![13. Two solutes, two solutions](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- several solutes: **add the particles**. $\Delta T_f=K_f\sum i\thinspace m$
- two solutions mixed: $\pi=\dfrac{\pi_1V_1+\pi_2V_2}{V_1+V_2}$
- order of freezing points: compare $i\cdot m$. Largest $i\thinspace m$: lowest freezing point, highest boiling point

> [!WARNING]
> If the two solutes react (for example $\mathrm{HgI_2}$ + KI), the number of particles changes.

</details>

---

<a id="14-ice-that-separates"></a>
## 14. Ice that separates

![14. Ice that separates](./assets/cards/c14.webp)

🎬 **Moving picture.** The solution is cooled. Pure ice grows, the sugar stays in the rest, which becomes stronger.

![Moving picture: ice](./assets/anim/ice.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Cool below the freezing point: **pure ice** forms, the rest gets more concentrated until its freezing point is reached.

$$\text{water left (kg)}=\frac{i\thinspace K_f\thinspace n_B}{\Delta T_f}$$

**Example:** $1$ mol glucose in $1$ kg water at $-3.72$ °C: $\dfrac{1.86}{3.72}=0.5$ kg water left: $500$ g ice.

</details>

---

<a id="15-where-do-the-constants-come"></a>
## 15. Where do the constants come from?

![15. Where do the constants come from?](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{K_f=\frac{R\thinspace T_f^{\circ2}\thinspace M_A}{1000\thinspace \Delta_{fus}H}\qquad K_b=\frac{R\thinspace T_b^{\circ2}\thinspace M_A}{1000\thinspace \Delta_{vap}H}}$$

$R=8.314$, $M_A$ in g/mol, $\Delta H$ in J/mol.

Water: $\dfrac{8.314\cdot273^2\cdot18}{1000\cdot6010}=1.86$. Because melting needs less heat than boiling, $K_f$ is larger than $K_b$.

</details>

---

<a id="16-dew-point-bubble-point"></a>
## 16. Dew point, bubble point

![16. Dew point, bubble point](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two volatile liquids at constant temperature:

- **liquid just begins to boil** (first bubble): $p=x_Ap_A^\circ+x_Bp_B^\circ$
- **vapour just begins to condense** (first drop): $\dfrac1p=\dfrac{y_A}{p_A^\circ}+\dfrac{y_B}{p_B^\circ}$

Half evaporated: moles in liquid + moles in vapour = total, for each substance.

> [!TIP]
> $\dfrac1p$ against $y_A$ is a straight line. That is a favourite graph question.

</details>

---

<a id="17-strong-solutions-and-vapour"></a>
## 17. Strong solutions and vapour in a closed box

![17. Strong solutions and vapour in a closed box](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two open glasses in a closed box, one with pure water, one with a solution: water wanders **through the air** into the solution. With two solutions: until both have the **same** $x_A$, so the same $i\cdot m$.

</details>

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Concentration units | [B1](./02-solved-numericals.md#b1--molality), [B2](./02-solved-numericals.md#b2--mole-fraction), [B3](./02-solved-numericals.md#b3--from-percent-to-molarity), [P1](./03-practice.md#p1--moles-in-water), [P2](./03-practice.md#p2--little-fluoride), [P3](./03-practice.md#p3--which-stays-constant) | [M1](./02-solved-numericals.md#m1--all-units-at-once), [P16](./03-practice.md#p16--nitric-acid), [P17](./03-practice.md#p17--from-mole-fraction) | [A2](./02-solved-numericals.md#a2--hydrogen-peroxide), [P31](./03-practice.md#p31--molality-from-density) |
| Henry | [B4](./02-solved-numericals.md#b4--gas-in-water), [P4](./03-practice.md#p4--more-soluble) | [M2](./02-solved-numericals.md#m2--air-in-water), [P18](./03-practice.md#p18--soda) | [P32](./03-practice.md#p32--leaving-gas) |
| Raoult, vapour | [B5](./02-solved-numericals.md#b5--two-shares), [B6](./02-solved-numericals.md#b6--in-the-vapour), [P5](./03-practice.md#p5--partial-pressure), [P6](./03-practice.md#p6--who-evaporates-first) | [M3](./02-solved-numericals.md#m3--two-mixtures), [M4](./02-solved-numericals.md#m4--equal-in-the-vapour), [P19](./03-practice.md#p19--which-mixture) | [A1](./02-solved-numericals.md#a1--vapour-that-condenses), [A9](./02-solved-numericals.md#a9--half-of-it-as-vapour), [P33](./03-practice.md#p33--straight-line), [P34](./03-practice.md#p34--steps-of-distilling) |
| Ideal, deviations, azeotropes | [B7](./02-solved-numericals.md#b7--which-deviation), [P7](./03-practice.md#p7--cold-or-warm), [P8](./03-practice.md#p8--azeotrope-of-ethanol) | [P20](./03-practice.md#p20--total-by-experiment) | [A5](./02-solved-numericals.md#a5--what-fits), [P35](./03-practice.md#p35--match-the-reason) |
| Vapour pressure lowering | [B8](./02-solved-numericals.md#b8--less-vapour), [P9](./03-practice.md#p9--relative-lowering) | [M5](./02-solved-numericals.md#m5--how-much-urea), [P21](./03-practice.md#p21--molar-mass-by-vapour), [P22](./03-practice.md#p22--two-pressures) | [A15](./02-solved-numericals.md#a15--an-ocean-under-ice), [P36](./03-practice.md#p36--wet-air) |
| Boiling and freezing | [B9](./02-solved-numericals.md#b9--salty-road), [B10](./02-solved-numericals.md#b10--which-molar-mass), [P10](./03-practice.md#p10--freezing-point), [P11](./03-practice.md#p11--boiling-point) | [M6](./02-solved-numericals.md#m6--boiling-and-freezing), [M7](./02-solved-numericals.md#m7--unknown-element), [P23](./03-practice.md#p23--glucose-against-sugar) | [A6](./02-solved-numericals.md#a6--from-freezing-to-vapour), [A15](./02-solved-numericals.md#a15--an-ocean-under-ice), [P37](./03-practice.md#p37--steam) |
| Osmosis | [B11](./02-solved-numericals.md#b11--pressure-of-sugar-water), [B12](./02-solved-numericals.md#b12--isotonic), [P12](./03-practice.md#p12--urea) | [M8](./02-solved-numericals.md#m8--a-protein), [P24](./03-practice.md#p24--blood), [P25](./03-practice.md#p25--mixture-of-two) | [A4](./02-solved-numericals.md#a4--tree-and-pressure), [P38](./03-practice.md#p38--two-polymers) |
| Van't Hoff factor | [B13](./02-solved-numericals.md#b13--count-the-ions), [B14](./02-solved-numericals.md#b14--salt-in-water), [P13](./03-practice.md#p13--found-too-small), [P14](./03-practice.md#p14--same-strength) | [M9](./02-solved-numericals.md#m9--sodium-sulphate), [P26](./03-practice.md#p26--found-from-freezing) | [A3](./02-solved-numericals.md#a3--sorted-by-freezing-point), [A7](./02-solved-numericals.md#a7--formula-of-a-complex), [A10](./02-solved-numericals.md#a10--matching-i), [P39](./03-practice.md#p39--which-has-the-largest) |
| Degree of dissociation, association | [B15](./02-solved-numericals.md#b15--partly-apart), [P15](./03-practice.md#p15--half-dissociated) | [M10](./02-solved-numericals.md#m10--fluoroacetic-acid), [M11](./02-solved-numericals.md#m11--pairs-in-benzene), [P27](./03-practice.md#p27--calcium-nitrate), [P28](./03-practice.md#p28--three-join) | [A8](./02-solved-numericals.md#a8--from-pressure-to-ph), [A11](./02-solved-numericals.md#a11--wrong-molar-mass), [P40](./03-practice.md#p40--weak-base), [P41](./03-practice.md#p41--pairs-of-acetic-acid) |
| Two solutes, mixtures |  | [M12](./02-solved-numericals.md#m12--two-solutes), [P29](./03-practice.md#p29--sea-water) | [A13](./02-solved-numericals.md#a13--a-reaction-in-the-glass), [P42](./03-practice.md#p42--mixed-solutions-react) |
| Ice that separates |  | [M13](./02-solved-numericals.md#m13--antifreeze), [P30](./03-practice.md#p30--less-ice) | [A12](./02-solved-numericals.md#a12--salt-water-in-the-freezer), [P43](./03-practice.md#p43--glycol-in-winter) |
| Origin of the constants |  | [M14](./02-solved-numericals.md#m14--constant-of-ice) | [P44](./03-practice.md#p44--constant-of-benzene) |
| Dew point, closed box |  | [M15](./02-solved-numericals.md#m15--first-bubble-first-drop) | [A9](./02-solved-numericals.md#a9--half-of-it-as-vapour), [A14](./02-solved-numericals.md#a14--two-glasses-in-a-box), [P45](./03-practice.md#p45--equal-vapour) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> Molality: kg of solvent, molarity: litre of solution. Henry: $p=K_Hx$. Raoult: $p=x_Ap_A^\circ+x_Bp_B^\circ$, vapour $y_A=\frac{p_A}p$. Weak attraction A–B: positive deviation, minimum boiling azeotrope. $\frac{p^\circ-p}{p^\circ}=x_B$, $\Delta T_b=iK_bm$, $\Delta T_f=iK_fm$, $\pi=iCRT$. Dissociation $i=1+(n-1)\alpha$, association $i=1-(1-\frac1n)\alpha$. Found molar mass = true molar mass divided by $i$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
