# Units & Measurements — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** errors are the greatest possible errors. Dimensions use M, L, T, A (current) and K (temperature).

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Counting significant figures · [B2](#b2) Rounding off · [B3](#b3) Converting units · [B4](#b4) Force, pressure, power · [B5](#b5) Dimensions of G · [B6](#b6) Planck's constant · [B7](#b7) Is it consistent? · [B8](#b8) Adding measured values · [B9](#b9) Multiplying measured values · [B10](#b10) Percentage error · [B11](#b11) Resistances in series · [B12](#b12) A power doubles the error · [B13](#b13) Newton to dyne · [B14](#b14) Reading a vernier · [B15](#b15) Reading a screw gauge

**🟡 Medium** — [M1](#m1) Viscosity · [M2](#m2) Constants inside an equation · [M3](#m3) A real gas · [M4](#m4) Density of a cube · [M5](#m5) Finding g with a pendulum · [M6](#m6) Volume of a sphere · [M7](#m7) Mean of several readings · [M8](#m8) Four measured quantities · [M9](#m9) Deriving the pendulum law · [M10](#m10) Vibrating string · [M11](#m11) A new system of units · [M12](#m12) Vernier with positive zero error · [M13](#m13) Vernier with negative zero error · [M14](#m14) Screw gauge with zero error · [M15](#m15) Small difference, big error

**🔴 Advanced** — [A1](#a1) Resistances in parallel · [A2](#a2) Focal length · [A3](#a3) Units made from nature · [A4](#a4) Two unusual verniers · [A5](#a5) Surface area of a wire · [A6](#a6) The same quantity twice · [A7](#a7) Error inside an exponential · [A8](#a8) Kepler's law from dimensions · [A9](#a9) Radius of an explosion · [A10](#a10) Flow through a pipe · [A11](#a11) Which pairs match? · [A12](#a12) Matching: constants · [A13](#a13) A number hidden in nature · [A14](#a14) How many swings should I count? · [A15](#a15) Young's modulus of a wire

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Counting significant figures

![B1 Counting significant figures](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many significant figures are there in (i) $0.00430$, (ii) $2.300\times10^4$, (iii) $1008$, (iv) $0.0600$?

**Step 1.** Zeros in front never count. Zeros between digits count. Zeros at the end after a decimal point count.

**Step 2.** (i) 4, 3, 0. (ii) 2, 3, 0, 0. (iii) all four. (iv) 6, 0, 0.

**✅ Answer.** $3,\ 4,\ 4,\ 3$

</details>

---

<a id="b2"></a>
### B2 · Rounding off

![B2 Rounding off](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Round to three significant figures: (i) $3.14159$, (ii) $2.678$, (iii) $1.745$, (iv) $1.735$.

**Step 1.** (i) next digit $1$: leave it. (ii) next digit $8$: raise.

**Step 2.** (iii), (iv) exactly $5$ is dropped: make the last kept digit **even** (NCERT rule).

**✅ Answer.** $3.14$; $2.68$; $1.74$; $1.74$

</details>

---

<a id="b3"></a>
### B3 · Converting units

![B3 Converting units](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Convert (i) $72$ km/h to m/s, (ii) $1\ \mathrm{g/cm^3}$ to $\mathrm{kg/m^3}$.

**Step 1.** (i) $72\times\dfrac{1000}{3600}$.

**Step 2.** (ii) $\dfrac{10^{-3}\ \mathrm{kg}}{(10^{-2}\ \mathrm{m})^3}=\dfrac{10^{-3}}{10^{-6}}$.

**✅ Answer.** $20$ m/s; $1000\ \mathrm{kg/m^3}$

</details>

---

<a id="b4"></a>
### B4 · Force, pressure, power

![B4 Force, pressure, power](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write the dimensional formulas of force, pressure and power.

**Step 1.** Force $=ma$: $[\mathrm{MLT^{-2}}]$.

**Step 2.** Pressure $=\dfrac{F}{\text{area}}$, power $=\dfrac{\text{work}}{\text{time}}$.

**✅ Answer.** $[\mathrm{MLT^{-2}}]$; $[\mathrm{ML^{-1}T^{-2}}]$; $[\mathrm{ML^2T^{-3}}]$

</details>

---

<a id="b5"></a>
### B5 · Dimensions of G

![B5 Dimensions of G](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the dimensional formula and SI unit of the gravitational constant $G$, from $F=\dfrac{Gm_1m_2}{r^2}$.

**Step 1.** $G=\dfrac{Fr^2}{m_1m_2}$.

**Step 2.** $[G]=\dfrac{[\mathrm{MLT^{-2}}][\mathrm{L^2}]}{[\mathrm{M^2}]}$.

**✅ Answer.** $[\mathrm{M^{-1}L^3T^{-2}}]$; $\mathrm{N\thinspace m^2/kg^2}$

</details>

---

<a id="b6"></a>
### B6 · Planck's constant

![B6 Planck's constant](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the dimensions of Planck's constant $h$ from $E=h\nu$. Show that they are the same as those of angular momentum $mvr$.

**Step 1.** $[h]=\dfrac{[\mathrm{ML^2T^{-2}}]}{[\mathrm{T^{-1}}]}$.

**Step 2.** $[mvr]=[\mathrm{M}][\mathrm{LT^{-1}}][\mathrm{L}]$.

**✅ Answer.** Both $[\mathrm{ML^2T^{-1}}]$

</details>

---

<a id="b7"></a>
### B7 · Is it consistent?

![B7 Is it consistent?](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Check the dimensions of $v^2=u^2+2as$. Does this prove that the equation is right?

**Step 1.** $[v^2]=[u^2]=[\mathrm{L^2T^{-2}}]$.

**Step 2.** $[as]=[\mathrm{LT^{-2}}][\mathrm{L}]=[\mathrm{L^2T^{-2}}]$. All terms match.

**✅ Answer.** Consistent. But this is **not a proof**: $v^2=u^2+5as$ would pass too

</details>

---

<a id="b8"></a>
### B8 · Adding measured values

![B8 Adding measured values](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Add $12.52$ cm, $0.3$ cm and $6.123$ cm. Give the answer correctly.

**Step 1.** Sum $=18.943$.

**Step 2.** Fewest **decimal places**: one (from $0.3$).

**✅ Answer.** $18.9$ cm

</details>

---

<a id="b9"></a>
### B9 · Multiplying measured values

![B9 Multiplying measured values](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A plate is $4.5$ cm by $3.21$ cm. Find its area to the correct number of significant figures.

**Step 1.** $4.5\times3.21=14.445$.

**Step 2.** Fewest **significant figures**: two (from $4.5$).

**✅ Answer.** $14\ \mathrm{cm^2}$

</details>

---

<a id="b10"></a>
### B10 · Percentage error

![B10 Percentage error](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The length of a rod is $(25.0\pm0.1)$ cm. Find the relative and percentage errors.

**Step 1.** Relative error $=\dfrac{0.1}{25.0}$.

**Step 2.** Multiply by $100$.

**✅ Answer.** $0.004$; $0.4\%$

</details>

---

<a id="b11"></a>
### B11 · Resistances in series

![B11 Resistances in series](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $R_1=(100\pm3)\ \Omega$ and $R_2=(200\pm4)\ \Omega$ are joined in series. Find the total with its error.

**Step 1.** Sum: **absolute** errors add. $\Delta R=3+4$.

**Step 2.** Percentage: $\dfrac{7}{300}\times100$.

**✅ Answer.** $(300\pm7)\ \Omega$, that is $2.3\%$

</details>

---

<a id="b12"></a>
### B12 · A power doubles the error

![B12 A power doubles the error](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $Z=A^2B$. The errors in $A$ and $B$ are $1\%$ and $2\%$. Find the greatest error in $Z$.

**Step 1.** $\dfrac{\Delta Z}{Z}=2\dfrac{\Delta A}{A}+\dfrac{\Delta B}{B}$.

**✅ Answer.** $4\%$

</details>

---

<a id="b13"></a>
### B13 · Newton to dyne

![B13 Newton to dyne](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Convert $1$ newton to dyne ($\mathrm{g\thinspace cm/s^2}$).

**Step 1.** $1\ \mathrm{N}=1\ \mathrm{kg\thinspace m/s^2}=(10^3\ \mathrm{g})(10^2\ \mathrm{cm})/\mathrm{s^2}$.

**✅ Answer.** $10^5$ dyne

</details>

---

<a id="b14"></a>
### B14 · Reading a vernier

![B14 Reading a vernier](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** One main-scale division is $1$ mm, and $10$ vernier divisions equal $9$ main-scale divisions. Find the least count and the reading shown. There is no zero error. *(See the figure on the card.)*

**Step 1.** Least count $=1-0.9=0.1$ mm.

**Step 2.** The vernier zero is just past $32$ mm. The 7th vernier line meets a main-scale line.

**Step 3.** $32+7(0.1)$.

**✅ Answer.** $0.1$ mm; $32.7$ mm

</details>

---

<a id="b15"></a>
### B15 · Reading a screw gauge

![B15 Reading a screw gauge](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A screw gauge has pitch $1$ mm and $100$ circular divisions. The main scale shows $3$ mm and the 45th circular division is on the line. Find the diameter. There is no zero error.

**Step 1.** Least count $=\dfrac{1}{100}=0.01$ mm.

**Step 2.** $3+45(0.01)$.

**✅ Answer.** $3.45$ mm

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Viscosity

![M1 Viscosity](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The drag on a small ball is $F=6\pi\eta rv$. Find the dimensions of $\eta$. Its CGS unit is the poise ($\mathrm{g\thinspace cm^{-1}s^{-1}}$). How many SI units is one poise?

> [!TIP]
> 🧭 **Think first.** $6\pi$ is a pure number. Drop it and solve for $\eta$.

**Step 1.** $[\eta]=\dfrac{[\mathrm{MLT^{-2}}]}{[\mathrm{L}][\mathrm{LT^{-1}}]}=[\mathrm{ML^{-1}T^{-1}}]$.

**Step 2.** $1\ \mathrm{poise}=\dfrac{10^{-3}\ \mathrm{kg}}{(10^{-2}\ \mathrm m)(1\ \mathrm s)}$.

**✅ Answer.** $[\mathrm{ML^{-1}T^{-1}}]$; $0.1\ \mathrm{kg\thinspace m^{-1}s^{-1}}$

> [!WARNING]
> **Trap.** Forgetting that a length in the denominator turns $10^{-2}$ into $10^{+2}$.

</details>

---

<a id="m2"></a>
### M2 · Constants inside an equation

![M2 Constants inside an equation](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The velocity of a particle is $v=at+\dfrac{b}{t+c}$, where $t$ is time. Find the dimensions of $a$, $b$ and $c$.

> [!TIP]
> 🧭 **Think first.** Only like quantities can be added. Start with $t+c$.

**Step 1.** $c$ is added to $t$: $[c]=[\mathrm{T}]$.

**Step 2.** $[at]=[\mathrm{LT^{-1}}]\Rightarrow[a]=[\mathrm{LT^{-2}}]$.

**Step 3.** $\dfrac{[b]}{[\mathrm{T}]}=[\mathrm{LT^{-1}}]\Rightarrow[b]=[\mathrm{L}]$.

**✅ Answer.** $[\mathrm{LT^{-2}}]$; $[\mathrm{L}]$; $[\mathrm{T}]$

> [!WARNING]
> **Trap.** Giving $b$ the dimensions of velocity. It is $b$ divided by a time that is a velocity.

</details>

---

<a id="m3"></a>
### M3 · A real gas

![M3 A real gas](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** For a fixed sample of gas, $\left(P+\dfrac{a}{V^2}\right)(V-b)=\text{constant}\times T$. Here $P$ is pressure and $V$ is volume. Find the dimensions of $a$, $b$ and $\dfrac ab$.

> [!TIP]
> 🧭 **Think first.** Each bracket must contain like quantities.

**Step 1.** $[b]=[V]=[\mathrm{L^3}]$.

**Step 2.** $[a]=[P][V^2]=[\mathrm{ML^{-1}T^{-2}}][\mathrm{L^6}]=[\mathrm{ML^5T^{-2}}]$.

**Step 3.** $\left[\dfrac ab\right]=[\mathrm{ML^2T^{-2}}]$, the dimensions of energy.

**✅ Answer.** $[\mathrm{ML^5T^{-2}}]$; $[\mathrm{L^3}]$; $[\mathrm{ML^2T^{-2}}]$

> [!WARNING]
> **Trap.** Writing $[a]=[P]$. It is $a/V^2$ that is a pressure.

</details>

---

<a id="m4"></a>
### M4 · Density of a cube

![M4 Density of a cube](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A cube has mass $(10.0\pm0.1)$ g and side $(2.00\pm0.01)$ cm. Find its density with the error.

> [!TIP]
> 🧭 **Think first.** $\rho=\dfrac{m}{\ell^3}$. The side is cubed, so its error counts three times.

**Step 1.** $\rho=\dfrac{10.0}{8.00}=1.25\ \mathrm{g/cm^3}$.

**Step 2.** $\dfrac{\Delta\rho}{\rho}=\dfrac{0.1}{10.0}+3\cdot\dfrac{0.01}{2.00}=1\%+1.5\%=2.5\%$.

**Step 3.** $\Delta\rho=0.025\times1.25=0.03$.

**✅ Answer.** $(1.25\pm0.03)\ \mathrm{g/cm^3}$, error $2.5\%$

> [!WARNING]
> **Trap.** Subtracting the side's error because it is in the denominator. Errors always add.

</details>

---

<a id="m5"></a>
### M5 · Finding g with a pendulum

![M5 Finding g with a pendulum](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A pendulum has length $(100.0\pm0.1)$ cm. The time for $20$ swings is $(40.0\pm0.1)$ s. Find $g$ with its error. $(\pi^2=9.87)$

> [!TIP]
> 🧭 **Think first.** $g=\dfrac{4\pi^2\ell}{T^2}$. The percentage error in $T$ is the same as that in the time for $20$ swings.

**Step 1.** $T=2.00$ s: $g=\dfrac{4(9.87)(1.000)}{4.00}=9.87\ \mathrm{m/s^2}$.

**Step 2.** $\dfrac{\Delta g}{g}=\dfrac{0.1}{100.0}+2\cdot\dfrac{0.1}{40.0}=0.1\%+0.5\%=0.6\%$.

**Step 3.** $\Delta g=0.006\times9.87$.

**✅ Answer.** $(9.87\pm0.06)\ \mathrm{m/s^2}$

> [!WARNING]
> **Trap.** Using $\Delta T=0.1$ s for one swing. Timing $20$ swings makes it $0.005$ s.

</details>

---

<a id="m6"></a>
### M6 · Volume of a sphere

![M6 Volume of a sphere](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The radius of a sphere is $(2.1\pm0.1)$ cm. Find the percentage error in its volume and in its surface area.

> [!TIP]
> 🧭 **Think first.** $V\propto r^3$, area $\propto r^2$. The numbers $\tfrac43\pi$ and $4\pi$ have no error.

**Step 1.** $\dfrac{\Delta r}{r}=\dfrac{0.1}{2.1}=4.76\%$.

**Step 2.** Volume: $3\times4.76\%$. Area: $2\times4.76\%$.

**✅ Answer.** $14.3\%$; $9.5\%$

> [!WARNING]
> **Trap.** Rounding $4.76\%$ to $5\%$ too early.

</details>

---

<a id="m7"></a>
### M7 · Mean of several readings

![M7 Mean of several readings](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The time for $20$ swings is measured four times: $39.6,\ 39.9,\ 39.5,\ 40.0$ s. Find the time for one swing with its mean absolute error.

> [!TIP]
> 🧭 **Think first.** Mean first, then the mean of the deviations. Divide both by $20$ at the end.

**Step 1.** Mean $=\dfrac{159.0}{4}=39.75$ s.

**Step 2.** Deviations: $0.15,\ 0.15,\ 0.25,\ 0.25$. Mean $=0.20$ s.

**Step 3.** One swing: $\dfrac{39.75}{20}=1.9875$ s, $\dfrac{0.20}{20}=0.01$ s.

**✅ Answer.** $(1.99\pm0.01)$ s

> [!WARNING]
> **Trap.** Adding the deviations with signs. That always gives zero.

</details>

---

<a id="m8"></a>
### M8 · Four measured quantities

![M8 Four measured quantities](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $P=\dfrac{a^3b^2}{\sqrt c\thinspace d}$. The errors in $a,b,c,d$ are $1\%,2\%,3\%,4\%$. Find the greatest percentage error in $P$. Which quantity should be measured better first?

> [!TIP]
> 🧭 **Think first.** Multiply each error by the size of its power. Then add everything.

**Step 1.** $3(1)+2(2)+\tfrac12(3)+1(4)=3+4+1.5+4$.

**Step 2.** $b$ and $d$ contribute most, $4\%$ each.

**✅ Answer.** $12.5\%$; $b$ and $d$

> [!WARNING]
> **Trap.** Using a power of $2$ for $\sqrt c$, or giving $c$ and $d$ a minus sign.

</details>

---

<a id="m9"></a>
### M9 · Deriving the pendulum law

![M9 Deriving the pendulum law](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The period $T$ of a pendulum may depend on its length $\ell$, on $g$ and on the mass $m$. Find the form of the law.

> [!TIP]
> 🧭 **Think first.** Assume $T=k\thinspace \ell^xg^ym^z$ and match the powers of M, L and T.

**Step 1.** $[\mathrm{T}]=[\mathrm{L}]^x[\mathrm{LT^{-2}}]^y[\mathrm{M}]^z$.

**Step 2.** M: $z=0$. T: $-2y=1$. L: $x+y=0$.

**Step 3.** $y=-\tfrac12$, $x=\tfrac12$.

**✅ Answer.** $T=k\sqrt{\dfrac{\ell}{g}}$, independent of mass

> [!WARNING]
> **Trap.** Claiming the method gives $2\pi$. The constant $k$ must come from theory or experiment.

</details>

---

<a id="m10"></a>
### M10 · Vibrating string

![M10 Vibrating string](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The frequency $f$ of a string depends on its tension $F$, length $L$ and mass per unit length $\mu$. Find the form. What happens to $f$ if the tension is made four times?

> [!TIP]
> 🧭 **Think first.** $[\mu]=[\mathrm{ML^{-1}}]$, not $[\mathrm{M}]$.

**Step 1.** $[\mathrm{T^{-1}}]=[\mathrm{MLT^{-2}}]^x[\mathrm{L}]^y[\mathrm{ML^{-1}}]^z$.

**Step 2.** T: $x=\tfrac12$. M: $z=-\tfrac12$. L: $x+y-z=0\Rightarrow y=-1$.

**Step 3.** $f\propto\sqrt F$.

**✅ Answer.** $f=\dfrac kL\sqrt{\dfrac F\mu}$; it doubles

> [!WARNING]
> **Trap.** Using the total mass for $\mu$.

</details>

---

<a id="m11"></a>
### M11 · A new system of units

![M11 A new system of units](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In a new system the units of mass, length and time are $10$ kg, $1$ km and $1$ minute. What is the value of $1$ joule in this system?

> [!TIP]
> 🧭 **Think first.** $n_2=n_1\left(\dfrac{M_1}{M_2}\right)^a\left(\dfrac{L_1}{L_2}\right)^b\left(\dfrac{T_1}{T_2}\right)^c$ with the powers of energy.

**Step 1.** Energy $[\mathrm{ML^2T^{-2}}]$: $a=1,\ b=2,\ c=-2$.

**Step 2.** $n_2=\left(\dfrac{1}{10}\right)\left(\dfrac{1}{1000}\right)^2\left(\dfrac{1}{60}\right)^{-2}$.

**Step 3.** $=0.1\times10^{-6}\times3600$.

**✅ Answer.** $3.6\times10^{-4}$ new units

> [!WARNING]
> **Trap.** Turning the ratios upside down. A bigger unit must give a smaller number.

</details>

---

<a id="m12"></a>
### M12 · Vernier with positive zero error

![M12 Vernier with positive zero error](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A vernier has least count $0.1$ mm. With the jaws closed, the vernier zero is to the **right** of the main zero and the 4th vernier line coincides. With an object the reading is $25$ mm and the 6th line coincides. Find the true length.

> [!TIP]
> 🧭 **Think first.** With nothing between the jaws it already reads something positive. Every reading is too big by that much.

**Step 1.** Zero error $=+4(0.1)=+0.4$ mm.

**Step 2.** Observed: $25+0.6=25.6$ mm.

**Step 3.** True $=25.6-(+0.4)$.

**✅ Answer.** $25.2$ mm

> [!WARNING]
> **Trap.** Adding the zero error. True reading = observed reading **minus** zero error.

</details>

---

<a id="m13"></a>
### M13 · Vernier with negative zero error

![M13 Vernier with negative zero error](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A vernier has $10$ divisions and least count $0.1$ mm. With the jaws closed, the vernier zero is to the **left** of the main zero and the 7th line coincides. An object reads $10.4$ mm. Find its true length.

> [!TIP]
> 🧭 **Think first.** For a negative zero error count the divisions **from the other end**.

**Step 1.** Zero error $=-(10-7)(0.1)=-0.3$ mm.

**Step 2.** True $=10.4-(-0.3)$.

**✅ Answer.** $10.7$ mm

> [!WARNING]
> **Trap.** Taking the zero error as $-0.7$ mm.

</details>

---

<a id="m14"></a>
### M14 · Screw gauge with zero error

![M14 Screw gauge with zero error](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A screw gauge has pitch $0.5$ mm and $50$ circular divisions. When closed it reads $+0.03$ mm. For a wire the main scale shows $2.5$ mm and the 20th circular division is on the line. Find the diameter and the percentage error due to the least count.

> [!TIP]
> 🧭 **Think first.** Least count = pitch ÷ number of circular divisions.

**Step 1.** Least count $=\dfrac{0.5}{50}=0.01$ mm.

**Step 2.** Observed $=2.5+0.20=2.70$ mm. True $=2.70-0.03$.

**Step 3.** $\dfrac{0.01}{2.67}\times100$.

**✅ Answer.** $2.67$ mm; $0.37\%$

> [!WARNING]
> **Trap.** Assuming the pitch is always $1$ mm.

</details>

---

<a id="m15"></a>
### M15 · Small difference, big error

![M15 Small difference, big error](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two rods are $(5.0\pm0.1)$ cm and $(4.8\pm0.1)$ cm long. Find the percentage error in each length and in their difference.

> [!TIP]
> 🧭 **Think first.** Absolute errors add even when you subtract.

**Step 1.** Each rod: about $2\%$.

**Step 2.** Difference $=0.2$ cm, error $=0.1+0.1=0.2$ cm.

**✅ Answer.** $2\%$, $2.1\%$; difference $(0.2\pm0.2)$ cm, that is $100\%$

> [!WARNING]
> **Trap.** Subtracting the errors to get $(0.2\pm0)$ cm.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Resistances in parallel

![A1 Resistances in parallel](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $R_1=(100\pm3)\ \Omega$ and $R_2=(200\pm4)\ \Omega$ are joined in parallel. Find the combined resistance with its error.

> [!TIP]
> 🧭 **Think first.** In $\dfrac{R_1R_2}{R_1+R_2}$ the same quantities appear twice. Start from $\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}$, where each appears once.

**Step 1.** $R=\dfrac{20000}{300}=66.7\ \Omega$.

**Step 2.** Differentiate: $\dfrac{\Delta R}{R^2}=\dfrac{\Delta R_1}{R_1^2}+\dfrac{\Delta R_2}{R_2^2}$.

**Step 3.** $\Delta R=(66.7)^2\left(\dfrac{3}{10^4}+\dfrac{4}{4\times10^4}\right)=4444(4\times10^{-4})=1.8\ \Omega$.

**✅ Answer.** $(66.7\pm1.8)\ \Omega$, that is $2.7\%$

> [!WARNING]
> **Trap.** Adding the relative errors of product and sum: $3\%+2\%+2.3\%=7.3\%$. It counts the same errors twice.

</details>

---

<a id="a2"></a>
### A2 · Focal length

![A2 Focal length](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* For a mirror, object and image distances have sizes $u=(50.0\pm0.5)$ cm and $v=(20.0\pm0.2)$ cm, with $\dfrac1f=\dfrac1u+\dfrac1v$ (sizes only). Find $f$ with its error.

> [!TIP]
> 🧭 **Think first.** Same structure as resistances in parallel.

**Step 1.** $f=\dfrac{50.0\times20.0}{70.0}=14.3$ cm.

**Step 2.** $\Delta f=f^2\left(\dfrac{\Delta u}{u^2}+\dfrac{\Delta v}{v^2}\right)=204\left(\dfrac{0.5}{2500}+\dfrac{0.2}{400}\right)$.

**Step 3.** $=204(0.0002+0.0005)=0.14$ cm.

**✅ Answer.** $(14.3\pm0.1)$ cm

> [!WARNING]
> **Trap.** Writing $\Delta f=\Delta u+\Delta v$. It is $\dfrac1f$ that is a sum, not $f$.

</details>

---

<a id="a3"></a>
### A3 · Units made from nature

![A3 Units made from nature](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* The speed of light $c$, gravitational constant $G$ and Planck's constant $h$ are chosen as base quantities. Then the dimensions of<br>(A) length are those of $\sqrt{\dfrac{hG}{c^3}}$<br>(B) mass are those of $\sqrt{\dfrac{hc}{G}}$<br>(C) time are those of $\sqrt{\dfrac{hG}{c^5}}$<br>(D) energy are those of $\sqrt{\dfrac{hc^3}{G}}$

> [!TIP]
> 🧭 **Think first.** $[c]=[\mathrm{LT^{-1}}]$, $[G]=[\mathrm{M^{-1}L^3T^{-2}}]$, $[h]=[\mathrm{ML^2T^{-1}}]$. Work out $hG$ and $\dfrac hG$ first.

**Step 1.** $[hG]=[\mathrm{L^5T^{-3}}]$. Divide by $c^3$: $[\mathrm{L^2}]$. **(A) true.**

**Step 2.** $\left[\dfrac hG\right]=[\mathrm{M^2L^{-1}T}]$. Multiply by $c$: $[\mathrm{M^2}]$. **(B) true.**

**Step 3.** $\left[\dfrac{hG}{c^5}\right]=[\mathrm{T^2}]$. **(C) true.**

**Step 4.** Energy $=mc^2=\sqrt{\dfrac{hc}{G}}\cdot c^2=\sqrt{\dfrac{hc^5}{G}}$. **(D) false.**

**✅ Answer.** A, B, C

> [!WARNING]
> **Trap.** Solving three equations for each option. Combining known results, as in the last step, is much faster.

</details>

---

<a id="a4"></a>
### A4 · Two unusual verniers

![A4 Two unusual verniers](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Both callipers have $1$ mm main-scale divisions and $10$ vernier divisions. In $C_1$ the $10$ vernier divisions equal $9$ main divisions. In $C_2$ they equal $11$ main divisions. In both, the vernier zero lies between $34$ and $35$ mm and the 6th vernier line coincides. Find the two readings.

> [!TIP]
> 🧭 **Think first.** Do not use a formula for $C_2$. The coinciding line gives: reading $+\ 6\times$ (one vernier division) $=$ a whole number of mm.

**Step 1.** $C_1$: one vernier division $=0.9$ mm. $x+5.4=$ whole number $\Rightarrow x=40-5.4=34.6$ mm.

**Step 2.** $C_2$: one vernier division $=1.1$ mm. $x+6.6=$ whole number $\Rightarrow x=41-6.6=34.4$ mm.

**✅ Answer.** $34.6$ mm; $34.4$ mm

> [!WARNING]
> **Trap.** Using $34+6(0.1)$ for $C_2$. When the vernier divisions are longer, count from the other end: $34+(10-6)(0.1)$.

</details>

---

<a id="a5"></a>
### A5 · Surface area of a wire

![A5 Surface area of a wire](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A wire is $(4.2\pm0.1)$ cm long. A screw gauge of pitch $1$ mm with $100$ divisions shows $2$ mm on the main scale and $35$ on the circular scale. Find the curved surface area to the correct significant figures, and its percentage error.

> [!TIP]
> 🧭 **Think first.** Area $=\pi d\ell$. Keep $d$ and $\ell$ in the same unit.

**Step 1.** $d=2+0.35=2.35$ mm $=0.235$ cm, error $0.001$ cm.

**Step 2.** $\pi(0.235)(4.2)=3.1008\ \mathrm{cm^2}$. $\ell$ has two significant figures.

**Step 3.** $\dfrac{0.001}{0.235}+\dfrac{0.1}{4.2}=0.43\%+2.38\%$.

**✅ Answer.** $3.1\ \mathrm{cm^2}$; $2.8\%$

> [!WARNING]
> **Trap.** Giving three figures because $d$ has three. The weakest measurement decides.

</details>

---

<a id="a6"></a>
### A6 · The same quantity twice

![A6 The same quantity twice](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A ratio is $r=\dfrac{a}{1+a}$ with $a=0.25\pm0.01$. Find $r$ with its error.

> [!TIP]
> 🧭 **Think first.** $a$ is in the top and the bottom. When $a$ is too big, both are too big, and part of the error cancels. So differentiate.

**Step 1.** $r=\dfrac{0.25}{1.25}=0.200$.

**Step 2.** $\dfrac{dr}{da}=\dfrac{(1+a)-a}{(1+a)^2}=\dfrac{1}{(1+a)^2}$.

**Step 3.** $\Delta r=\dfrac{0.01}{(1.25)^2}=0.0064$.

**✅ Answer.** $0.200\pm0.006$

> [!WARNING]
> **Trap.** Adding relative errors of top and bottom gives $0.0096$. The rule needs **independent** quantities.

</details>

---

<a id="a7"></a>
### A7 · Error inside an exponential

![A7 Error inside an exponential](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $Q(t)=A^2e^{-\alpha t}$ with $\alpha=0.3\ \mathrm{s^{-1}}$ known exactly. The errors in $A$ and $t$ are $1\%$ and $2\%$. Find the percentage error in $Q$ at $t=5$ s.

> [!TIP]
> 🧭 **Think first.** Take the logarithm, then differentiate.

**Step 1.** $\ln Q=2\ln A-\alpha t\Rightarrow\dfrac{\Delta Q}{Q}=2\dfrac{\Delta A}{A}+\alpha\thinspace \Delta t$.

**Step 2.** $\Delta t=2\%$ of $5=0.1$ s.

**Step 3.** $2(1\%)+0.3(0.1)=2\%+3\%$.

**✅ Answer.** $5\%$

> [!WARNING]
> **Trap.** Adding $2\%$ for $t$. In an exponent the **absolute** error of $t$ matters.

</details>

---

<a id="a8"></a>
### A8 · Kepler's law from dimensions

![A8 Kepler's law from dimensions](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* The period $T$ of a satellite depends on the radius $r$ of its orbit, the mass $M$ of the planet and $G$. Find the law. If one satellite of a planet has $4$ times the orbit radius of another, find the ratio of their periods.

> [!TIP]
> 🧭 **Think first.** The unknown constant cancels in a ratio. That is where this method is most useful.

**Step 1.** $[\mathrm{T}]=[\mathrm{L}]^x[\mathrm{M}]^y[\mathrm{M^{-1}L^3T^{-2}}]^z$.

**Step 2.** T: $z=-\tfrac12$. M: $y=z=-\tfrac12$. L: $x+3z=0\Rightarrow x=\tfrac32$.

**Step 3.** $T\propto r^{3/2}$: ratio $4^{3/2}$.

**✅ Answer.** $T=k\sqrt{\dfrac{r^3}{GM}}$; $8:1$

> [!WARNING]
> **Trap.** Trying to find the period itself. Without $k$ only ratios can be found.

</details>

---

<a id="a9"></a>
### A9 · Radius of an explosion

![A9 Radius of an explosion](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* The radius $R$ of a strong blast wave depends on the energy $E$ released, the air density $\rho$ and the time $t$. Find the law. Two explosions are photographed at the same time after they start. One has twice the radius. How many times bigger is its energy?

> [!TIP]
> 🧭 **Think first.** Three unknown powers, three equations.

**Step 1.** $[\mathrm{L}]=[\mathrm{ML^2T^{-2}}]^x[\mathrm{ML^{-3}}]^y[\mathrm{T}]^z$.

**Step 2.** M: $x+y=0$. L: $2x-3y=1\Rightarrow x=\tfrac15,\ y=-\tfrac15$. T: $z=2x=\tfrac25$.

**Step 3.** $E\propto R^5$ at the same $t$ and $\rho$: $2^5$.

**✅ Answer.** $R=k\left(\dfrac{Et^2}{\rho}\right)^{1/5}$; $32$ times

> [!WARNING]
> **Trap.** Guessing $E\propto R^3$ from the volume.

</details>

---

<a id="a10"></a>
### A10 · Flow through a pipe

![A10 Flow through a pipe](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* The volume of liquid flowing per second through a pipe depends on the pressure drop per unit length $\dfrac p\ell$, the radius $r$ and the viscosity $\eta$. Find the law. By what factor does the flow fall if the radius is halved?

> [!TIP]
> 🧭 **Think first.** With $p$ and $\ell$ separate there are four unknown powers but only three equations. Using $\dfrac p\ell$ as one quantity makes it solvable.

**Step 1.** $\left[\dfrac p\ell\right]=[\mathrm{ML^{-2}T^{-2}}]$, $[\eta]=[\mathrm{ML^{-1}T^{-1}}]$, flow $[\mathrm{L^3T^{-1}}]$.

**Step 2.** M: $x+z=0$. T: $-2x-z=-1\Rightarrow x=1,\ z=-1$.

**Step 3.** L: $-2x+y-z=3\Rightarrow y=4$.

**✅ Answer.** Flow $=k\thinspace \dfrac{pr^4}{\eta\ell}$; $16$ times less

> [!WARNING]
> **Trap.** Expecting $r^2$ from the area. The speed itself also grows as $r^2$.

</details>

---

<a id="a11"></a>
### A11 · Which pairs match?

![A11 Which pairs match?](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* Which pairs have the same dimensions?<br>(A) Torque and energy<br>(B) Surface tension and spring constant<br>(C) Pressure and energy per unit volume<br>(D) Impulse and force

> [!TIP]
> 🧭 **Think first.** Write each one from its defining formula.

**Step 1.** Torque $=rF$, energy $=Fs$: both $[\mathrm{ML^2T^{-2}}]$. **(A) true.**

**Step 2.** Force per length for both: $[\mathrm{MT^{-2}}]$. **(B) true.**

**Step 3.** $\dfrac{[\mathrm{ML^2T^{-2}}]}{[\mathrm{L^3}]}=[\mathrm{ML^{-1}T^{-2}}]$. **(C) true.**

**Step 4.** Impulse = force × time. **(D) false.**

**✅ Answer.** A, B, C

> [!WARNING]
> **Trap.** Concluding that torque **is** energy. Same dimensions do not mean the same quantity.

</details>

---

<a id="a12"></a>
### A12 · Matching: constants

![A12 Matching: constants](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Match each quantity with its dimensions.
>
> | Quantity | Dimensions |
> |---|---|
> | (P) Boltzmann constant, energy $=k_BT$ | (1) $[\mathrm{ML^2T^{-1}}]$ |
> | (Q) Coefficient of viscosity | (2) $[\mathrm{MLT^{-3}K^{-1}}]$ |
> | (R) Planck's constant | (3) $[\mathrm{ML^2T^{-2}K^{-1}}]$ |
> | (S) Thermal conductivity, $\dfrac{Q}{t}=\dfrac{\kappa A\thinspace \Delta\theta}{d}$ | (4) $[\mathrm{ML^{-1}T^{-1}}]$ |

> [!TIP]
> 🧭 **Think first.** Solve each formula for the constant. $Q$ in the last one is heat, an energy.

**Step 1.** P: energy ÷ temperature → 3.

**Step 2.** Q: from $F=6\pi\eta rv$ → 4.

**Step 3.** R: energy ÷ frequency → 1.

**Step 4.** S: $\dfrac{[\mathrm{ML^2T^{-3}}][\mathrm{L}]}{[\mathrm{L^2}][\mathrm{K}]}=[\mathrm{MLT^{-3}K^{-1}}]$ → 2.

**✅ Answer.** P→3, Q→4, R→1, S→2

> [!WARNING]
> **Trap.** Mixing up temperature K with time T.

</details>

---

<a id="a13"></a>
### A13 · A number hidden in nature

![A13 A number hidden in nature](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* From Coulomb's law $F=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r^2}$ find the dimensions of $\varepsilon_0$. Then find the dimensions of $\dfrac{e^2}{\varepsilon_0hc}$, where $e$ is charge.

> [!TIP]
> 🧭 **Think first.** Charge = current × time: $[\mathrm{AT}]$.

**Step 1.** $[\varepsilon_0]=\dfrac{[\mathrm{A^2T^2}]}{[\mathrm{MLT^{-2}}][\mathrm{L^2}]}=[\mathrm{M^{-1}L^{-3}T^4A^2}]$.

**Step 2.** $[hc]=[\mathrm{ML^2T^{-1}}][\mathrm{LT^{-1}}]=[\mathrm{ML^3T^{-2}}]$.

**Step 3.** $[\varepsilon_0hc]=[\mathrm{T^2A^2}]=[e^2]$.

**✅ Answer.** $[\mathrm{M^{-1}L^{-3}T^4A^2}]$; the second is dimensionless

> [!WARNING]
> **Trap.** Treating $4\pi$ as if it had dimensions.

</details>

---

<a id="a14"></a>
### A14 · How many swings should I count?

![A14 How many swings should I count?](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* You want $g$ to within $1\%$. The pendulum is $(100.0\pm0.1)$ cm long and its period is about $2$ s. Your timing error is $0.1$ s, whatever the total time. Find the least number of swings to count.

> [!TIP]
> 🧭 **Think first.** Timing $n$ swings divides the timing error among them.

**Step 1.** $\dfrac{\Delta g}{g}=\dfrac{\Delta\ell}{\ell}+2\dfrac{\Delta t}{t}$ with $t=2n$ s.

**Step 2.** $0.1\%+2\cdot\dfrac{0.1}{2n}\le1\%\Rightarrow\dfrac{0.1}{n}\le0.009$.

**Step 3.** $n\ge11.1$.

**✅ Answer.** $12$ swings

> [!WARNING]
> **Trap.** Rounding $11.1$ down to $11$. Then the error is just above $1\%$.

</details>

---

<a id="a15"></a>
### A15 · Young's modulus of a wire

![A15 Young's modulus of a wire](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Paragraph)* $Y=\dfrac{4MgL}{\pi d^2\ell}$. In an experiment $M=2.00$ kg and $g=9.8\ \mathrm{m/s^2}$ are taken as exact, $L=(2.000\pm0.001)$ m, diameter $d=(0.50\pm0.01)$ mm and extension $\ell=(1.25\pm0.02)$ mm. Find $Y$, its error, and the measurement that should be improved first.

> [!TIP]
> 🧭 **Think first.** Find the percentage error from each quantity separately. Then you see the culprit.

**Step 1.** $Y=\dfrac{4(2.00)(9.8)(2.000)}{\pi(0.50\times10^{-3})^2(1.25\times10^{-3})}=1.6\times10^{11}\ \mathrm{N/m^2}$.

**Step 2.** $L$: $0.05\%$. $d$: $2\times2\%=4\%$. $\ell$: $1.6\%$. Total $5.65\%$.

**Step 3.** $\Delta Y=0.0565\times1.6\times10^{11}=0.09\times10^{11}$.

**✅ Answer.** $(1.6\pm0.1)\times10^{11}\ \mathrm{N/m^2}$; improve $d$

> [!WARNING]
> **Trap.** Improving $L$ because it is the easiest. It hardly contributes.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (coaching sheets, PYQs, test series). I'll add a
> full **🧭 Strategy + step-by-step solution** in this style and tag each with its difficulty and sub-topic
> (dimensions / homogeneity / sig-fig / error-propagation / dimensional-method).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will be solved
> and logged here with the date.

<!--
TEMPLATE for each entry:

### Q1 · <short title> · <🟢/🟡/🔴> · <dimensions/homogeneity/sig-fig/error/method>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
