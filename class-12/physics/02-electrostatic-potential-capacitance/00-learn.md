# Electrostatic Potential and Capacitance — Learn It Step by Step

> **Start here if the chapter is new for you.** From the height of a hill to capacitors, one small step at a time.
> You need only: the field $E=\frac{kq}{r^2}$ from Chapter 1, work = force × way, and energy conservation. We take $k=9\cdot10^9\ \mathrm{N\thinspace m^2/C^2}$, $e=1.6\cdot10^{-19}$ C.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Every place has a height](#l1)
2. [From volts to speed](#l2) 🎬
3. [Heights just add](#l3)
4. [The slope is the field](#l4) 🎬
5. [Contour lines](#l5) 🎬
6. [A dipole on the hill](#l6)
7. [The energy of a group](#l7) 🎬
8. [A metal has only one height](#l8)
9. [Storing charge: the capacitor](#l9) 🎬
10. [Joining capacitors](#l10) 🎬
11. [The energy in the field](#l11)
12. [Filling the gap: dielectrics](#l12) 🎬
13. [Sharing: charge stays, energy does not](#l13) 🎬
14. [Who pulls, who pays?](#l14) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Every place has a height

![1. Every place has a height](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Carry a stone up a hill. The work depends on how **high** you end, not on the path. In an electric field it is the same: carrying a charge needs work, and every place has its "electric height". This height is called **potential**.


**🤔 Think**

1. Push $+q$ towards a fixed $+Q$. You work against the repulsion.
2. The field is weaker far away and stronger near. Add the small pieces: $W=\int_r^\infty\frac{kQq}{x^2}dx=\frac{kQq}r$.
3. Twice the charge, twice the work. So **work per charge** belongs to the place alone.
4. Far away we call the height $0$.
5. Moving from A to B: only the difference of the heights counts.

**⭐ Result**

$$\boxed{V=\frac{kQ}r\qquad W=q(V_B-V_A)}$$

Unit: $1$ volt $=1$ joule per coulomb.

**🔍 Test it**

Near a negative charge $V$ is negative: a hole. A positive charge falls in by itself. Correct.

**⚠️ A common wrong idea**

"$V$ falls like $\frac1{r^2}$." That is the field. The potential falls more slowly: $\frac1r$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A battery has $9$ V. What does this number say?

*Answer:* Every coulomb that goes from one pole to the other through your circuit gives $9$ joules.

**Step 1 (easy).** Find the potential $20$ cm from $+4$ nC.

*Answer:* $\frac{36}{0.2}=\mathbf{180}$ **V**.

**Step 2 (medium).** How much work brings $3$ nC from far away to this place?

*Answer:* $qV=3\cdot10^{-9}\cdot180=\mathbf{5.4\cdot10^{-7}}$ **J**.

**Step 3 (hard).** $+3$ nC is moved from $10$ cm to $30$ cm away from $+20$ nC. How much work does the **field** do?

*Answer:* $V$: $1800$ V and $600$ V. $3\cdot10^{-9}\cdot1200=\mathbf{3.6\cdot10^{-6}}$ **J**, positive: it goes downhill.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--potential-of-a-charge) · [B2](./02-solved-numericals.md#b2--moving-a-charge) · [P1](./03-practice.md#p1--at-one-metre) · [P2](./03-practice.md#p2--electron-volts) · [P3](./03-practice.md#p3--where-is-it-100-v) · [P15](./03-practice.md#p15--which-way)

---

<a id="l2"></a>
## 2. From volts to speed

![2. From volts to speed](./assets/learn/l2.webp)

🎬 **Moving picture.** Three electrons start together. Four times the voltage gives only twice the speed.

![Moving picture: gun](./assets/anim/gun.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In an old TV set, electrons fall through $20\thinspace 000$ V. They hit the screen with a quarter of the speed of light. Falling through a voltage is like falling from a height.


**🤔 Think**

1. The charge loses potential energy $qV$.
2. It gains just as much kinetic energy: $\frac12mv^2$.
3. How the field looks on the way does not matter. Only the start and the end count.
4. Backwards: a fast particle can climb. It stops where $qV=\frac12mv^2$.
5. Handy unit: $1$ eV, the energy of $e$ after $1$ V.

**⭐ Result**

$$\boxed{\frac12mv^2=qV\qquad1\ \mathrm{eV}=1.6\cdot10^{-19}\ \mathrm J}$$

Closest approach to a fixed charge: $\frac12mv^2=\frac{kQq}{r_{\min}}$.

**🔍 Test it**

$v=\sqrt{\frac{2qV}m}$: a heavier particle is slower with the same energy. Correct.

**⚠️ A common wrong idea**

"Double voltage, double speed." The **energy** doubles. The speed grows only by $\sqrt2$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Proton and electron fall through the same voltage. Which one has more energy, which one is faster?

*Answer:* Equal energy. The electron is $43$ times faster, because its mass is $1836$ times smaller.

**Step 1 (easy).** An alpha particle ($+2e$) falls through $500$ V. Find its energy in eV.

*Answer:* $2\cdot500=\mathbf{1000}$ **eV**.

**Step 2 (medium).** An electron has $10^6$ m/s. Which voltage gives it $2\cdot10^6$ m/s? ($\frac em=1.76\cdot10^{11}$ C/kg)

*Answer:* $V=\frac{v_2^2-v_1^2}{2e/m}=\frac{3\cdot10^{12}}{3.52\cdot10^{11}}=\mathbf{8.5}$ **V**.

**Step 3 (hard).** Two equal balls ($m$, $q$): one rests freely, the other comes from far away with $v$ straight at it. Find the least distance.

*Answer:* At the least distance both have the same speed $\frac v2$ (momentum).

$\frac12mv^2-2\cdot\frac12m\frac{v^2}4=\frac14mv^2=\frac{kq^2}r$: $r=\mathbf{\frac{4kq^2}{mv^2}}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--electron-gun) · [P29](./03-practice.md#p29--stopping-voltage) · [M2](./02-solved-numericals.md#m2--head-on-to-the-nucleus) · [M5](./02-solved-numericals.md#m5--through-the-ring) · [P31](./03-practice.md#p31--two-protons)

---

<a id="l3"></a>
## 3. Heights just add

![3. Heights just add](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Five charges around a point. For the field you need five arrows. For the potential you need five **numbers**. No angles, no directions. That is the great comfort of this chapter.


**🤔 Think**

1. Work is a number. So the work against all charges is simply the sum.
2. Put in the sign of each charge.
3. Ring: all parts have the same distance. So $V=\frac{kQ}{\text{distance}}$ at once, no integral.
4. $V=0$ between $+$ and $-$: where $\frac{q_1}{r_1}=\frac{q_2}{r_2}$.

**⭐ Result**

$$\boxed{V=k\left(\frac{q_1}{r_1}+\frac{q_2}{r_2}+\ldots\right)}$$

**🔍 Test it**

Centre of a square with $+q,-q,+q,-q$: $0$. By symmetry this must be so. Correct.

**⚠️ A common wrong idea**

"$V=0$ means no field." In the middle between $+q$ and $-q$ the height is $0$, but the slope is steep.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In the middle between two equal positive charges: what about $V$ and $E$?

*Answer:* $E=0$ (the arrows cancel), but $V=\frac{2kq}a$ is large (the numbers add).

**Step 1 (easy).** $+6$ nC and $-2$ nC are both $30$ cm from P. Find $V$ in P.

*Answer:* $\frac{9\cdot4}{0.3}=\mathbf{120}$ **V**.

**Step 2 (medium).** A ring ($R=6$ cm) carries $2$ nC. Find $V$ on the axis at $8$ cm and in the centre.

*Answer:* Distance $10$ cm: $\mathbf{180}$ **V**. Centre: $\mathbf{300}$ **V**.

**Step 3 (hard).** Charges $q$ sit at $x=1,2,4,8,\ldots$ m. Find $V$ at $x=0$, for equal signs and for changing signs.

*Answer:* $kq\left(1+\frac12+\frac14+\ldots\right)=\mathbf{2kq}$. Changing: factor $-\frac12$: $\frac{kq}{1+\frac12}=\mathbf{\frac23kq}$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--in-the-middle) · [P4](./03-practice.md#p4--centre-of-a-square) · [M1](./02-solved-numericals.md#m1--two-places-with-zero) · [A9](./02-solved-numericals.md#a9--surface-with-zero-potential) · [P18](./03-practice.md#p18--to-the-centre) · [P32](./03-practice.md#p32--half-ring) · [P33](./03-practice.md#p33--disc)

---

<a id="l4"></a>
## 4. The slope is the field

![4. The slope is the field](./assets/learn/l4.webp)

🎬 **Moving picture.** A positive charge rolls down the potential hill. The steeper the hill, the stronger the push.

![Moving picture: hill](./assets/anim/hill.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On a steep slope a ball is pushed strongly, on flat ground not at all. Draw the potential as a landscape: then the push at each place is the **steepness**.


**🤔 Think**

1. A small step $dx$ against the field needs the work $qE\thinspace dx$.
2. This raises the height by $dV=E\thinspace dx$.
3. So $E=\frac{dV}{dx}$ in size. The field points **down** the hill: minus sign.
4. Even slope between two plates: $E=\frac Vd$.
5. Flat land: $V$ constant, $E=0$. That is the inside of a metal.

**⭐ Result**

$$\boxed{E=-\frac{dV}{dx}\qquad\text{plates: }E=\frac Vd}$$

**🔍 Test it**

$V=\frac{kq}r$: slope $-\frac{kq}{r^2}$, so $E=+\frac{kq}{r^2}$. Correct.

**⚠️ A common wrong idea**

"High potential means strong field." A high plateau is flat. Only the **change** counts.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A bird sits on a wire with $100\thinspace 000$ V. Why does nothing happen to it?

*Answer:* Both feet have nearly the same potential. No difference, no push, no current.

**Step 1 (easy).** Two plates, $2$ cm apart, $600$ V. Find the field.

*Answer:* $\mathbf{3\cdot10^4}$ **V/m**.

**Step 2 (medium).** $V(x)$ rises evenly from $0$ to $40$ V between $x=0$ and $2$ m, stays there until $5$ m and falls to $0$ at $6$ m. Find the field in the three parts.

*Answer:* $\mathbf{-20}$, $\mathbf0$, $\mathbf{+40}$ **V/m**.

**Step 3 (hard).** $V=4x^2$ (V, m). A particle with $+2$ C and $1$ kg is released at $x=1$ m. What does it do?

*Answer:* $E=-8x$, force $-16x$: harmonic with $\omega=\mathbf4$ **rad/s** about $x=0$, amplitude $1$ m.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--between-plates) · [P5](./03-practice.md#p5--from-v-and-e) · [P12](./03-practice.md#p12--constant-potential) · [P19](./03-practice.md#p19--falling-potential) · [M3](./02-solved-numericals.md#m3--field-from-the-potential) · [P39](./03-practice.md#p39--true-or-not)

---

<a id="l5"></a>
## 5. Contour lines

![5. Contour lines](./assets/learn/l5.webp)

🎬 **Moving picture.** Along a contour line the height stays and no work is done. Straight across the lines every step costs work.

![Moving picture: contour](./assets/anim/contour.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On a hiking map all points of a contour line have the same height. Walk along it: no climbing. Lines close together: steep. The electric map works exactly like this.


**🤔 Think**

1. Along a line of equal $V$: no work, so no force along it.
2. So the field must stand at $90^\circ$ on it.
3. Equal steps in $V$: close lines mean a strong field.
4. One place cannot have two heights: the lines never cross.
5. The surface of a metal is such a surface.

**⭐ Result**

$$\boxed{\vec E\perp\text{equipotential surface}\qquad E\approx\frac{\Delta V}{\Delta n}}$$

**🔍 Test it**

Point charge: balls. The field runs along the radius, at right angles to them. Correct.

**⚠️ A common wrong idea**

"The surfaces around a charge with equal steps of $V$ have equal distances." Outside they lie farther and farther apart, because the field gets weaker.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does the electric field stand at right angles on every metal surface?

*Answer:* The surface has one potential. A field along it would push the free electrons until it was gone.

**Step 1 (easy).** $5$ μC is moved along a surface of $300$ V once around, then to a place with $500$ V. Find the total work.

*Answer:* $0+5\cdot10^{-6}\cdot200=\mathbf{10^{-3}}$ **J**.

**Step 2 (medium).** Around $+10$ nC: find the radii of the surfaces with $900$, $450$ and $300$ V.

*Answer:* $r=\frac{90}V$: $\mathbf{10,\ 20,\ 30}$ **cm**. (Equal distances, but **unequal** steps of $V$.)

**Step 3 (hard).** In an even field the surfaces of $10$ V and $20$ V are planes with the distance $5$ cm, measured along a direction that makes $60^\circ$ with the field. Find $E$.

*Answer:* Along the field the distance is $5\cos60^\circ=2.5$ cm: $E=\frac{10}{0.025}=\mathbf{400}$ **V/m**.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--once-around) · [A12](./02-solved-numericals.md#a12--what-is-true-for-metals)

---

<a id="l6"></a>
## 6. A dipole on the hill

![6. A dipole on the hill](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$+q$ and $-q$ close together: a peak beside a hole. In the middle the height is exactly zero. And if you put such a pair on an even slope, it wants to turn: $+$ down, $-$ up.


**🤔 Think**

1. $V=\frac{kq}{r_1}-\frac{kq}{r_2}=kq\frac{r_2-r_1}{r_1r_2}$.
2. Far away: $r_2-r_1\approx2a\cos\theta$, and $r_1r_2\approx r^2$.
3. So $V=\frac{kp\cos\theta}{r^2}$.
4. In an outer field: energy $qV_+-qV_-=-q\cdot E\cdot2a\cos\theta$.

**⭐ Result**

$$\boxed{V=\frac{kp\cos\theta}{r^2}\qquad U=-pE\cos\theta}$$

$U$ is least at $\theta=0^\circ$: that is where it wants to go.

**🔍 Test it**

$\theta=90^\circ$: $V=0$ on the whole middle plane. Correct.

**⚠️ A common wrong idea**

"$U=0$ is the lowest energy." It is $-pE$. Energies can be negative.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Moving a charge from far away to the middle plane of a dipole needs no work. And moving it farther along this plane?

*Answer:* No work either. The whole plane has $V=0$. (The field stands at right angles to it.)

**Step 1 (easy).** A dipole gives $90$ V at $10$ cm on its axis. How much at $30$ cm?

*Answer:* $\frac{90}9=\mathbf{10}$ **V**.

**Step 2 (medium).** $pE=2\cdot10^{-3}$ J. Which work turns the dipole from $60^\circ$ to $180^\circ$?

*Answer:* $U$: $-1$ and $+2$ mJ: $\mathbf{3\cdot10^{-3}}$ **J**.

**Step 3 (hard).** A dipole ($pE=4\cdot10^{-4}$ J, $I=2\cdot10^{-6}\ \mathrm{kg\thinspace m^2}$) is released at $90^\circ$. With which angular speed does it pass $0^\circ$?

*Answer:* $\frac12I\omega^2=pE$: $\omega=\sqrt{\frac{8\cdot10^{-4}}{2\cdot10^{-6}}}=\mathbf{20}$ **rad/s**.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--potential-of-a-dipole) · [B13](./02-solved-numericals.md#b13--turning-a-dipole) · [P11](./03-practice.md#p11--sixty-degrees) · [P38](./03-practice.md#p38--matching-potential) · [P44](./03-practice.md#p44--ion-and-water)

---

<a id="l7"></a>
## 7. The energy of a group

![7. The energy of a group](./assets/learn/l7.webp)

🎬 **Moving picture.** Charge by charge a triangle is built. The first one is free, the second pays for one pair, the third for two.

![Moving picture: build](./assets/anim/build.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You hold three charges in place. Let go: they fly apart. Where was this energy? **You** put it in when you built the group. So: build the group in your mind and count the work.


**🤔 Think**

1. First charge: no other one there, no work.
2. Second: work $\frac{kq_1q_2}{r_{12}}$.
3. Third: two others wait: $\frac{kq_1q_3}{r_{13}}+\frac{kq_2q_3}{r_{23}}$.
4. In the end every **pair** has been counted exactly once.
5. Released: this energy turns into kinetic energy.

**⭐ Result**

$$\boxed{U=\text{sum over all pairs }\frac{kq_iq_j}{r_{ij}}}$$

$n$ charges: $\frac{n(n-1)}2$ pairs.

**🔍 Test it**

$4$ charges: $6$ pairs: $4$ sides and $2$ diagonals of a square. Correct.

**⚠️ A common wrong idea**

"Each charge has the energy $qV$, so add all $qV$." Then each pair is counted **twice**. Take the half.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What does a negative $U$ mean?

*Answer:* The group is bound. You must add energy to tear it apart, like a planet and its star.

**Step 1 (easy).** $+1$, $+1$ and $-1$ μC form a triangle with sides of $9$ cm. Find $U$.

*Answer:* Pairs: $+1-1-1=-1$. $\frac{9\cdot10^9\cdot10^{-12}}{0.09}=0.1$ J: $U=\mathbf{-0.1}$ **J**.

**Step 2 (medium).** $+q$, $-2q$, $+q$ sit on a line with the distances $a$ and $a$. Find $U$.

*Answer:* $\frac{kq^2}a\left(-2-2+\frac12\right)=\mathbf{-\frac{7kq^2}{2a}}$.

**Step 3 (hard).** Two balls ($1$ g, $1$ μC each) are released $10$ cm apart. Find their speed when they are $30$ cm apart and very far apart.

*Answer:* $U$: $0.09$ J, then $0.03$ J. $2\cdot\frac12mv^2=0.06$: $v=\mathbf{7.7}$ **m/s**. Very far: $v=\sqrt{\frac{0.09}{0.001}}=\mathbf{9.5}$ **m/s**.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--energy-of-a-pair) · [M4](./02-solved-numericals.md#m4--building-a-square) · [P17](./03-practice.md#p17--triangle) · [A6](./02-solved-numericals.md#a6--three-balls-let-loose) · [P43](./03-practice.md#p43--two-different-balls)

---

<a id="l8"></a>
## 8. A metal has only one height

![8. A metal has only one height](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pour water on a table: it spreads until its surface is level. Free electrons do the same. They move until the whole metal has **one** potential, inside and outside.


**🤔 Think**

1. Inside a metal $E=0$: flat land. So $V$ is constant.
2. Metal ball: outside like a point charge. At the edge $\frac{kQ}R$, and this value stays inside.
3. Two metals joined by a wire become one metal: charge flows until $V$ is equal.
4. Balls: $\frac{q_1}{R_1}=\frac{q_2}{R_2}$. The larger ball takes more charge, but the **smaller** one has the stronger field.
5. Earth: a giant metal ball. Its height we call $0$.

**⭐ Result**

$$\boxed{V_{inside}=V_{surface}=\frac{kQ}R\qquad\text{joined: }V_1=V_2\qquad\text{earthed: }V=0}$$

Solid **insulating** ball: the centre is higher, $\frac32\frac{kQ}R$.

**🔍 Test it**

Two equal balls: equal charges. As in Chapter 1. Correct.

**⚠️ A common wrong idea**

"Inside $E=0$, so $V=0$." Flat does not mean low. A plateau is flat, too.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why has a lightning rod a sharp point?

*Answer:* Same potential, small radius: $E=\frac VR$ is very strong there. The air becomes conducting and the flash goes there.

**Step 1 (easy).** A metal ball with $R=15$ cm has $600$ V. Find its charge.

*Answer:* $\frac{VR}k=\frac{90}{9\cdot10^9}=\mathbf{10}$ **nC**.

**Step 2 (medium).** Shells of $10$ and $30$ cm have one centre and carry $+2$ nC and $-3$ nC. Find both potentials.

*Answer:* Inner: $\frac{18}{0.1}-\frac{27}{0.3}=\mathbf{90}$ **V**. Outer: $\frac{18-27}{0.3}=\mathbf{-30}$ **V**.

**Step 3 (hard).** In the same system the outer shell is earthed. Find its new charge and the new potential of the inner one.

*Answer:* $2+q=0$: $q=\mathbf{-2}$ **nC**. Inner: $180-60=\mathbf{120}$ **V**.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--metal-ball) · [P10](./03-practice.md#p10--inside-a-hollow-ball) · [P16](./03-practice.md#p16--between-two-shells) · [P22](./03-practice.md#p22--sixty-four-drops) · [P25](./03-practice.md#p25--joined-balls) · [P34](./03-practice.md#p34--ball-with-a-hole) · [P36](./03-practice.md#p36--joining-the-shells) · [P45](./03-practice.md#p45--the-charged-sun) · [M6](./02-solved-numericals.md#m6--many-drops) · [M7](./02-solved-numericals.md#m7--two-balls-and-a-wire) · [M14](./02-solved-numericals.md#m14--spark-in-air) · [A1](./02-solved-numericals.md#a1--tunnel-through-a-charged-ball) · [A2](./02-solved-numericals.md#a2--earthing-the-inner-shell) · [A7](./02-solved-numericals.md#a7--where-is-the-energy)

---

<a id="l9"></a>
## 9. Storing charge: the capacitor

![9. Storing charge: the capacitor](./assets/learn/l9.webp)

🎬 **Moving picture.** Electrons are carried from one plate to the other. Every new one has to climb a higher voltage.

![Moving picture: charging](./assets/anim/charging.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A single metal ball can store only little charge: its potential shoots up at once. Trick: put a second plate with the **opposite** charge close to it. Plus and minus hold each other, and the voltage stays small.


**🤔 Think**

1. Twice the charge: twice the field, twice the voltage. So $\frac QV$ is constant. Call it $C$.
2. Plates: $E=\frac Q{\varepsilon_0A}$ and $V=Ed$.
3. So $C=\frac QV=\frac{\varepsilon_0A}d$.
4. Large area: much room. Small gap: small voltage.

**⭐ Result**

$$\boxed{C=\frac QV\qquad C=\frac{\varepsilon_0A}d}$$

Unit farad (F). Usual: μF, nF, pF.

**🔍 Test it**

Double gap: double voltage for the same charge, half $C$. Correct.

**⚠️ A common wrong idea**

"More charge on it, so more capacitance." The bucket does not become wider when you pour water in. $C$ belongs to the **form**.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The two plates carry $+Q$ and $-Q$: together zero. What does a capacitor really store?

*Answer:* Separated charge, and with it **energy**. The total charge is zero.

**Step 1 (easy).** A capacitor holds $60$ μC at $12$ V. Find $C$ and the charge at $20$ V.

*Answer:* $\mathbf5$ **μF**; $\mathbf{100}$ **μC**.

**Step 2 (medium).** Which area do two plates with $0.1$ mm of air need for $1$ F?

*Answer:* $A=\frac{Cd}{\varepsilon_0}=\frac{10^{-4}}{8.85\cdot10^{-12}}=\mathbf{1.1\cdot10^7}\ \mathrm{m^2}$: more than $11$ km².

**Step 3 (hard).** Two large plates carry $+12$ μC and $+4$ μC. Together they have $C=2$ μF. Find the voltage.

*Answer:* Outer faces: $\frac{12+4}2=8$ each. Inner faces: $+4$ and $-4$ μC.

Only these make the field between: $V=\frac42=\mathbf2$ **V**.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--plate-capacitor) · [B8](./02-solved-numericals.md#b8--charge-and-energy) · [B15](./02-solved-numericals.md#b15--the-earth-as-a-capacitor) · [P6](./03-practice.md#p6--larger-and-nearer) · [P8](./03-practice.md#p8--voltage) · [P13](./03-practice.md#p13--small-ball) · [P35](./03-practice.md#p35--five-plates) · [P41](./03-practice.md#p41--cable) · [A3](./02-solved-numericals.md#a3--two-thick-plates) · [A11](./02-solved-numericals.md#a11--ball-in-a-ball)

---

<a id="l10"></a>
## 10. Joining capacitors

![10. Joining capacitors](./assets/learn/l10.webp)

🎬 **Moving picture.** Three capacitors in series are three steps of a staircase. The middle one changes: the smaller it gets, the higher its step.

![Moving picture: steps](./assets/anim/steps.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two buckets side by side on the same floor: the water stands equally high, the volumes add. That is **parallel**. Series is different: there the charge has only one way, and the steps in height add.


**🤔 Think**

1. **Parallel:** both have the same two ends, so the same $V$. $Q=C_1V+C_2V$.
2. **Series:** the piece between two capacitors is an island. It was neutral and stays neutral: $-Q$ on one side, $+Q$ on the other.
3. So all have the same $Q$. Voltages: $\frac Q{C_1}+\frac Q{C_2}=V$.
4. The smaller $C$ needs the larger voltage for the same $Q$.
5. Bridge with equal ratios: no voltage across the middle, leave it out.

**⭐ Result**

$$\boxed{\text{parallel: }C=C_1+C_2\qquad\text{series: }\frac1C=\frac1{C_1}+\frac1{C_2}}$$

**🔍 Test it**

Two equal ones in series: like one with double gap: $\frac C2$. Correct.

**⚠️ A common wrong idea**

Using the resistor rules. Capacitors are the **other way round**.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Three capacitors in series: is the total larger or smaller than the smallest one?

*Answer:* Smaller. Each further one makes the "gap" longer.

**Step 1 (easy).** $4$ μF and $12$ μF in series at $80$ V. Find total, charge and voltages.

*Answer:* $\mathbf3$ **μF**, $\mathbf{240}$ **μC**, $\mathbf{60}$ **V** and $\mathbf{20}$ **V**.

**Step 2 (medium).** $2$ μF in series with a pair ($3$ μF parallel to $1$ μF), all at $30$ V. Find the charge of the $1$ μF.

*Answer:* Pair $4$, total $\frac{2\cdot4}6=\frac43$ μF, $Q=40$ μC. Voltage of the pair $10$ V: $\mathbf{10}$ **μC**.

**Step 3 (hard).** $C_1=1$, $C_2=2$, $C_3=3$ μF meet at P. The other ends are at $12$, $6$ and $0$ V. Find the potential of P.

*Answer:* P is an island: $1(x-12)+2(x-6)+3x=0$: $x=\mathbf4$ **V**.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--two-capacitors) · [P7](./03-practice.md#p7--three-equal-ones) · [P14](./03-practice.md#p14--building-five) · [P20](./03-practice.md#p20--dividing-100-v) · [P21](./03-practice.md#p21--bank-of-capacitors) · [P42](./03-practice.md#p42--square-of-capacitors) · [M13](./02-solved-numericals.md#m13--bridge) · [A5](./02-solved-numericals.md#a5--endless-ladder) · [A14](./02-solved-numericals.md#a14--cube)

---

<a id="l11"></a>
## 11. The energy in the field

![11. The energy in the field](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A camera flash: a small capacitor gives its energy in a thousandth of a second. Where was it? In the **field** between the plates.


**🤔 Think**

1. The first bit of charge costs nothing: no voltage yet.
2. The last bit has to climb the full $V$.
3. On the average: $\frac V2$. So $U=Q\cdot\frac V2$.
4. As a picture: the area of the triangle in the graph of $V$ against $Q$.
5. Per volume: $\frac{\frac12CV^2}{Ad}=\frac12\varepsilon_0E^2$.

**⭐ Result**

$$\boxed{U=\frac12QV=\frac12CV^2=\frac{Q^2}{2C}\qquad u=\frac12\varepsilon_0E^2}$$

**🔍 Test it**

Double voltage: double charge **and** double height: four times the energy. Correct.

**⚠️ A common wrong idea**

$U=QV$. This is what the **battery** gives. Half of it becomes heat in the wires.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which formula do you take when $Q$ is fixed, which one when $V$ is fixed?

*Answer:* $Q$ fixed: $\frac{Q^2}{2C}$. $V$ fixed: $\frac12CV^2$. Then only $C$ changes, and you see the effect at once.

**Step 1 (easy).** A flash capacitor has $100$ μF and $300$ V. Find its energy.

*Answer:* $\frac12\cdot10^{-4}\cdot9\cdot10^4=\mathbf{4.5}$ **J**.

**Step 2 (medium).** $2$ μF and $3$ μF at the same battery, once in parallel and once in series. Compare the stored energies.

*Answer:* Same $V$: like the capacitances, $5:1.2$: $\mathbf{25:6}$.

**Step 3 (hard).** A capacitor $C$ has the voltage $V$. A battery with $3V$ is connected to it, $+$ to $+$. Find the heat.

*Answer:* New charge $2CV$ at $3V$: battery gives $6CV^2$. Stored: $\frac12C(9-1)V^2=4CV^2$. Heat $\mathbf{2CV^2}$.

(Rule: $\frac12C(\Delta V)^2$ with $\Delta V=2V$.)

</details>

🎯 **More of this kind:** [P9](./03-practice.md#p9--three-times-the-voltage) · [P23](./03-practice.md#p23--pull-of-the-plates) · [P24](./03-practice.md#p24--energy-in-the-air) · [M15](./02-solved-numericals.md#m15--battery-account) · [A15](./02-solved-numericals.md#a15--thundercloud)

---

<a id="l12"></a>
## 12. Filling the gap: dielectrics

![12. Filling the gap: dielectrics](./assets/learn/l12.webp)

🎬 **Moving picture.** The molecules turn into the field. At the surfaces charges remain. They weaken the field inside.

![Moving picture: polar](./assets/anim/polar.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Push a plastic sheet between charged plates. The voltmeter falls, although nobody took charge away. The plastic is an insulator. How can it change anything?


**🤔 Think**

1. Its molecules cannot run away, but they **turn** or stretch.
2. Inside, plus and minus of neighbours cancel. At the two surfaces a layer remains.
3. This layer makes a field against the outer one: the field falls to $\frac{E_0}K$.
4. Same charge, smaller voltage: larger $C$.
5. Layers behind each other: series. Beside each other: parallel.

**⭐ Result**

$$\boxed{E=\frac{E_0}K\qquad C=KC_0\qquad\text{slab: }C=\frac{\varepsilon_0A}{d-t+\frac tK}}$$

**🔍 Test it**

$t=0$: $C_0$. $t=d$: $KC_0$. Metal ($K\to\infty$): gap $d-t$. Correct.

**⚠️ A common wrong idea**

"The slab always lowers the field." If the **battery stays on**, $V$ and $d$ are fixed, so $E=\frac Vd$ is the same. The battery sends more charge.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Battery off, slab goes in. Which of $Q,V,E,C,U$ change?

*Answer:* $Q$ stays. $C$ grows $K$ times. $V$, $E$ and $U$ fall to $\frac1K$.

**Step 1 (easy).** $5$ nF with air is charged to $80$ V and separated. A liquid with $K=4$ fills it. Find the voltage and the charge.

*Answer:* $\mathbf{20}$ **V**; still $\mathbf{400}$ **nC**.

**Step 2 (medium).** A gap of $6$ mm has $C_0=10$ pF. A glass plate of $4$ mm with $K=8$ is put in. Find $C$.

*Answer:* $6-4+\frac48=2.5$ mm: $10\cdot\frac6{2.5}=\mathbf{24}$ **pF**.

**Step 3 (hard).** A capacitor is filled: left half $K_1=2$, right half divided into two layers of equal thickness, $K_2=3$ and $K_3=6$. Find $C$ in units of $C_0$.

*Answer:* Right half: layers in series: $\frac{2\cdot3\cdot6}{9}=4$, on half the area: $2$. Left: $1$. Together $\mathbf{3C_0}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--filled-with-plastic) · [P27](./03-practice.md#p27--half-the-area) · [P28](./03-practice.md#p28--thin-foil) · [P30](./03-practice.md#p30--millikan) · [P40](./03-practice.md#p40--slab-that-changes) · [M10](./02-solved-numericals.md#m10--half-filled) · [M11](./02-solved-numericals.md#m11--with-and-without-battery) · [M12](./02-solved-numericals.md#m12--metal-plate-in-the-gap) · [A13](./02-solved-numericals.md#a13--matching-slab-goes-in)

---

<a id="l13"></a>
## 13. Sharing: charge stays, energy does not

![13. Sharing: charge stays, energy does not](./assets/learn/l13.webp)

🎬 **Moving picture.** Two capacitors as two vessels. The charge flows until both levels, the voltages, are equal.

![Moving picture: share](./assets/anim/share.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two water vessels, one full, one empty. Open the pipe between them. The water levels itself. No water is lost. But it splashed, and energy **is** lost.


**🤔 Think**

1. After joining, both have the same two ends: same $V$.
2. The total charge cannot change: $C_1V_1+C_2V_2$.
3. So $V$ is the weighted mean of the two voltages.
4. Energy before minus after is never negative: it becomes heat and a spark.
5. Joined $+$ to $-$: charges subtract.

**⭐ Result**

$$\boxed{V=\frac{C_1V_1+C_2V_2}{C_1+C_2}\qquad\text{loss}=\frac12\frac{C_1C_2}{C_1+C_2}(V_1-V_2)^2}$$

**🔍 Test it**

$V_1=V_2$: nothing flows, loss $0$. Correct.

**⚠️ A common wrong idea**

Starting with "energy before = energy after". The energy is **not** kept here, even with perfect wires.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A full capacitor is joined to an equal empty one. How much of the energy remains?

*Answer:* Half the voltage on both: $2\cdot\frac14=\frac12$.

**Step 1 (easy).** $6$ μF at $30$ V and $3$ μF at $60$ V are joined, plus to plus. Find $V$.

*Answer:* $\frac{180+180}9=\mathbf{40}$ **V**.

**Step 2 (medium).** The same two, plus to minus. Find $V$ and the loss.

*Answer:* $180-180=0$: $\mathbf0$ **V**. All energy: $2.7+5.4=\mathbf{8.1}$ **mJ** is lost.

**Step 3 (hard).** $C$ at the voltage $V$ is joined to an empty $C$, then separated, then to another empty $C$, and so on, $n$ times. Which part of its first energy does it still have?

*Answer:* Each time half the voltage: $\frac V{2^n}$. Energy $\mathbf{\frac1{4^n}}$.

</details>

🎯 **More of this kind:** [P26](./03-practice.md#p26--with-an-equal-one) · [M8](./02-solved-numericals.md#m8--one-gives-one-takes) · [M9](./02-solved-numericals.md#m9--joined-the-wrong-way) · [A8](./02-solved-numericals.md#a8--from-series-to-parallel)

---

<a id="l14"></a>
## 14. Who pulls, who pays?

![14. Who pulls, who pays?](./assets/learn/l14.webp)

🎬 **Moving picture.** The battery is on. The slab is pulled in by the field, and charge flows from the battery.

![Moving picture: slab](./assets/anim/slab.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Hold a slab at the edge of a charged capacitor. It is **sucked in**! With the battery on, the stored energy even grows meanwhile. So who does the work?


**🤔 Think**

1. Write an account like at a bank: what comes in = what is stored + heat + work done.
2. The battery gives $V\cdot\Delta Q$ (or takes it back if charge returns).
3. Your hand gives mechanical work $W$.
4. Battery off: $\Delta Q=0$. Then the hand alone changes $U$.
5. The plates pull each other. Each one sits in the field of the **other**: $\frac E2$.

**⭐ Result**

$$\boxed{V\Delta Q+W=\Delta U+\text{heat}\qquad F_{plates}=\frac{Q^2}{2\varepsilon_0A}}$$

Slab, battery on: $F=\frac12V^2\frac{dC}{dx}$, inwards.

**🔍 Test it**

Slab in, battery on, slowly: $V\Delta Q=V^2\Delta C$, $\Delta U=\frac12V^2\Delta C$. So $W=-\frac12V^2\Delta C$: your hand must **hold it back**. Correct.

**⚠️ A common wrong idea**

"$U$ grows, so the slab is pushed out." You forgot the battery. It pays for both.

</details>

### ✏️ Now you

![Now you: lesson 14](./assets/learn/l14-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 14](./assets/learn/l14-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Pull the plates of a charged, separated capacitor apart. The energy grows. Where does it come from?

*Answer:* From your hand. The plates attract each other, you work against this force.

**Step 1 (easy).** A separated capacitor stores $2$ mJ. The gap is tripled. Which work did you do?

*Answer:* $C$ falls to $\frac13$, $U=\frac{Q^2}{2C}$ becomes $6$ mJ: $\mathbf4$ **mJ**.

**Step 2 (medium).** Battery $100$ V on, $C$ falls from $50$ to $20$ μF because a slab is pulled out slowly. Find the energy that goes back to the battery and the work of the hand.

*Answer:* $\Delta Q=-3$ mC: battery $\mathbf{0.3}$ **J** back. $\Delta U=-0.15$ J. $W=-0.15+0.3=\mathbf{0.15}$ **J**.

**Step 3 (hard).** Two plates ($A=0.02\ \mathrm{m^2}$, gap $1$ mm) lie at $1000$ V. The upper one hangs on a spring balance. By how much does its pull grow?

*Answer:* $F=\frac{\varepsilon_0AV^2}{2d^2}=\frac{8.85\cdot10^{-12}\cdot0.02\cdot10^6}{2\cdot10^{-6}}=\mathbf{0.089}$ **N**. This was used to measure voltages.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4--slab-in-the-pull) · [A10](./02-solved-numericals.md#a10--pulling-the-plates-apart) · [P37](./03-practice.md#p37--battery-turned-round)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
