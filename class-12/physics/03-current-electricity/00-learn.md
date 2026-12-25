# Current Electricity — Learn It Step by Step

> **Start here if the chapter is new for you.** From slow electrons to whole circuits with cells, bridges and capacitors.
> You need only: potential (height) from Chapter 2, the electron charge $e=1.6\cdot10^{-19}$ C, and equations with one unknown.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [What flows in a wire?](#l1)
2. [The slow march of the electrons](#l2) 🎬
3. [Why wires resist](#l3) 🎬
4. [Hot wires and bent graphs](#l4)
5. [One after the other, side by side](#l5) 🎬
6. [Heat and light](#l6) 🎬
7. [The real cell](#l7) 🎬
8. [Cells in a team](#l8)
9. [Kirchhoff: walk around once](#l9) 🎬
10. [The bridge: looking for zero](#l10) 🎬
11. [Meters that do not disturb](#l11)
12. [Networks that look terrible](#l12)
13. [A capacitor joins the circuit](#l13) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. What flows in a wire?

![1. What flows in a wire?](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Stand at a river and count the litres that pass each second. In a wire we count the **charge** that passes each second. That is the current.


**🤔 Think**

1. Charge per time: $I=\frac Qt$. If it changes: $I=\frac{dQ}{dt}$.
2. No branch: nothing can get lost or pile up. So $I$ is the same in thick and thin parts.
3. In metals only electrons move. They run from $-$ to $+$. By an old agreement we draw the current from $+$ to $-$.
4. Thin part: the same current on a smaller area. $J=\frac IA$ is larger there.

**⭐ Result**

$$\boxed{I=\frac{dQ}{dt}\qquad Q=\int I\thinspace dt\qquad J=\frac IA}$$

Unit: $1$ ampere $=1$ coulomb per second.

**🔍 Test it**

$1$ A: $\frac1{1.6\cdot10^{-19}}=6\cdot10^{18}$ electrons per second. A huge number, because $e$ is tiny. Correct.

**⚠️ A common wrong idea**

"Behind the lamp less current flows, because the lamp uses it up." The current is the **same** before and behind the lamp. What is used up is height (potential).

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two amperes go into a black box through one wire. How much must come out through the others?

*Answer:* Together exactly $2$ A. Charge cannot stay in the box.

**Step 1 (easy).** $90$ C pass in half a minute. Find the current.

*Answer:* $\frac{90}{30}=\mathbf3$ **A**.

**Step 2 (medium).** The current grows as $I=2+6t$ (A, s). How much charge passes in the first $2$ s?

*Answer:* $2t+3t^2=4+12=\mathbf{16}$ **C**.

**Step 3 (hard).** In a hydrogen atom one electron runs $6.6\cdot10^{15}$ times per second around the proton. Which current is this?

*Answer:* $I=ef=1.6\cdot10^{-19}\cdot6.6\cdot10^{15}=\mathbf{1.06\cdot10^{-3}}$ **A**.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--counting-electrons) · [B15](./02-solved-numericals.md#b15--current-density) · [P1](./03-practice.md#p1--one-minute) · [P22](./03-practice.md#p22--field-in-the-wire) · [P33](./03-practice.md#p33--density-with-r-squared) · [P43](./03-practice.md#p43--falling-current) · [M11](./02-solved-numericals.md#m11--more-at-the-edge)

---

<a id="l2"></a>
## 2. The slow march of the electrons

![2. The slow march of the electrons](./assets/learn/l2.webp)

🎬 **Moving picture.** Without a field the electrons only zigzag. With a field the whole swarm shifts slowly, against the field.

![Moving picture: drift](./assets/anim/drift.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Switch on: the lamp shines at once. Yet the electrons in the wire move forward slower than a snail: a tenth of a millimetre per second! How do both fit together?


**🤔 Think**

1. Without a field the electrons fly around at a million metres per second, but in all directions. Mean: zero.
2. The field pushes each one a little: $a=\frac{eE}m$. After a time $\tau$ it hits an ion and starts again.
3. Mean extra speed: $v_d=\frac{eE\tau}m$.
4. Count: in $1$ s all electrons in a piece of length $v_d$ pass: $n\cdot Av_d$ electrons.
5. The lamp shines at once because the **field** is everywhere at once. The wire is always full, like a full water hose.

**⭐ Result**

$$\boxed{I=neAv_d\qquad v_d=\frac{eE\tau}m}$$

**🔍 Test it**

Thinner wire, same $I$: $v_d$ must be larger. Water does the same in a narrow river. Correct.

**⚠️ A common wrong idea**

"The electrons run from the power station to my lamp." In an hour they creep less than half a metre.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $v_d$ so small although the current is large?

*Answer:* Because there are so many: nearly $10^{29}$ free electrons in a cubic metre.

**Step 1 (easy).** The current in a wire is tripled. How does the drift speed change?

*Answer:* $v_d\propto I$: $\mathbf3$ **times**.

**Step 2 (medium).** A wire of diameter $d$ is joined to one with $2d$. Compare the drift speeds.

*Answer:* Area $1:4$, same $I$: $\mathbf{4:1}$.

**Step 3 (hard).** A copper wire has $\tau=2.5\cdot10^{-14}$ s. Which field gives a drift of $1$ mm/s? ($\frac em=1.76\cdot10^{11}$ C/kg)

*Answer:* $E=\frac{v_d}{(e/m)\tau}=\frac{10^{-3}}{4.4\cdot10^{-3}}=\mathbf{0.23}$ **V/m**.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--slow-electrons) · [P10](./03-practice.md#p10--double-voltage) · [P11](./03-practice.md#p11--double-length) · [A13](./02-solved-numericals.md#a13--thick-and-thin)

---

<a id="l3"></a>
## 3. Why wires resist

![3. Why wires resist](./assets/learn/l3.webp)

🎬 **Moving picture.** The wire is pulled longer. The amount of metal stays, so it gets thinner. The resistance grows with the square of the length.

![Moving picture: stretch](./assets/anim/stretch.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Blow through a short wide straw, then through a long thin one. The long thin one is hard work. A wire is a straw for electrons.


**🤔 Think**

1. Twice as long: twice as many collisions: $R\propto L$.
2. Twice the area: two ways side by side: $R\propto\frac1A$.
3. The rest is the material: $\rho$.
4. **Stretch** a wire: $L$ grows and $A$ shrinks, because $LA$ stays. Both make $R$ larger: $R\propto L^2$.
5. Odd shape: cut it into thin slices and add.

**⭐ Result**

$$\boxed{V=IR\qquad R=\frac{\rho L}A\qquad\text{stretched: }R\propto L^2}$$

**🔍 Test it**

Two equal wires in a row are one wire of double length: $2R$. Correct.

**⚠️ A common wrong idea**

"A stretched wire has a larger $\rho$." $\rho$ belongs to the metal, not to the form. Only $L$ and $A$ change.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You cut a wire into two halves and twist them side by side. What about $R$?

*Answer:* Half length: $\frac R2$. Two of them in parallel: $\frac R4$.

**Step 1 (easy).** A wire of $2$ m has $3$ Ω. How much have $5$ m of a wire with double cross-section?

*Answer:* $3\cdot\frac52\cdot\frac12=\mathbf{3.75}$ **Ω**.

**Step 2 (medium).** A wire of $5$ Ω is pulled until its radius is halved. Find the new resistance.

*Answer:* $A$: a quarter, $L$: four times: $16\cdot5=\mathbf{80}$ **Ω**.

**Step 3 (hard).** A cube of a material has edges $a$, $2a$, $3a$ (it is a box). Between which opposite faces is $R$ greatest, and what is the ratio to the least?

*Answer:* Along $3a$: $\frac{3a}{2a^2}=\frac3{2a}$. Along $a$: $\frac a{6a^2}=\frac1{6a}$. Ratio $\mathbf{9:1}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--copper-wire) · [B4](./02-solved-numericals.md#b4--stretched) · [P3](./03-practice.md#p3--shorter-and-thicker) · [P13](./03-practice.md#p13--five-from-tens) · [P16](./03-practice.md#p16--wire-triangle) · [P21](./03-practice.md#p21--heat-in-two-wires) · [P34](./03-practice.md#p34--tube) · [M1](./02-solved-numericals.md#m1--ten-per-cent-longer) · [A3](./02-solved-numericals.md#a3--cone) · [A4](./02-solved-numericals.md#a4--from-inside-to-outside)

---

<a id="l4"></a>
## 4. Hot wires and bent graphs

![4. Hot wires and bent graphs](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A light bulb usually burns out at the moment you switch it **on**. In the cold its wire has ten times less resistance, so the first current is ten times too large.


**🤔 Think**

1. Hot metal: the ions shake more, more collisions, larger $R$.
2. For not too large steps evenly: $R=R_0(1+\alpha\Delta T)$.
3. Semiconductor: heat sets many new electrons free. $R$ falls.
4. So a lamp bends its $V$ against $I$ curve upwards: more current, hotter, more resistance.
5. $R=\frac VI$ can be read at any point. For a straight line it is the slope.

**⭐ Result**

$$\boxed{R=R_0(1+\alpha\Delta T)}$$

Metals: $\alpha\approx0.004$ per K. Semiconductors: negative.

**🔍 Test it**

$\Delta T=250$ K: $1+1=2$, double. A lamp wire at $2500$ K: about ten times. This fits. Correct.

**⚠️ A common wrong idea**

"Ohm's law is a law of nature like energy conservation." It is only a good description of **many** materials at constant temperature.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How can you build a thermometer from a metal wire?

*Answer:* Measure its resistance. From $R=R_0(1+\alpha\Delta T)$ you get the temperature. Platinum is used for this.

**Step 1 (easy).** A copper coil has $40$ Ω at $0$ °C ($\alpha=0.004$). How much at $75$ °C?

*Answer:* $40\cdot1.3=\mathbf{52}$ **Ω**.

**Step 2 (medium).** A bulb ($100$ W, $200$ V) has $40$ Ω in the cold. Which current flows at the first moment, and which one in operation?

*Answer:* $\frac{200}{40}=\mathbf5$ **A**, then $\frac{100}{200}=\mathbf{0.5}$ **A**.

**Step 3 (hard).** Two wires have $R_1,\alpha_1$ and $R_2,\alpha_2$. Find $\alpha$ of both in series.

*Answer:* $R_1(1+\alpha_1\Delta T)+R_2(1+\alpha_2\Delta T)=(R_1+R_2)(1+\alpha\Delta T)$.

$\alpha=\mathbf{\frac{R_1\alpha_1+R_2\alpha_2}{R_1+R_2}}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--warm-wire) · [P4](./03-practice.md#p4--two-lines) · [P15](./03-practice.md#p15--hot-semiconductor) · [P28](./03-practice.md#p28--double-resistance) · [P41](./03-practice.md#p41--curved-line) · [M12](./02-solved-numericals.md#m12--independent-of-temperature) · [A10](./02-solved-numericals.md#a10--not-ohm) · [A14](./02-solved-numericals.md#a14--temperature-of-a-wire)

---

<a id="l5"></a>
## 5. One after the other, side by side

![5. One after the other, side by side](./assets/learn/l5.webp)

🎬 **Moving picture.** At a branch the current divides. More charges take the way with the smaller resistance.

![Moving picture: divide](./assets/anim/divide.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A road with two toll gates one after the other: slower. Two gates side by side: faster than one. The second gate can stand anywhere, but it makes a great difference **how**.


**🤔 Think**

1. **Series:** only one way. Same $I$ in all. The heights add: $IR_1+IR_2$.
2. **Parallel:** same two ends. Same $V$ for all. The currents add: $\frac V{R_1}+\frac V{R_2}$.
3. So series: $R$ add. Parallel: $\frac1R$ add.
4. Series: the larger $R$ takes the larger voltage. Parallel: the smaller $R$ takes the larger current.
5. Mixed: always start with the innermost pair and redraw.

**⭐ Result**

$$\boxed{\text{series: }R=R_1+R_2\qquad\text{parallel: }R=\frac{R_1R_2}{R_1+R_2}}$$

**🔍 Test it**

Parallel with a very large $R_2$: $R\approx R_1$. As if it were not there. Correct.

**⚠️ A common wrong idea**

"More resistors, more resistance." In parallel every further one makes the total **smaller**. It opens another way.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A piece of wire is laid from one end of a resistor to the other. What happens to its current?

*Answer:* Both ends are now one point: no voltage, no current. All goes through the wire.

**Step 1 (easy).** $4$, $4$ and $2$ Ω in parallel. Find the total.

*Answer:* $4\parallel4=2$, $2\parallel2=\mathbf1$ **Ω**.

**Step 2 (medium).** $3$ Ω in series with ($4$ Ω parallel to $12$ Ω) at $18$ V. Find all currents.

*Answer:* Pair $3$ Ω, total $6$ Ω: $\mathbf3$ **A**. Pair at $9$ V: $\mathbf{2.25}$ **A** and $\mathbf{0.75}$ **A**.

**Step 3 (hard).** You have many resistors of $10$ Ω that stand at most $1$ W each. Build $10$ Ω that can take $4$ W, and one for $9$ W.

*Answer:* $2$ rows of $2$: $\frac{20}2=10$ Ω, the power is shared evenly by $\mathbf4$. In the same way $3$ rows of $3$: $\frac{30}3=10$ Ω with $\mathbf9$ resistors.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--mixed-circuit) · [B14](./02-solved-numericals.md#b14--voltage-divider) · [P2](./03-practice.md#p2--three-resistors) · [P9](./03-practice.md#p9--series-to-parallel) · [P17](./03-practice.md#p17--dividing-the-current)

---

<a id="l6"></a>
## 6. Heat and light

![6. Heat and light](./assets/learn/l6.webp)

🎬 **Moving picture.** The same two bulbs, first in parallel, then in series. The bright one changes.

![Moving picture: bulbs](./assets/anim/bulbs.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A charge falls down the height $V$ in a wire. It does not get faster, it keeps hitting ions. All its energy becomes **heat**. That is a toaster.


**🤔 Think**

1. One coulomb loses $V$ joules. $I$ coulombs pass per second: $P=VI$.
2. With $V=IR$: $P=I^2R$ or $P=\frac{V^2}R$.
3. Series: same $I$, take $I^2R$. The larger $R$ gets hotter.
4. Parallel: same $V$, take $\frac{V^2}R$. The smaller $R$ gets hotter.
5. A bulb with "$60$ W, $220$ V": this tells you $R=\frac{V^2}P$. The power itself holds only at $220$ V.

**⭐ Result**

$$\boxed{P=VI=I^2R=\frac{V^2}R}$$

Bill: $1$ kWh $=1000$ W for $1$ hour.

**🔍 Test it**

Half the voltage: half the current, a **quarter** of the power. Correct.

**⚠️ A common wrong idea**

"$P=I^2R$ says: more $R$, more heat. $P=\frac{V^2}R$ says: less." Both are right. Ask first what stays the **same**.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does the cable of a heater stay cool while the heater glows?

*Answer:* Same current, but the cable has a tiny resistance. $I^2R$ is small there.

**Step 1 (easy).** A device takes $5$ A at $220$ V for $4$ hours. How many kWh?

*Answer:* $1.1$ kW for $4$ h: $\mathbf{4.4}$ **kWh**.

**Step 2 (medium).** Three equal bulbs: one in series with two in parallel. Compare their powers.

*Answer:* Currents $1:\frac12:\frac12$, so $\mathbf{4:1:1}$.

**Step 3 (hard).** Three resistors can take $18$ W each: $2$ Ω each, one in series with two in parallel. How much power can the group take?

*Answer:* The first one is the limit: $I^2\cdot2=18$, $I=3$ A. The others get $1.5$ A: $4.5$ W each. $\mathbf{27}$ **W**.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--light-bulb) · [B7](./02-solved-numericals.md#b7--electricity-bill) · [P5](./03-practice.md#p5--half-the-voltage) · [P6](./03-practice.md#p6--kilowatt-hour) · [P20](./03-practice.md#p20--which-one-burns) · [P29](./03-practice.md#p29--high-voltage-line) · [P45](./03-practice.md#p45--jupiter-and-io) · [M2](./02-solved-numericals.md#m2--two-bulbs) · [M10](./02-solved-numericals.md#m10--kettle-with-two-coils) · [A7](./02-solved-numericals.md#a7--fuse-wire) · [A15](./02-solved-numericals.md#a15--cables-of-the-space-station)

---

<a id="l7"></a>
## 7. The real cell

![7. The real cell](./assets/learn/l7.webp)

🎬 **Moving picture.** The outer resistance changes. The current falls all the time, but the outer power has a summit at R = r.

![Moving picture: load](./assets/anim/load.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Start a car with the lights on: they get dim. The battery still has $12$ V inside, but outside less arrives. A part is lost in the battery itself.


**🤔 Think**

1. A cell is a pump: it lifts each coulomb by $\varepsilon$ joules.
2. But the way through the cell also resists: $r$.
3. One loop: $\varepsilon=IR+Ir$. So $I=\frac\varepsilon{R+r}$.
4. Outside we see only $V=\varepsilon-Ir$. More current, less voltage.
5. Charging: the current is forced backwards, $V=\varepsilon+Ir$.
6. Power outside: small for $R=0$ (no voltage) and for $R\to\infty$ (no current). Greatest at $R=r$.

**⭐ Result**

$$\boxed{I=\frac\varepsilon{R+r}\qquad V=\varepsilon-Ir\qquad P_{\max}=\frac{\varepsilon^2}{4r}\text{ at }R=r}$$

**🔍 Test it**

No current: $V=\varepsilon$. A voltmeter without load shows the emf. Correct.

**⚠️ A common wrong idea**

"At $R=r$ the cell works best." It gives the most **power**, but half of the energy is lost inside.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** An old battery shows $1.5$ V on the voltmeter, but the lamp stays dark. Why?

*Answer:* $r$ has become large. Without current nothing is lost, with current nearly everything is lost inside.

**Step 1 (easy).** A cell of $6$ V gives $2$ A and then has $5$ V. Find $r$ and the short-circuit current.

*Answer:* $r=\frac12$ **Ω**, $\frac6{0.5}=\mathbf{12}$ **A**.

**Step 2 (medium).** A battery gives $20$ W to $5$ Ω and also $20$ W to $1.25$ Ω. Find $r$ and $\varepsilon$.

*Answer:* $r=\sqrt{5\cdot1.25}=\mathbf{2.5}$ **Ω**. $I=2$ A at $5$ Ω: $\varepsilon=2\cdot7.5=\mathbf{15}$ **V**.

**Step 3 (hard).** The voltage at the poles of a cell is $80\thinspace\%$ of its emf with $R$. With which resistance is it $50\thinspace\%$?

*Answer:* $\frac R{R+r}=0.8$: $R=4r$. For $50\thinspace\%$: $r=\mathbf{\frac R4}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--real-cell) · [P7](./03-practice.md#p7--short-circuit) · [P8](./03-practice.md#p8--charging) · [P19](./03-practice.md#p19--equal-power) · [P37](./03-practice.md#p37--what-is-true) · [P42](./03-practice.md#p42--half-of-r) · [M3](./02-solved-numericals.md#m3--two-measurements) · [M7](./02-solved-numericals.md#m7--greatest-power)

---

<a id="l8"></a>
## 8. Cells in a team

![8. Cells in a team](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A torch takes two cells in a row, a car battery six. Why not side by side? And when is side by side better?


**🤔 Think**

1. In a row: heights add: $n\varepsilon$. But the inner resistances add as well: $nr$.
2. Side by side: same height $\varepsilon$, but the inner resistance falls: $\frac rm$.
3. Outer $R$ large: $r$ does not matter, take a **row**.
4. Outer $R$ small: $r$ is the problem, take them **side by side**.
5. Greatest current: inner resistance of the whole group equal to $R$.

**⭐ Result**

$$\boxed{I=\frac{n\varepsilon}{R+\frac{nr}m}\qquad\text{greatest for }R=\frac{nr}m}$$

$n$ in a row, $m$ such rows.

**🔍 Test it**

$n=m=1$: one cell. Correct.

**⚠️ A common wrong idea**

"One cell put in the wrong way round just does nothing." It works **against** the others: the emf falls by $2\varepsilon$, and its $r$ is still there.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two cells with **different** emf are laid side by side without a load. What happens?

*Answer:* A current flows in the loop: the stronger one charges the weaker one, until both are ruined or empty.

**Step 1 (easy).** $4$ cells ($1.5$ V, $0.5$ Ω) in a row feed $10$ Ω. Find the current.

*Answer:* $\frac6{12}=\mathbf{0.5}$ **A**.

**Step 2 (medium).** $24$ cells ($2$ V, $1$ Ω) shall send the greatest current through $6$ Ω. How are they grouped, and how large is it?

*Answer:* $\frac nm=6$, $nm=24$: $n=12$, $m=2$: $\frac{24}{6+6}=\mathbf2$ **A**.

**Step 3 (hard).** Cells $6$ V ($2$ Ω) and $9$ V ($1$ Ω) lie side by side, plus to plus. Find the replacement cell and the current in the loop without load.

*Answer:* $\frac{3+9}{0.5+1}=\mathbf8$ **V**, $\frac23$ **Ω**. Loop: $\frac{9-6}3=\mathbf1$ **A**.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--series-or-parallel) · [P18](./03-practice.md#p18--one-turned-round) · [P30](./03-practice.md#p30--two-different-cells) · [M6](./02-solved-numericals.md#m6--best-grouping)

---

<a id="l9"></a>
## 9. Kirchhoff: walk around once

![9. Kirchhoff: walk around once](./assets/learn/l9.webp)

🎬 **Moving picture.** The charge is lifted by the cell and falls through the resistors. The heights show the potential, step by step.

![Moving picture: circuit](./assets/anim/circuit.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Go for a walk in the mountains and come back to the start. All ups and downs together: zero. In a circuit the same is true for the potential. That is the whole second rule.


**🤔 Think**

1. **Point:** what flows in must flow out.
2. **Loop:** the sum of all steps is zero.
3. Steps: resistor **with** the current: down $IR$. Cell from $-$ to $+$: up $\varepsilon$.
4. Shorter way: do not use currents as unknowns, use the **potential** $x$ of a point.
5. Set one point to $0$. For the unknown point: sum of $\frac{x-V}R$ over all its neighbours is zero.

**⭐ Result**

$$\boxed{\sum I=0\text{ (point)}\qquad\sum\Delta V=0\text{ (loop)}\qquad\sum\frac{x-V_i}{R_i}=0}$$

**🔍 Test it**

Two equal resistors from $0$ and $10$ V to P: $x+x-10=0$: $5$ V, the middle. Correct.

**⚠️ A common wrong idea**

Guessing the current direction and then changing it in the middle of the calculation. Keep it. A **minus** in the result tells you the truth.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What do you know about a point P where $\frac{x-V_1}{R_1}$ comes out negative?

*Answer:* Then $V_1$ is higher: this current flows **towards** P.

**Step 1 (easy).** P is joined by $1$ Ω to $6$ V and by $2$ Ω to $0$ V. Find its potential.

*Answer:* $(x-6)+\frac x2=0$: $x=\mathbf4$ **V**.

**Step 2 (medium).** Cells of $10$ V ($1$ Ω) and $4$ V ($1$ Ω) are parallel, plus to plus, with $3$ Ω as load. Find the voltage and all currents.

*Answer:* $(x-10)+(x-4)+\frac x3=0$: $x=\mathbf6$ **V**. $4$ A from the first, $2$ A in the load, $2$ A **into** the second.

**Step 3 (hard).** A–P $1$ Ω, P–B $1$ Ω, A–Q $1$ Ω, Q–B $3$ Ω, P–Q $1$ Ω, $V_A=18$ V, $V_B=0$. Find the potentials of P and Q and the current between them.

*Answer:* P: $(x-18)+x+(x-y)=0$. Q: $(y-18)+\frac y3+(y-x)=0$.

$y=3x-18$ put into the second: $6x=60$: $x=\mathbf{10}$ **V**, $y=\mathbf{12}$ **V**. $\mathbf2$ **A** from Q to P.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--at-a-branch-point) · [P25](./03-practice.md#p25--against-each-other) · [M4](./02-solved-numericals.md#m4--who-feeds-whom) · [M15](./02-solved-numericals.md#m15--three-branches) · [A2](./02-solved-numericals.md#a2--bridge-out-of-balance)

---

<a id="l10"></a>
## 10. The bridge: looking for zero

![10. The bridge: looking for zero](./assets/learn/l10.webp)

🎬 **Moving picture.** The sliding contact moves along the wire. The needle shows zero only at one place: balance.

![Moving picture: bridge](./assets/anim/bridge.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two stairs lead from the same upper floor to the same lower floor. Lay a plank from one staircase to the other: at one place it lies exactly **level**. No ball rolls along it. That is a balanced bridge.


**🤔 Think**

1. Upper way: the voltage is divided by $P$ and $Q$. Lower way: by $R$ and $S$.
2. Level plank: both have divided in the same ratio: $\frac PQ=\frac RS$.
3. Then no current flows in the middle, whatever is there. Leave it out.
4. Metre bridge: the lower way is one even wire. Its lengths are the resistances.
5. The great advantage: a zero can be seen exactly, even with a cheap needle.

**⭐ Result**

$$\boxed{\frac PQ=\frac RS\qquad\text{metre bridge: }\frac RS=\frac l{100-l}}$$

**🔍 Test it**

Equal resistors: $l=50$ cm, the middle. Correct.

**⚠️ A common wrong idea**

Looking for a bridge only when it is drawn as a diamond. It often hides in another drawing. Name the points A, B, P, Q first.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does the balance point move when the battery gets weaker?

*Answer:* No. All voltages become smaller in the same ratio. Only the needle becomes less sensitive.

**Step 1 (easy).** $P=4$, $Q=6$, $R=10$ Ω. Find $S$ for balance.

*Answer:* $\frac46=\frac{10}S$: $\mathbf{15}$ **Ω**.

**Step 2 (medium).** Unknown $X$ left, $10$ Ω right: balance at $60$ cm. Exchange both. Where is it now? Find $X$.

*Answer:* $X=10\cdot\frac{60}{40}=\mathbf{15}$ **Ω**. Exchanged: $\mathbf{40}$ **cm**.

**Step 3 (hard).** Five resistors of $2$ Ω form a bridge with $12$ V. Suddenly the wire at $S$ breaks. How does the battery current change?

*Answer:* Before (balanced): $4\parallel4=2$ Ω: $6$ A. After: $Q$ remains the only way out. Before it: $2$ Ω parallel to $(2+2)$: $\frac43$. Total $\frac{10}3$ Ω: $\mathbf{3.6}$ **A**.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--bridge) · [B12](./02-solved-numericals.md#b12--metre-bridge) · [P14](./03-practice.md#p14--exchange) · [P26](./03-practice.md#p26--moving-balance) · [P35](./03-practice.md#p35--square-with-a-diagonal) · [M9](./02-solved-numericals.md#m9--shifted-balance)

---

<a id="l11"></a>
## 11. Meters that do not disturb

![11. Meters that do not disturb](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

To count cars you stand **in** the road (ammeter). To measure a height difference you stand beside it and look at **both** ends (voltmeter). And you should not stop the traffic.


**🤔 Think**

1. Ammeter in series: it must let all current pass, so tiny resistance.
2. Voltmeter across: it must take no current, so huge resistance.
3. A galvanometer can take only a tiny $I_g$. For an ammeter lead the rest **past** it: shunt, same voltage: $I_gG=(I-I_g)S$.
4. For a voltmeter let a large series resistor eat the voltage: $V=I_g(G+R)$.

**⭐ Result**

$$\boxed{S=\frac{I_gG}{I-I_g}\qquad R=\frac V{I_g}-G}$$

**🔍 Test it**

Range $I=2I_g$: half must pass by: $S=G$. Correct.

**⚠️ A common wrong idea**

Joining an ammeter **across** a battery. Its resistance is nearly zero: short circuit, the meter burns.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A real voltmeter shows a little less than the true voltage. Why?

*Answer:* It opens a second way. The total resistance there falls, so the voltage there falls, too.

**Step 1 (easy).** $G=50$ Ω, $I_g=2$ mA. Which series resistor makes a voltmeter up to $5$ V?

*Answer:* $2500-50=\mathbf{2450}$ **Ω**.

**Step 2 (medium).** A shunt of $0.5$ Ω makes $\frac1{100}$ of the current go through the galvanometer. Find $G$.

*Answer:* $G\cdot1=0.5\cdot99$: $\mathbf{49.5}$ **Ω**.

**Step 3 (hard).** Ammeter ($1$ Ω) in series with $R$, the voltmeter across both shows $10$ V, the ammeter $2$ A. Find the true $R$.

*Answer:* $\frac{10}2=5$ Ω is $R$ **plus** the ammeter: $R=\mathbf4$ **Ω**.

</details>

🎯 **More of this kind:** [P12](./03-practice.md#p12--ideal-meters) · [P23](./03-practice.md#p23--wider-range) · [P38](./03-practice.md#p38--matching-units) · [P39](./03-practice.md#p39--sum-and-difference) · [M8](./02-solved-numericals.md#m8--new-meters-from-an-old-one) · [M14](./02-solved-numericals.md#m14--the-meter-disturbs) · [A11](./02-solved-numericals.md#a11--small-voltages)

---

<a id="l12"></a>
## 12. Networks that look terrible

![12. Networks that look terrible](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Twelve wires form a cube. Current goes in at one corner and out at the opposite one. Terrible? Look for corners that are **the same** by symmetry. Then the monster becomes three simple steps.


**🤔 Think**

1. Three neighbours of the entrance: all equal. Join them to one point. Same at the exit.
2. Now: $3$ wires parallel, then $6$, then $3$.
3. $\frac R3+\frac R6+\frac R3=\frac56R$.
4. **Endless ladder:** take the first step away. What remains is the same ladder. So $R=R_1+\frac{R_2R}{R_2+R}$.
5. **Triangle in the way:** change it into a star: three equal $R$ become three times $\frac R3$.
6. **Any** source with resistors acts on one chosen resistor like a single cell: open voltage and inner resistance.

**⭐ Result**

$$\boxed{\text{equal potential: join or cut}\qquad\text{cube: }\frac56R,\ \frac34R,\ \frac7{12}R}$$

**🔍 Test it**

Farther corners, larger value: $\frac56\gt\frac34\gt\frac7{12}$. Correct.

**⚠️ A common wrong idea**

Using symmetry that is not there. The battery points must belong to the symmetry, too.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why may you join two points of equal potential with a wire?

*Answer:* No voltage between them, so no current will flow in the new wire. Nothing changes.

**Step 1 (easy).** A regular tetrahedron of six wires $R$. Find the resistance between two corners.

*Answer:* The other two corners are equal, the wire between them carries nothing. $R\parallel2R\parallel2R=\mathbf{\frac R2}$.

**Step 2 (medium).** An endless ladder: $4$ Ω in series, $3$ Ω across. Find its resistance.

*Answer:* $x=4+\frac{3x}{3+x}$: $x^2-4x-12=0$: $x=\mathbf6$ **Ω**.

**Step 3 (hard).** An endless square net of wires, each $R$. Find the resistance between two neighbouring points.

*Answer:* Send $I$ in at A, out far away: each of the four wires carries $\frac I4$. Then take $I$ out at B, in from far away: again $\frac I4$ in the wire AB. Together $\frac I2$.

$V=\frac I2R$: $\mathbf{\frac R2}$.

</details>

🎯 **More of this kind:** [P24](./03-practice.md#p24--ladder-of-equal-ones) · [P36](./03-practice.md#p36--edge-of-a-cube) · [P44](./03-practice.md#p44--triangle-to-star) · [M5](./02-solved-numericals.md#m5--endless-ladder) · [A5](./02-solved-numericals.md#a5--wire-circle) · [A6](./02-solved-numericals.md#a6--matching-cube) · [A12](./02-solved-numericals.md#a12--replacement-source)

---

<a id="l13"></a>
## 13. A capacitor joins the circuit

![13. A capacitor joins the circuit](./assets/learn/l13.webp)

🎬 **Moving picture.** The capacitor fills quickly at first, then more and more slowly. The current falls in the same way.

![Moving picture: rc](./assets/anim/rc.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Fill a balloon with a pump of constant strength. At first it goes easily, then the balloon pushes back more and more. In the end nothing goes in. A capacitor behaves the same.


**🤔 Think**

1. Empty: no voltage across it. The full $\varepsilon$ lies at $R$: $I_0=\frac\varepsilon R$. It acts like a **wire**.
2. It fills, its voltage grows, less remains for $R$. The current falls.
3. Full: no current. It acts like a **cut**.
4. The speed of filling is proportional to what is **missing**. This always gives $e^{-t/\tau}$ with $\tau=RC$.
5. For most questions you need only the first moment and the end.

**⭐ Result**

$$\boxed{q=Q_0\left(1-e^{-t/RC}\right)\qquad\text{discharge: }q=Q_0e^{-t/RC}}$$

**🔍 Test it**

Unit: $1$ Ω $\cdot1$ F $=\frac{\mathrm V}{\mathrm A}\cdot\frac{\mathrm{As}}{\mathrm V}=1$ s. Correct.

**⚠️ A common wrong idea**

"Full capacitor: no current, so no voltage." There is a voltage, and it is even the greatest one: that of the points where it is joined.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does the charge of a capacitor never jump?

*Answer:* A jump would need an endless current. Through a resistor only a finite current can flow.

**Step 1 (easy).** $R=2$ kΩ, $C=50$ μF. Find $\tau$, and the part of the charge after $2\tau$.

*Answer:* $\mathbf{0.1}$ **s**. $1-e^{-2}=\mathbf{86\thinspace\%}$.

**Step 2 (medium).** $24$ V, then $4$ Ω, then a point P. From P: $8$ Ω to zero, and in parallel $C=5$ μF in series with $10$ Ω. Find the final charge.

*Answer:* No current in $10$ Ω. P has $24\cdot\frac8{12}=16$ V: $\mathbf{80}$ **μC**.

**Step 3 (hard).** In the same circuit: which current does the battery give at the first moment?

*Answer:* $C$ is a wire: $8\parallel10=\frac{40}9$ Ω. Total $4+\frac{40}9=\frac{76}9$: $\mathbf{2.84}$ **A**.

</details>

🎯 **More of this kind:** [P27](./03-practice.md#p27--blocked) · [P31](./03-practice.md#p31--time-constant) · [P32](./03-practice.md#p32--heat-of-charging) · [P40](./03-practice.md#p40--discharging) · [M13](./02-solved-numericals.md#m13--capacitor-at-rest) · [A1](./02-solved-numericals.md#a1--filling-up) · [A8](./02-solved-numericals.md#a8--after-the-switch) · [A9](./02-solved-numericals.md#a9--rc-with-two-resistors)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
