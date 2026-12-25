# Current Electricity — Concepts

> **Class 12 · Physics · Chapter 3** — current and drift, resistance, power, cells, Kirchhoff's rules, bridges, meters and RC circuits
> **Prerequisites:** potential and capacitors (Chapter 2), simple integrals
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (circuits, power, bridges). In Advanced: networks, RC circuits, unusual resistances.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Electric current](#1-electric-current)
2. [Drift of the electrons](#2-drift-of-the-electrons)
3. [Resistance](#3-resistance)
4. [Temperature and graphs](#4-temperature-and-graphs)
5. [Series and parallel](#5-series-and-parallel)
6. [Energy and power](#6-energy-and-power)
7. [Cells and inner resistance](#7-cells-and-inner-resistance)
8. [Cells together](#8-cells-together)
9. [Kirchhoff's rules](#9-kirchhoff-s-rules)
10. [Bridge](#10-bridge)
11. [Meters](#11-meters)

**Advanced (JEE Main & Advanced depth):**

12. [Network tricks](#12-network-tricks)
13. [Potential method and replacement source](#13-potential-method-and-replace)
14. [Current through odd shapes](#14-current-through-odd-shapes)
15. [Capacitor in a circuit](#15-capacitor-in-a-circuit)
16. [Heat balance](#16-heat-balance)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 🗺️ Concept map

![Current Electricity concept map](./assets/cards/c0.webp)

---

<a id="1-electric-current"></a>
## 1. Electric current

![1. Electric current](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{I=\frac{dQ}{dt}}$$

- unit ampere: $1$ A $=1$ C/s
- direction: the way of the **positive** charge. Electrons in a metal run the other way
- a number with a sign, not a vector
- in a wire without branches $I$ is the **same everywhere**

**Current density** (a vector along the field):
$$J=\frac IA,\qquad\vec J=\sigma\vec E=\frac{\vec E}\rho$$

> [!TIP]
> $I$ given as a function of time: charge $Q=\displaystyle\int I\thinspace dt$, the area under the graph.

</details>

---

<a id="2-drift-of-the-electrons"></a>
## 2. Drift of the electrons

![2. Drift of the electrons](./assets/cards/c2.webp)

🎬 **Moving picture.** Without a field the electrons only zigzag. With a field the whole swarm shifts slowly, against the field.

![Moving picture: drift](./assets/anim/drift.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Free electrons fly in all directions (about $10^6$ m/s). The field adds a tiny common shift, the **drift**:
$$\boxed{I=neAv_d\qquad v_d=\frac{eE\tau}m}$$

$n$ free electrons per m³, $\tau$ mean time between two collisions.

- $v_d$ is about $0.1$ mm/s
- mobility $\mu=\dfrac{v_d}E=\dfrac{e\tau}m$
- resistivity $\rho=\dfrac m{ne^2\tau}$

> [!NOTE]
> Why does the lamp light at once? The **field** runs through the wire with nearly the speed of light. All electrons start at the same time.

</details>

---

<a id="3-resistance"></a>
## 3. Resistance

![3. Resistance](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{V=IR\qquad R=\frac{\rho L}A}$$

$\rho$ depends on the material and the temperature, not on the form.

**Same amount of metal** (volume stays): $R\propto L^2\propto\dfrac1{A^2}\propto\dfrac1{r^4}$.

| Change | New $R$ |
|---|---|
| stretched to $n$ times the length | $n^2R$ |
| stretched by $1\thinspace \%$ | $+2\thinspace \%$ |
| folded in the middle (two halves side by side) | $\dfrac R4$ |

> [!WARNING]
> Is the wire **cut** or **stretched**? Cut: $A$ stays. Stretched: the volume stays.

</details>

---

<a id="4-temperature-and-graphs"></a>
## 4. Temperature and graphs

![4. Temperature and graphs](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{R=R_0\left(1+\alpha(T-T_0)\right)}$$

| Material | $\alpha$ | Reason |
|---|---|---|
| metal | $+$, about $4\times10^{-3}$ per K | more collisions, $\tau$ falls |
| semiconductor, insulator | $-$ | many more free charges, $n$ grows strongly |
| constantan, manganin | nearly $0$ | good for standard resistors |

- slope of $V$ against $I$: $R$. Slope of $I$ against $V$: $\dfrac1R$
- lamp: gets hot, $R$ grows with $I$

> [!TIP]
> Two lines of $I$ against $V$ for one metal wire: the **flatter** one belongs to the higher temperature.

</details>

---

<a id="5-series-and-parallel"></a>
## 5. Series and parallel

![5. Series and parallel](./assets/cards/c5.webp)

🎬 **Moving picture.** At a branch the current divides. More charges take the way with the smaller resistance.

![Moving picture: divide](./assets/anim/divide.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Series | Parallel |
|---|---|---|
| same | $I$ | $V$ |
| adds | $V$ | $I$ |
| total | $R_1+R_2$ | $\dfrac{R_1R_2}{R_1+R_2}$ |
| $n$ equal | $nR$ | $\dfrac Rn$ |

**Dividing:**
$$V_1=V\frac{R_1}{R_1+R_2}\text{ (series)},\qquad I_1=I\frac{R_2}{R_1+R_2}\text{ (parallel)}$$

Parallel: the total is smaller than the smallest one.

> [!WARNING]
> Both ends of a resistor on the same wire: no voltage, no current. Leave it out.

</details>

---

<a id="6-energy-and-power"></a>
## 6. Energy and power

![6. Energy and power](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P=VI=I^2R=\frac{V^2}R}$$

Heat $H=I^2Rt$. $1$ kWh $=3.6\times10^6$ J.

**Bulb** with $P$ and $V$ printed on it: $R=\dfrac{V^2}P$. Large power = **small** resistance.

| Joined | Brighter is | Total power |
|---|---|---|
| parallel (house) | the one with large $P$ | $P_1+P_2$ |
| series | the one with **small** $P$ | $\dfrac{P_1P_2}{P_1+P_2}$ |

> [!TIP]
> Same $I$: use $I^2R$. Same $V$: use $\dfrac{V^2}R$.

</details>

---

<a id="7-cells-and-inner-resistance"></a>
## 7. Cells and inner resistance

![7. Cells and inner resistance](./assets/cards/c7.webp)

🎬 **Moving picture.** The charge is lifted by the cell and falls through the resistors. The heights show the potential, step by step.

![Moving picture: circuit](./assets/anim/circuit.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**emf** $\varepsilon$: energy per charge that the cell gives. Inside it has a resistance $r$.

$$\boxed{I=\frac\varepsilon{R+r}\qquad V=\varepsilon-Ir}$$

| Case | Voltage at the poles |
|---|---|
| no current | $\varepsilon$ |
| cell gives current | $\varepsilon-Ir$ |
| cell is **charged** | $\varepsilon+Ir$ |
| short circuit | $0$, $I=\dfrac\varepsilon r$ |

**Greatest power outside** at $R=r$: $P_{\max}=\dfrac{\varepsilon^2}{4r}$. Then only half of the energy is useful.

</details>

---

<a id="8-cells-together"></a>
## 8. Cells together

![8. Cells together](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Joined | emf | Inner resistance |
|---|---|---|
| $n$ equal in series | $n\varepsilon$ | $nr$ |
| $m$ equal in parallel | $\varepsilon$ | $\dfrac rm$ |
| $n$ in a row, $m$ rows | $n\varepsilon$ | $\dfrac{nr}m$ |
| one of them reversed (series) | $(n-2)\varepsilon$ | $nr$ |

Greatest current for given $nm$ cells: $R=\dfrac{nr}m$.

**Two different cells in parallel:**
$$\varepsilon=\frac{\dfrac{\varepsilon_1}{r_1}+\dfrac{\varepsilon_2}{r_2}}{\dfrac1{r_1}+\dfrac1{r_2}},\qquad\frac1r=\frac1{r_1}+\frac1{r_2}$$

Poles the other way round: minus sign for this cell.

</details>

---

<a id="9-kirchhoff-s-rules"></a>
## 9. Kirchhoff's rules

![9. Kirchhoff's rules](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sum I_{in}=\sum I_{out}\qquad\sum\Delta V=0\text{ in a loop}}$$

First rule: charge is kept. Second rule: energy is kept.

**Signs when you walk along the loop:**

| You cross | $\Delta V$ |
|---|---|
| a resistor along the current | $-IR$ |
| a resistor against the current | $+IR$ |
| a cell from $-$ to $+$ | $+\varepsilon$ |
| a cell from $+$ to $-$ | $-\varepsilon$ |

> [!TIP]
> Choose the directions of the currents freely. A negative result means: it runs the other way.

</details>

---

<a id="10-bridge"></a>
## 10. Bridge

![10. Bridge](./assets/cards/c10.webp)

🎬 **Moving picture.** The sliding contact moves along the wire. The needle shows zero only at one place: balance.

![Moving picture: bridge](./assets/anim/bridge.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac PQ=\frac RS}$$

Then B and D have the same potential, no current through the middle. Leave the middle resistor out.

**Metre bridge:** a wire of $100$ cm, balance at $l$ from the left end:
$$\frac RS=\frac l{100-l}$$

- battery and galvanometer exchanged: still balanced
- most exact near the middle

> [!NOTE]
> End correction: add small lengths $\alpha$ and $\beta$ at both ends: $\dfrac RS=\dfrac{l+\alpha}{100-l+\beta}$.

</details>

---

<a id="11-meters"></a>
## 11. Meters

![11. Meters](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Galvanometer: resistance $G$, full scale at $I_g$.

| Wanted | Add | Value |
|---|---|---|
| ammeter up to $I$ | small resistor **parallel** (shunt) | $S=\dfrac{I_gG}{I-I_g}$ |
| voltmeter up to $V$ | large resistor in **series** | $R=\dfrac V{I_g}-G$ |

- ammeter: into the branch, ideal $0$ Ω. Voltmeter: across, ideal $\infty$
- a real voltmeter draws current and shows **too little**

**Potentiometer:** the voltage falls evenly along a wire: $V=kl$. At balance no current flows from the tested cell.
$$\frac{\varepsilon_1}{\varepsilon_2}=\frac{l_1}{l_2},\qquad r=R\thinspace \frac{l_1-l_2}{l_2}$$

</details>

---

<a id="12-network-tricks"></a>
## 12. Network tricks

![12. Network tricks](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. **Same potential, same letter.** Redraw.
2. **Balanced bridge** inside: leave the middle out.
3. **Symmetry left–right** (mirror through the line AB): mirror points have equal potential, join them.
4. **Symmetry front–back** (mirror that exchanges A and B): all points on the mirror have $\dfrac V2$.
5. **Endless ladder:** series $R_1$, across $R_2$: $R=R_1+\dfrac{R_2R}{R_2+R}$.
6. **Triangle to star:** $r_a=\dfrac{R_{ab}R_{ac}}{R_{ab}+R_{bc}+R_{ca}}$. Three equal $R$: $\dfrac R3$.

| Cube, 12 equal $R$, between | Total |
|---|---|
| ends of an edge | $\dfrac7{12}R$ |
| ends of a face diagonal | $\dfrac34R$ |
| ends of the space diagonal | $\dfrac56R$ |

</details>

---

<a id="13-potential-method-and-replace"></a>
## 13. Potential method and replacement source

![13. Potential method and replacement source](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Potential method:** set one point to $0$. Unknown points $x$, $y$. At each: sum of all currents that flow away $=0$:
$$\frac{x-V_1}{R_1}+\frac{x-V_2}{R_2}+\ldots=0$$

Usually fewer equations than with loops.

**Replacement source (Thevenin):** any network between two points acts like one cell.

- $\varepsilon'$: voltage between the points **without** the branch you look at
- $r'$: resistance between them, all cells replaced by their $r$

Then $I=\dfrac{\varepsilon'}{r'+R}$. Very useful for "greatest power" and for the time constant.

</details>

---

<a id="14-current-through-odd-shapes"></a>
## 14. Current through odd shapes

![14. Current through odd shapes](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Cut into thin layers across the current and add: $R=\displaystyle\int\frac{\rho\thinspace dx}{A(x)}$.

| Body | $R$ |
|---|---|
| tube from inside to outside, length $L$ | $\dfrac\rho{2\pi L}\ln\dfrac ba$ |
| hollow ball from inside to outside | $\dfrac\rho{4\pi}\left(\dfrac1a-\dfrac1b\right)$ |
| cone piece with end radii $a$, $b$ | $\dfrac{\rho L}{\pi ab}$ |

$J$ not even over the cross-section: $I=\displaystyle\int J\cdot2\pi r\thinspace dr$.

**Wire that gets thinner:** $I$ is the same, but where $A$ is smaller, $J$, $E$, $v_d$ and the heat per length are larger.

> [!NOTE]
> Same formula as for capacitors: $RC=\rho\varepsilon$ for the same shape.

</details>

---

<a id="15-capacitor-in-a-circuit"></a>
## 15. Capacitor in a circuit

![15. Capacitor in a circuit](./assets/cards/c15.webp)

🎬 **Moving picture.** The capacitor fills quickly at first, then more and more slowly. The current falls in the same way.

![Moving picture: rc](./assets/anim/rc.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\tau=RC}$$

| | Charging | Discharging |
|---|---|---|
| charge | $Q_0\left(1-e^{-t/\tau}\right)$ | $Q_0e^{-t/\tau}$ |
| current | $\dfrac\varepsilon Re^{-t/\tau}$ | $\dfrac{Q_0}{RC}e^{-t/\tau}$ |

- at the first moment an empty capacitor acts like a **wire**
- after a long time like a **cut**: no current in its branch
- after $\tau$: $63\thinspace \%$. Half: $t=0.693\tau$

> [!TIP]
> Several resistors: $\tau=r'C$ with the replacement resistance $r'$ seen from the capacitor.

</details>

---

<a id="16-heat-balance"></a>
## 16. Heat balance

![16. Heat balance](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Coils and water** at the same voltage: times $t_1$, $t_2$. Parallel: $\dfrac{t_1t_2}{t_1+t_2}$. Series: $t_1+t_2$.

**Fuse:** heat $I^2\dfrac{\rho L}{\pi r^2}$ against cooling $\propto2\pi rL$: melting current $I\propto r^{3/2}$, independent of the length.

**Steady temperature:** $\dfrac{V^2}{R_0(1+\alpha\theta)}=h\theta$.

**Power lines:** for a given power $P$ the loss is $\left(\dfrac PV\right)^2R$. Ten times the voltage: a hundredth of the loss.

</details>

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Current, charge | [B1](./02-solved-numericals.md#b1), [B15](./02-solved-numericals.md#b15), [P1](./03-practice.md#p1) | [M11](./02-solved-numericals.md#m11), [P22](./03-practice.md#p22) | [P33](./03-practice.md#p33), [P43](./03-practice.md#p43) |
| Drift | [B2](./02-solved-numericals.md#b2), [P10](./03-practice.md#p10), [P11](./03-practice.md#p11) | [P15](./03-practice.md#p15) | [A13](./02-solved-numericals.md#a13) |
| Resistance | [B3](./02-solved-numericals.md#b3), [B4](./02-solved-numericals.md#b4), [P3](./03-practice.md#p3), [P13](./03-practice.md#p13) | [M1](./02-solved-numericals.md#m1), [P16](./03-practice.md#p16), [P21](./03-practice.md#p21) | [A3](./02-solved-numericals.md#a3), [A4](./02-solved-numericals.md#a4), [P34](./03-practice.md#p34) |
| Temperature, graphs | [B9](./02-solved-numericals.md#b9), [P4](./03-practice.md#p4), [P15](./03-practice.md#p15) | [M12](./02-solved-numericals.md#m12), [P28](./03-practice.md#p28) | [A14](./02-solved-numericals.md#a14), [P41](./03-practice.md#p41) |
| Series, parallel | [B5](./02-solved-numericals.md#b5), [B14](./02-solved-numericals.md#b14), [P2](./03-practice.md#p2), [P9](./03-practice.md#p9) | [P17](./03-practice.md#p17), [P24](./03-practice.md#p24) | [A5](./02-solved-numericals.md#a5), [P35](./03-practice.md#p35) |
| Power | [B6](./02-solved-numericals.md#b6), [B7](./02-solved-numericals.md#b7), [P5](./03-practice.md#p5), [P6](./03-practice.md#p6) | [M2](./02-solved-numericals.md#m2), [M10](./02-solved-numericals.md#m10), [P20](./03-practice.md#p20), [P29](./03-practice.md#p29) | [A7](./02-solved-numericals.md#a7), [A15](./02-solved-numericals.md#a15), [P45](./03-practice.md#p45) |
| Cells | [B8](./02-solved-numericals.md#b8), [B13](./02-solved-numericals.md#b13), [P7](./03-practice.md#p7), [P8](./03-practice.md#p8) | [M3](./02-solved-numericals.md#m3), [M6](./02-solved-numericals.md#m6), [M7](./02-solved-numericals.md#m7), [P18](./03-practice.md#p18), [P19](./03-practice.md#p19), [P25](./03-practice.md#p25), [P30](./03-practice.md#p30) | [P42](./03-practice.md#p42), [P37](./03-practice.md#p37) |
| Kirchhoff, potentials | [B10](./02-solved-numericals.md#b10) | [M4](./02-solved-numericals.md#m4), [M15](./02-solved-numericals.md#m15), [P25](./03-practice.md#p25) | [A2](./02-solved-numericals.md#a2), [A10](./02-solved-numericals.md#a10), [A12](./02-solved-numericals.md#a12) |
| Bridge | [B11](./02-solved-numericals.md#b11), [B12](./02-solved-numericals.md#b12), [P14](./03-practice.md#p14) | [M9](./02-solved-numericals.md#m9), [P26](./03-practice.md#p26) | [A2](./02-solved-numericals.md#a2), [P35](./03-practice.md#p35) |
| Meters | [P12](./03-practice.md#p12) | [M8](./02-solved-numericals.md#m8), [M14](./02-solved-numericals.md#m14), [P23](./03-practice.md#p23) | [A11](./02-solved-numericals.md#a11), [P39](./03-practice.md#p39) |
| Networks | [P2](./03-practice.md#p2) | [M5](./02-solved-numericals.md#m5), [P24](./03-practice.md#p24) | [A5](./02-solved-numericals.md#a5), [A6](./02-solved-numericals.md#a6), [P36](./03-practice.md#p36), [P44](./03-practice.md#p44) |
| RC circuits | [P27](./03-practice.md#p27) | [M13](./02-solved-numericals.md#m13) | [A1](./02-solved-numericals.md#a1), [A8](./02-solved-numericals.md#a8), [A9](./02-solved-numericals.md#a9), [P31](./03-practice.md#p31), [P32](./03-practice.md#p32), [P40](./03-practice.md#p40) |
| Units | [P6](./03-practice.md#p6) | [P38](./03-practice.md#p38) | [P38](./03-practice.md#p38) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> $I=\frac{dQ}{dt}=neAv_d$. $V=IR$, $R=\frac{\rho L}A$, $R=R_0(1+\alpha\Delta T)$. $P=VI=I^2R=\frac{V^2}R$. Cell: $I=\frac\varepsilon{R+r}$, $V=\varepsilon-Ir$, greatest power at $R=r$. Kirchhoff: currents at a point, voltages in a loop. Bridge: $\frac PQ=\frac RS$. RC: $\tau=RC$, first a wire, at the end a cut.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
