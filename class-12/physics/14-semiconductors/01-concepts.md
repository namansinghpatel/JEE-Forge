# Semiconductor Electronics — Concepts

> **Class 12 · Physics · Chapter 14** — materials that conduct only if you ask them: bands, doping, the p-n junction, diodes that rectify, regulate, shine and see, and gates that calculate, then diode networks, clipping, the diode equation and the transistor
> **Prerequisites:** current and Ohm's law (Chapter 3), photon energy $\frac{1240}\lambda$ eV (Chapter 11), alternating voltage (Chapter 7)
> **JEE weightage:** Very high in JEE Main: one or two easy questions in nearly every paper (gates, Zener, diode circuits). Not in the JEE Advanced syllabus of the last years. The transistor was taken out of JEE Main some years ago: check the syllabus of your exam year.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Bands and gap](#1-bands-and-gap)
2. [Pure material](#2-pure-material)
3. [Doping](#3-doping)
4. [Conductivity](#4-conductivity)
5. [The p-n junction](#5-the-p-n-junction)
6. [The diode](#6-the-diode)
7. [Diodes in circuits](#7-diodes-in-circuits)
8. [Rectifier](#8-rectifier)
9. [Zener diode](#9-zener-diode)
10. [Diodes and light](#10-diodes-and-light)
11. [Gates](#11-gates)
12. [De Morgan](#12-de-morgan)

**Advanced (JEE Main & Advanced depth):**

13. [Networks: assume and check](#13-networks-assume-and-check)
14. [Clipping and peak](#14-clipping-and-peak)
15. [The diode equation](#15-the-diode-equation)
16. [Width of the layer](#16-width-of-the-layer)
17. [Transistor](#17-transistor)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Semiconductor Electronics concept map](./assets/cards/c0.webp)

---

<a id="1-bands-and-gap"></a>
## 1. Bands and gap

![1. Bands and gap](./assets/cards/c1.webp)

🎬 **Moving picture.** Warm and warmer: electrons jump over the gap and leave holes.

![Moving picture: gap](./assets/anim/gap.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Gap $E_g$ | When hot |
|---|---|---|
| metal | none | conducts **worse** |
| semiconductor | Si $1.1$, Ge $0.7$ eV | conducts **better** |
| insulator | above $3$ eV (diamond $5.4$) | nearly nothing |

Light lifts an electron if $\boxed{\lambda\le\frac{1240}{E_g}\ \text{nm}}$

</details>

---

<a id="2-pure-material"></a>
## 2. Pure material

![2. Pure material](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Each lifted electron leaves a **hole**: $n_e=n_h=n_i$. The hole acts like a positive carrier.
$$n_i\propto e^{-\frac{E_g}{2kT}}$$

</details>

---

<a id="3-doping"></a>
## 3. Doping

![3. Doping](./assets/cards/c3.webp)

🎬 **Moving picture.** A hole wanders: electrons hop into it, one after the other.

![Moving picture: dope](./assets/anim/dope.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | n-type | p-type |
|---|---|---|
| foreign atom | $5$ electrons: P, As, Sb | $3$ electrons: B, Al, In |
| majority | electrons | holes |
| the crystal as a whole | neutral | neutral |

$$\boxed{n_e\thinspace n_h=n_i^2}$$

</details>

---

<a id="4-conductivity"></a>
## 4. Conductivity

![4. Conductivity](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sigma=e\thinspace (n_e\mu_e+n_h\mu_h)}$$

$\mu=\frac vE$ = mobility; electrons are quicker than holes.

</details>

---

<a id="5-the-p-n-junction"></a>
## 5. The p-n junction

![5. The p-n junction](./assets/cards/c5.webp)

🎬 **Moving picture.** Forward and reverse: the empty layer gets thin and wide.

![Moving picture: junc](./assets/anim/junc.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Electrons go to p, holes to n, and meet. Left behind: fixed ions, **minus** in p, **plus** in n: the **depletion layer** without free carriers. Its field points from n to p and stops the flow: barrier $0.7$ V (Si), $0.3$ V (Ge).

</details>

---

<a id="6-the-diode"></a>
## 6. The diode

![6. The diode](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **forward:** plus at p: barrier smaller, layer thinner, large current above $0.7$ V
- **reverse:** plus at n: barrier larger, layer wider, tiny current ($\mu\mathrm A$) from minority carriers
- dynamic resistance $r=\frac{\Delta V}{\Delta I}$

</details>

---

<a id="7-diodes-in-circuits"></a>
## 7. Diodes in circuits

![7. Diodes in circuits](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Is the arrow side at the higher potential? On: replace by $0.7$ V (ideal: wire).
2. Off: cut the branch out.

</details>

---

<a id="8-rectifier"></a>
## 8. Rectifier

![8. Rectifier](./assets/cards/c8.webp)

🎬 **Moving picture.** Alternating voltage goes in. What comes out behind one diode and behind four?

![Moving picture: rect](./assets/anim/rect.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Half wave | Full wave |
|---|---|---|
| mean | $\frac{V_m}\pi$ | $\frac{2V_m}\pi$ |
| output frequency at $50$ Hz | $50$ Hz | $100$ Hz |
| best efficiency | $40.6\%$ | $81.2\%$ |

Bridge: two diodes in the way each time. A capacitor smooths.

</details>

---

<a id="9-zener-diode"></a>
## 9. Zener diode

![9. Zener diode](./assets/cards/c9.webp)

🎬 **Moving picture.** The input swings up and down, the output stays.

![Moving picture: zener](./assets/anim/zener.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Heavily doped, works in **reverse** breakdown: voltage stays $V_Z$, current adjusts.
$$\boxed{I=\frac{V_{in}-V_Z}{R_s}=I_Z+I_L,\qquad I_L=\frac{V_Z}{R_L}}$$

First test: would the load get at least $V_Z$ without the Zener?

</details>

---

<a id="10-diodes-and-light"></a>
## 10. Diodes and light

![10. Diodes and light](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Bias | Does |
|---|---|---|
| LED | forward | current → light, $\lambda=\frac{1240}{E_g}$ nm |
| photodiode | **reverse** | light → current $\propto$ brightness |
| solar cell | none | light → voltage; **p is the plus pole** |

</details>

---

<a id="11-gates"></a>
## 11. Gates

![11. Gates](./assets/cards/c11.webp)

🎬 **Moving picture.** Two inputs, five gates. Follow the lamps.

![Moving picture: gate](./assets/anim/gate.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $A$ | $B$ | AND | OR | NAND | NOR | XOR |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

</details>

---

<a id="12-de-morgan"></a>
## 12. De Morgan

![12. De Morgan](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\overline{A+B}=\overline A\cdot\overline B,\qquad\overline{A\cdot B}=\overline A+\overline B}$$

Break the bar, change the sign. NAND alone (or NOR alone) can build everything.

</details>

---

<a id="13-networks-assume-and-check"></a>
## 13. Networks: assume and check

![13. Networks: assume and check](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Assume each diode on or off, solve, check: on needs current **along** the arrow, off needs the arrow side **lower**. Several ideal diodes from one point: the one with the lowest cathode wins.

</details>

---

<a id="14-clipping-and-peak"></a>
## 14. Clipping and peak

![14. Clipping and peak](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- diode and battery $V_0$ across the output: cut at $V_0+0.7$
- two Zeners back to back: cut at $\pm(V_Z+0.7)$
- diode and capacitor: stays at $V_m$; the diode must stand $2V_m$ backwards

</details>

---

<a id="15-the-diode-equation"></a>
## 15. The diode equation

![15. The diode equation](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{I=I_0\left(e^{\frac{eV}{kT}}-1\right)}$$

Dynamic resistance $r=\frac{26\text{ mV}}I$.

At room temperature $60$ mV more: ten times the current.

</details>

---

<a id="16-width-of-the-layer"></a>
## 16. Width of the layer

![16. Width of the layer](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Equal charges on both sides: $N_Ad_p=N_Dd_n$: it reaches further into the **weakly** doped side.

</details>

---

<a id="17-transistor"></a>
## 17. Transistor

![17. Transistor](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{I_E=I_B+I_C,\qquad\beta=\frac{I_C}{I_B}=\frac\alpha{1-\alpha}}$$

Emitter circuit: voltage gain $\beta\frac{R_C}{R_{in}}$, output upside down.

</details>

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Bands | [B1](./02-solved-numericals.md#b1--longest-wave), [P1](./03-practice.md#p1--name-it), [P2](./03-practice.md#p2--warm-up) |  |  |
| Pure | [P3](./03-practice.md#p3--pure) | [M3](./02-solved-numericals.md#m3--heat-it), [M6](./02-solved-numericals.md#m6--electrons-and-holes-share), [P16](./03-practice.md#p16--same-factor) |  |
| Doping | [B2](./02-solved-numericals.md#b2--which-type), [B3](./02-solved-numericals.md#b3--one-in-a-million), [P4](./03-practice.md#p4--majority), [P5](./03-practice.md#p5--charge), [P6](./03-practice.md#p6--donor) | [M2](./02-solved-numericals.md#m2--boron), [P17](./03-practice.md#p17--both-kinds) |  |
| Conductivity | [B15](./02-solved-numericals.md#b15--pure-germanium) | [P18](./03-practice.md#p18--mostly-electrons) | [A12](./02-solved-numericals.md#a12--worst-conductor), [P31](./03-practice.md#p31--speed) |
| Junction | [B9](./02-solved-numericals.md#b9--field-in-the-layer), [P7](./03-practice.md#p7--ions), [P8](./03-practice.md#p8--reverse) | [P19](./03-practice.md#p19--diffusion-or-drift) |  |
| Diode | [B7](./02-solved-numericals.md#b7--forward), [B8](./02-solved-numericals.md#b8--turned-around), [B13](./02-solved-numericals.md#b13--dynamic-resistance), [P9](./03-practice.md#p9--drop) | [P20](./03-practice.md#p20--largest-slope) |  |
| In circuits |  | [M1](./02-solved-numericals.md#m1--two-branches), [M10](./02-solved-numericals.md#m10--two-diodes-side-by-side), [M11](./02-solved-numericals.md#m11--one-behind-the-other), [P21](./03-practice.md#p21--back-to-back), [P22](./03-practice.md#p22--lamp) |  |
| Rectifier | [B6](./02-solved-numericals.md#b6--hum), [B14](./02-solved-numericals.md#b14--mean-value), [P10](./03-practice.md#p10--how-many) | [M12](./02-solved-numericals.md#m12--from-the-mains), [M14](./02-solved-numericals.md#m14--bridge-of-silicon), [P23](./03-practice.md#p23--peak-from-mean), [P24](./03-practice.md#p24--sixty-hertz) |  |
| Zener | [B10](./02-solved-numericals.md#b10--first-regulator), [P11](./03-practice.md#p11--where) | [M4](./02-solved-numericals.md#m4--smallest-load), [M5](./02-solved-numericals.md#m5--do-not-burn-it), [P25](./03-practice.md#p25--zener-off), [P26](./03-practice.md#p26--zener-on) | [A1](./02-solved-numericals.md#a1--input-swings) |
| Light | [B4](./02-solved-numericals.md#b4--can-it-see), [B5](./02-solved-numericals.md#b5--red-led), [P12](./03-practice.md#p12--seeing), [P13](./03-practice.md#p13--plus-pole) | [M13](./02-solved-numericals.md#m13--how-good-is-the-cell), [P27](./03-practice.md#p27--blue-light) |  |
| Gates | [B11](./02-solved-numericals.md#b11--one-line-of-the-table), [B12](./02-solved-numericals.md#b12--joined-inputs), [P14](./03-practice.md#p14--both-ones), [P15](./03-practice.md#p15--both-zeros) | [M7](./02-solved-numericals.md#m7--diodes-make-a-gate), [P28](./03-practice.md#p28--xnor) |  |
| De Morgan |  | [M8](./02-solved-numericals.md#m8--shorten), [M9](./02-solved-numericals.md#m9--four-nands), [M15](./02-solved-numericals.md#m15--how-often-one), [P29](./03-practice.md#p29--not-a-and-not-b), [P30](./03-practice.md#p30--absorb) | [A4](./02-solved-numericals.md#a4--only-nor), [A14](./02-solved-numericals.md#a14--bars-over-bars), [P32](./03-practice.md#p32--nand-to-and), [P33](./03-practice.md#p33--nand-to-or) |
| Networks |  |  | [A2](./02-solved-numericals.md#a2--real-resistance), [A3](./02-solved-numericals.md#a3--who-wins), [A13](./02-solved-numericals.md#a13--depends-on-the-direction), [P34](./03-practice.md#p34--lowest-wins), [P35](./03-practice.md#p35--highest-wins), [P36](./03-practice.md#p36--diode-and) |
| Clipping, peak |  |  | [A8](./02-solved-numericals.md#a8--cut-off), [A9](./02-solved-numericals.md#a9--charging-a-battery), [A11](./02-solved-numericals.md#a11--peak-and-strain), [A15](./02-solved-numericals.md#a15--both-sides), [P37](./03-practice.md#p37--clip), [P38](./03-practice.md#p38--doubler) |
| Diode equation |  |  | [A5](./02-solved-numericals.md#a5--ten-times-the-current), [P39](./03-practice.md#p39--room-temperature), [P40](./03-practice.md#p40--far-reverse) |
| Width |  |  | [A10](./02-solved-numericals.md#a10--which-side-is-wider), [P41](./03-practice.md#p41--heavy-side) |
| Transistor |  |  | [A6](./02-solved-numericals.md#a6--emitter-circuit), [A7](./02-solved-numericals.md#a7--three-currents), [P42](./03-practice.md#p42--base), [P43](./03-practice.md#p43--beta), [P44](./03-practice.md#p44--alpha), [P45](./03-practice.md#p45--phase) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> Gap: $\lambda\le\frac{1240}{E_g}$ nm. $n_en_h=n_i^2$. $\sigma=e(n_e\mu_e+n_h\mu_h)$. Forward: plus at p, $0.7$ V. Mean: $\frac{V_m}\pi$, $\frac{2V_m}\pi$. Zener: $\frac{V_{in}-V_Z}{R_s}=I_Z+I_L$. LED forward, photodiode reverse, solar cell alone. Break the bar, change the sign. $I_E=I_B+I_C$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
