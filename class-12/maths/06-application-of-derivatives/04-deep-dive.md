# Application of Derivatives — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> A dot means derivative by time: $\dot x=\frac{dx}{dt}$. $D$: discriminant of a quadratic.

> 🎮 **Play the chapter:** [The inventor of Lake Serena](https://namansinghpatel.github.io/JEE-Forge/play/application-of-derivatives.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Everything changes together](#1-a-plan-for-every-question)
2. [The tangent replaces the curve](#7-newton-s-way-to-a-root)
3. [The line of signs](#2-the-line-of-signs)
4. [Hill, valley or neither](#3-three-points-where-the-deriv)
5. [The best of all](#5-the-tin-and-its-price)
6. [Shortest time, shortest way](#6-why-light-takes-the-shortest)
7. [How many roots?](#how-many-roots)
8. [Always above](#inequalities)
9. [Curves in space](#8-curves-in-space)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. Everything changes together

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** derivative = rate of change.<br>
**The next question:** one length grows. How fast does the other one shrink?

🎬 The foot moves evenly to the right. The top falls faster and faster.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The ladder slides">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Sliding ladder">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Name the quantities. **One equation** between them.

**Step 2.** Differentiate both sides by time.

**Step 3.** **Only now** put in the numbers.

**Step 4.** A quantity that shrinks has a **negative** rate.

**Step 5.** Too many letters? Similar triangles remove one (water in a cone: $r$ with $h$).

**⭐ Result.** $x^2+y^2=L^2\Rightarrow x\dot x+y\dot y=0$

**📎 Also useful.**

**A plan for every question of this chapter**

| Asked | First step |
|---|---|
| "at which rate" | one equation, differentiate by $t$ |
| tangent through an outside point | point of contact $(t,f(t))$ |
| "is increasing for all $x$" | $f'\ge0$, discriminant |
| "greatest value on $[a,b]$" | critical points **and** ends |
| "number of real roots" | graph with extreme values |
| "prove $f\gt g$" | $h=f-g$, start value, $h'$ |
| nearest point | square of the distance, or normal |
| "at least one root of $f'$" | Rolle |

- Area of a circle by $r$: $2\pi r$, the circumference. Volume of a ball by $r$: $4\pi r^2$, the surface. A thin skin has the volume surface $\times$ thickness.
- Acceleration $=v\dfrac{dv}{ds}$. Marginal cost $=C'(x)$.

</details>

> 🟡 **Key idea:** Equation first, derivative second, numbers last.

> 🟢 **Tip:** Check the units: cm$^3$/s on both sides.

> 🔴 **Careful:** Numbers put in too early make everything constant, and the derivative $0$.



### ✋ Your turn

A balloon gets $900$ cm$^3$ of gas each second. How fast grows $r$ at $r=15$ cm?

<details><summary>💡 Hint</summary>

$\dot V=4\pi r^2\dot r$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{900}{900\pi}=\mathbf{\dfrac1\pi}$ **cm/s**.

</details>

### 🎓 Exam level

(a) A $5$ m ladder; the foot moves away at $2$ cm/s. How fast falls the top when the foot is $4$ m from the wall? (b) Water runs at $5$ m$^3$/h into a cone (point below) with $r=\frac h2$. How fast rises the level at $h=4$ m?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) $V=\frac{\pi h^3}{12}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $y=3$: $\dot y=-\dfrac{4\cdot2}3=-\dfrac83$: it falls with $\mathbf{\frac83}$ **cm/s**.

**(b)** $5=\dfrac{\pi h^2}4\dot h=4\pi\dot h$: $\dot h=\dfrac5{4\pi}=\mathbf{0.40}$ **m/h**.

**🔍 Test.** (b) Surface $\pi\cdot2^2=4\pi$ m$^2$, times $0.40$ m/h: $5$ m$^3$/h. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [A1](./02-solved-numericals.md#a1)

⬇️ **Why go deeper?** The derivative is also the slope of a line. What can one do with this line?

---

<a id="7-newton-s-way-to-a-root"></a>
## 🤿 2. The tangent replaces the curve

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** slope $f'(a)$.<br>
**The next question:** what are tangents, normals and angles good for?

🎬 Up to the curve, down along the tangent: in two steps almost $\sqrt2$.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Newton slides down the tangent">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Newton iteration">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Tangent:** $y-y_1=f'(x_1)(x-x_1)$. **Normal:** slope $-\dfrac1{f'(x_1)}$.

**Step 2.** Is the point on the curve? If **not**: contact $(t,f(t))$, let the tangent pass through the point.

**Step 3.** **Angle** between curves: $\tan\theta=\left\lvert\dfrac{m_1-m_2}{1+m_1m_2}\right\rvert$ at the common point.

**Step 4.** **Small change:** $f(x+h)\approx f(x)+h\thinspace f'(x)$.

**Step 5.** **Newton:** replace the curve by its tangent, again and again.

**⭐ Result.** $x_{new}=x-\dfrac{f(x)}{f'(x)}$

**📎 Also useful.**

- $\sqrt2$ from $x^2-2$, start $1.5$: $1.4167$, then $1.414216$. Two steps, five right digits.
- $y=x^n$: the percent error of $y$ is $n$ times that of $x$. The mistake of the tangent is about $\frac12f''h^2$.
- Subtangent $\left\lvert\dfrac ym\right\rvert$, subnormal $|ym|$.
- Right angle: $m_1m_2=-1$. Touching: $m_1=m_2$.
- $\frac{x^2}{a}+\frac{y^2}{b}=1$ and $\frac{x^2}{c}+\frac{y^2}{d}=1$ cut at right angles if $a-b=c-d$.
- With a parameter: $m=\dfrac{\dot y}{\dot x}$.

</details>

> 🟡 **Key idea:** Close to the point nobody can tell curve and tangent apart.

> 🟢 **Tip:** Common tangent of two curves: same slope **and** same line.

> 🔴 **Careful:** First test whether the given point lies on the curve.



### ✋ Your turn

Tangent to $y=x^2$ at $x=3$?

<details><summary>💡 Hint</summary>

Slope $6$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{y=6x-9}$.

</details>

### 🎓 Exam level

(a) Tangents to $y=x^2$ through $(1,-3)$? (b) $\sqrt{26}$ with the tangent? (c) Angle between $y=x^2$ and $y^2=x$ at $(1,1)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) The point is not on the curve.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $-3-t^2=2t(1-t)$: $t^2-2t-3=0$: $t=3,-1$: $\mathbf{y=6x-9}$ and $\mathbf{y=-2x-1}$.

**(b)** $5+\dfrac1{10}=\mathbf{5.1}$.

**(c)** $m=2,\frac12$: $\tan\theta=\dfrac{3/2}2=\mathbf{\dfrac34}$.

**🔍 Test.** (b) $5.1^2=26.01$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P33](./03-practice.md#p33) · [P35](./03-practice.md#p35) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3)

⬇️ **Why go deeper?** One point was easy. What does the slope tell about the whole curve?

---

<a id="2-the-line-of-signs"></a>
## 🤿 3. The line of signs

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $f'$ in factors.<br>
**The next question:** where does a function rise, where does it fall?

🎬 Where the line below shows $+$, the tangent points up.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The sign decides">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Rising and falling">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $f'\gt0$: rising. $f'\lt0$: falling.

**Step 2.** Factor $f'$, mark its zeros on a line.

**Step 3.** Write the signs. At a **double** zero the sign does not change.

**Step 4.** Also mark points where $f'$ or $f$ does not exist.

**Step 5.** **Rising on** $\mathbb R$: $f'\ge0$ everywhere; for a quadratic $f'$: $A\gt0$ and $D\le0$.

**⭐ Result.** signs of $f'$ = map of $f$

**📎 Also useful.**

**Example:** $f'(x)=x(x-2)^2(x+1)$: zeros $-1,0,2$.

| | $x\lt-1$ | $(-1,0)$ | $(0,2)$ | $x\gt2$ |
|---|---|---|---|---|
| sign of $f'$ | $+$ | $-$ | $+$ | $+$ |
| $f$ | rises | falls | rises | rises |

Maximum at $-1$, minimum at $0$, **nothing** at $2$: an even power does not change the sign.

- Rising only on an interval: bring the parameter to one side: $a\ge g(x)$ there, so $a\ge$ largest $g$.
- $f(g(x))$: two falling functions in a row rise.

</details>

> 🟡 **Key idea:** Only the sign matters, not the size.

> 🟢 **Tip:** Test one easy number in every piece, for example $x=0$.

> 🔴 **Careful:** $-\frac1x$ rises on each side, but not on its whole domain: $f(-1)=1\gt f(1)=-1$.



### ✋ Your turn

Where does $x^3-3x$ fall?

<details><summary>💡 Hint</summary>

$3(x-1)(x+1)$.

</details>

<details><summary>✅ Answer</summary>

On $\mathbf{[-1,1]}$.

</details>

### 🎓 Exam level

(a) $f(x)=2x^3-9x^2+12x+1$: rising and falling? (b) For which $a$ is $x^3+ax^2+3x+1$ rising on $\mathbb R$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Factor. Then $D\le0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $6(x-1)(x-2)$: rises on $(-\infty,1]$ and $[2,\infty)$, falls on $[1,2]$.

**(b)** $4a^2-36\le0$: $\mathbf{-3\le a\le3}$.

**🔍 Test.** (b) $a=3$: $(x+1)^3$: rises. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M12](./02-solved-numericals.md#m12) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P21](./03-practice.md#p21) · [P34](./03-practice.md#p34) · [A8](./02-solved-numericals.md#a8) · [JM1](./06-iit-jee.md#jm1) · [JM5](./06-iit-jee.md#jm5) · [JA1](./06-iit-jee.md#ja1) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Where the sign changes, there is a hill or a valley.

---

<a id="3-three-points-where-the-deriv"></a>
## 🤿 4. Hill, valley or neither

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** line of signs.<br>
**The next question:** $f'(c)=0$. Is that already an extremum?

🎬 Four points, four characters. Watch how the small tangent tilts.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Four kinds of points">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Critical points">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Critical:** $f'(c)=0$ or $f'(c)$ does not exist.

**Step 2.** **First test:** $+\to-$ maximum, $-\to+$ minimum, no change: neither. Always works.

**Step 3.** **Second test:** $f''(c)\lt0$ maximum, $\gt0$ minimum, $=0$: no answer.

**Step 4.** First derivative that is not $0$ is the $n$-th: $n$ even: extremum, $n$ odd: none.

**Step 5.** **Inflection:** $f''$ **changes its sign**.

**⭐ Result.** sign change decides

**📎 Also useful.**

| | $x^3$ | $x^4$ | $-x^4$ |
|---|---|---|---|
| $f'(0)$ | $0$ | $0$ | $0$ |
| $f''(0)$ | $0$ | $0$ | $0$ |
| at $0$ | neither | minimum | maximum |

<a id="4-extrema-without-a-derivative"></a>

**Extrema without a derivative.** $f(x)=|x-1|+|x-3|$: slopes $-2,\ 0,\ 2$. Smallest value $2$ on the whole piece $[1,3]$. $f(x)=x^{2/3}$: cusp at $0$, minimum there, $f'(0)$ does not exist. Setting only $f'=0$ misses these points.

- $f''\gt0$: the curve lies above its tangents; $f''\lt0$: below.
- Given extrema: each gives two equations: value and $f'=0$.
- A cubic with maximum **and** minimum: $D\gt0$; none: $D\le0$.

</details>

> 🟡 **Key idea:** $f'=0$ makes a suspect, the sign change is the proof.

> 🟢 **Tip:** $f'=(x-a)^m(x-b)^n\cdots$: extremum at $a$ only for odd $m$.

> 🔴 **Careful:** $f''(c)=0$ does not yet mean inflection: $x^4$.



### ✋ Your turn

Extrema of $x^3-3x$?

<details><summary>💡 Hint</summary>

$x=\pm1$.

</details>

<details><summary>✅ Answer</summary>

Maximum $(-1,2)$, minimum $(1,-2)$.

</details>

### 🎓 Exam level

$f(x)=x^{2/3}(5-x)$: all local extrema?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Product rule, one fraction.

</details>

<details><summary>✅ <b>Solution</b></summary>

$f'(x)=\dfrac{5(2-x)}{3\sqrt[3]x}$.

$x=0$: $f'$ does not exist, $-\to+$: **minimum** $(0,0)$, a cusp. $x=2$: $+\to-$: **maximum** $\left(2,\ 3\sqrt[3]4\right)$.

**🔍 Test.** $f(1)=4$, $f(2)=4.76$, $f(3)=4.16$. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B15](./02-solved-numericals.md#b15) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P26](./03-practice.md#p26) · [P29](./03-practice.md#p29) · [P38](./03-practice.md#p38) · [P41](./03-practice.md#p41) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [A4](./02-solved-numericals.md#a4) · [A10](./02-solved-numericals.md#a10) · [A12](./02-solved-numericals.md#a12) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7) · [JM10](./06-iit-jee.md#jm10) · [JA5](./06-iit-jee.md#ja5) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Local hills are known. Which one is the highest of all?

---

<a id="5-the-tin-and-its-price"></a>
## 🤿 5. The best of all

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** critical points.<br>
**The next question:** how do you find the largest box or the cheapest tin?

🎬 The tin becomes wide or slim, the volume stays. Watch the point on the curve.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The cheapest tin">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Optimal tin">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Sketch, name the variables.

**Step 2.** What shall be largest or smallest? Write it as a function.

**Step 3.** The condition removes one variable. Note the **domain**.

**Step 4.** $f'=0$, and compare with the **ends**: $f(a)$, $f(b)$, $f(\text{critical})$.

**Step 5.** Answer the question: the place or the value?

**⭐ Result.** closed tin: $r^3=\dfrac V{2\pi}$, so $h=2r$

**📎 Also useful.**

**The tin:** $S=2\pi r^2+\dfrac{2V}r$, $S'=0$: $r^3=\dfrac V{2\pi}$: as high as wide. A real tin is higher: lids are cut from squares and the corners are lost. Then $8r^2$ stands instead of $2\pi r^2$, and $\dfrac hr=\dfrac8\pi=2.55$.

| Given | Best shape |
|---|---|
| rectangle, perimeter fixed, or in a circle | square |
| open tin, volume fixed | $h=r$ |
| cone, slant height fixed | $\tan\alpha=\sqrt2$ |
| cone in a ball | $h=\frac43R$ |
| cylinder in a ball | $h=\frac{2R}{\sqrt3}$ |

- $a+b\ge2\sqrt{ab}$, equality for $a=b$. $\ x^py^q$ with $x+y$ fixed: largest for $\dfrac xp=\dfrac yq$.
- $a\sin x+b\cos x$: from $-\sqrt{a^2+b^2}$ to $\sqrt{a^2+b^2}$.
- Exactly **one** critical point, and it is a local maximum: then it is the largest value.
- Open interval: also look at the limits at the ends. A largest value may not exist.

</details>

> 🟡 **Key idea:** Compare only ends and critical points.

> 🟢 **Tip:** A root? Make its **square** largest. The place is the same.

> 🔴 **Careful:** $\max|f|$: compare the absolute values, a deep valley may win.



### ✋ Your turn

Rectangle with perimeter $20$: largest area?

<details><summary>💡 Hint</summary>

$x(10-x)$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{25}$, a square.

</details>

### 🎓 Exam level

(a) From a square sheet of $18$ cm cut equal squares at the corners and fold an open box. Best cut? (b) Largest and smallest value of $2x^3-15x^2+36x+1$ on $[1,5]$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $V=x(18-2x)^2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $V'=(18-2x)(18-6x)$: $x=\mathbf3$ cm, $V=432$ cm$^3$.

**(b)** $6(x-2)(x-3)$: $f(1)=24$, $f(2)=29$, $f(3)=28$, $f(5)=56$: largest $\mathbf{56}$, smallest $\mathbf{24}$.

**🔍 Test.** (a) $x=2$: $392$; $x=4$: $400$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P30](./03-practice.md#p30) · [P36](./03-practice.md#p36) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [M5](./02-solved-numericals.md#m5) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M14](./02-solved-numericals.md#m14) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A13](./02-solved-numericals.md#a13) · [JM2](./06-iit-jee.md#jm2) · [JM8](./06-iit-jee.md#jm8) · [JA2](./06-iit-jee.md#ja2) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** Nature also looks for the smallest value.

---

<a id="6-why-light-takes-the-shortest"></a>
## 🤿 6. Shortest time, shortest way

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $f'=0$, distance formula.<br>
**The next question:** why does light bend at the water, and where is a curve nearest?

🎬 Long on land, short in the water. The dashed way is the fastest.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: The fastest way">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Fermat principle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Time $T(x)=\dfrac{\sqrt{a^2+x^2}}{v_1}+\dfrac{\sqrt{b^2+(d-x)^2}}{v_2}$.

**Step 2.** $T'=0$: $\dfrac{\sin i}{v_1}=\dfrac{\sin r}{v_2}$: the law of refraction.

**Step 3.** **Point to curve:** the shortest way runs along the **normal**.

**Step 4.** Take $(t,f(t))$ and make the **square** of the distance smallest.

**Step 5.** **Line and curve:** where the tangent is parallel to the line.

**⭐ Result.** nearest: the connecting line is at a right angle to the curve

**📎 Also useful.**

- Two curves without a common point: common normal.
- For circles: distance to the centre minus radius.
- River and road problems are the same as light: two speeds, one edge.
- If the critical point lies outside the allowed piece, the best place is an end.

</details>

> 🟡 **Key idea:** $T'=0$: a small step to the side changes nothing.

> 🟢 **Tip:** $(d^2)'=0$ has no roots and the same solution.

> 🔴 **Careful:** Is the critical point inside the allowed piece?



### ✋ Your turn

Shortest distance between $y=x^2$ and $y=x-1$?

<details><summary>💡 Hint</summary>

Slope $1$: $x=\frac12$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{\left\lvert\frac12-\frac14-1\right\rvert}{\sqrt2}=\mathbf{\dfrac{3\sqrt2}8}$.

</details>

### 🎓 Exam level

(a) A boat is $3$ km from a straight shore; the goal is on the shore, $6$ km further along. Rowing $4$ km/h, running $5$ km/h. Where to land, and how long does it take? (b) Shortest distance from $(0,3)$ to $y=x^2$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $T(x)$. (b) Square.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac x{4\sqrt{9+x^2}}=\dfrac15$: $x=\mathbf4$ km; $T=\dfrac54+\dfrac25=\mathbf{1.65}$ h.

**(b)** $t^2+(t^2-3)^2$: $t^2=\dfrac52$: $\sqrt{\dfrac52+\dfrac14}=\mathbf{\dfrac{\sqrt{11}}2}$.

**🔍 Test.** (a) Rowing straight: $\dfrac{\sqrt{45}}4=1.68$ h: longer. Right.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13) · [P37](./03-practice.md#p37) · [P42](./03-practice.md#p42) · [A11](./02-solved-numericals.md#a11)

⬇️ **Why go deeper?** Hills and valleys known: now you can count roots.

---

<a id="how-many-roots"></a>
## 🤿 7. How many roots?

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** extreme values.<br>
**The next question:** how many solutions has $f(x)=k$, if you cannot solve it?

🎬 The orange line rises and falls. Between top and bottom it meets the curve three times.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Lay a line and count">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Counting roots of a cubic">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Bring the parameter to one side: $f(x)=k$.

**Step 2.** Maxima, minima and the limits at the ends.

**Step 3.** Between two critical points $f$ is monotone: at most **one** root.

**Step 4.** Lay the line $y=k$ and count.

**Step 5.** **Cubic** $f(x)=0$: three different roots exactly if (maximum value) $\cdot$ (minimum value) $\lt0$.

**⭐ Result.** hills, valleys, ends $\Rightarrow$ count

**📎 Also useful.**

**Sketch a curve:** 1. domain, symmetry, zeros; 2. limits, asymptotes ($y=mx+c$ with $m=\lim\frac{f(x)}x$); 3. $f'$; 4. $f''$; 5. draw.

**Example** $\dfrac{\ln x}x$: domain $x\gt0$, zero at $1$, top $\left(e,\frac1e\right)$, inflection at $e^{3/2}$, then slowly down to $0$.

- **Rolle:** $f$ has $n$ zeros: $f'$ has at least $n-1$.
- To show $f'(c)+f(c)g'(c)=0$: Rolle for $f\thinspace e^{g}$.
- A double root: $f=0$ and $f'=0$ together.

</details>

> 🟡 **Key idea:** Counting needs no solving, only a sketch.

> 🟢 **Tip:** $e^x=kx$: study $\dfrac{e^x}x$, not two curves.

> 🔴 **Careful:** Look at the ends, too: does the curve come from $-\infty$ or from $0$?



### ✋ Your turn

How many real roots has $x^3-3x+1=0$?

<details><summary>💡 Hint</summary>

Values $3$ and $-1$.

</details>

<details><summary>✅ Answer</summary>

$3\cdot(-1)\lt0$: $\mathbf3$.

</details>

### 🎓 Exam level

How many real solutions has $e^x=kx$, depending on $k$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$g(x)=\dfrac{e^x}x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$g'=\dfrac{e^x(x-1)}{x^2}$: minimum $g(1)=e$ for $x\gt0$; for $x\lt0$ it runs from $0$ down to $-\infty$.

$k\gt e$: $\mathbf2$; $k=e$: $\mathbf1$; $0\le k\lt e$: $\mathbf0$; $k\lt0$: $\mathbf1$.

**🔍 Test.** $y=ex$ is the tangent of $e^x$ at $1$. Right.

</details>

🎯 **More of this kind:** [M10](./02-solved-numericals.md#m10) · [M15](./02-solved-numericals.md#m15) · [P27](./03-practice.md#p27) · [P39](./03-practice.md#p39) · [P45](./03-practice.md#p45) · [A7](./02-solved-numericals.md#a7) · [A14](./02-solved-numericals.md#a14) · [A15](./02-solved-numericals.md#a15) · [JM9](./06-iit-jee.md#jm9) · [JA3](./06-iit-jee.md#ja3) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** One more art: proving that one function is always larger.

---

<a id="inequalities"></a>
## 🤿 8. Always above

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** rising, falling.<br>
**The next question:** how do you prove $f(x)\gt g(x)$ for all $x$?

🎬 At $0$ both are equal. From there the blue curve runs away.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Start above, rise faster">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Proving inequalities">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Take $h=f-g$.

**Step 2.** Start: $h(a)\ge0$. Then $h'\gt0$ for $x\gt a$: so $h\gt0$.

**Step 3.** $h'$ is not clear? Study $h'$ in the same way.

**Step 4.** **Bounds:** $m\le f'\le M$ gives $m(b-a)\le f(b)-f(a)\le M(b-a)$.

**Step 5.** **Which is larger?** Find a function that contains both, for example $\dfrac{\ln x}x$.

**⭐ Result.** $e^x\gt1+x$, $\quad\ln(1+x)\lt x\quad(x\gt0)$

**📎 Also useful.**

- $\dfrac x{1+x}\lt\ln(1+x)\lt x$ for $x\gt0$.
- $\sin x\lt x\lt\tan x$ for $0\lt x\lt\frac\pi2$.
- $\dfrac{2x}\pi\lt\sin x$ for $0\lt x\lt\frac\pi2$: the chord lies below the bent curve.
- $\dfrac{\ln x}x$ has its top at $e$: $e^\pi\gt\pi^e$.
- Two conditions from $f''\gt0$: $f\left(\frac{a+b}2\right)\lt\frac{f(a)+f(b)}2$.

</details>

> 🟡 **Key idea:** Good start and a larger slope: nobody can catch up.

> 🟢 **Tip:** Draw both graphs first: then you know what you want to prove.

> 🔴 **Careful:** Test the start value. Without it $h'\gt0$ proves nothing.



### ✋ Your turn

Show $\sin x\lt x$ for $x\gt0$ (small $x$).

<details><summary>💡 Hint</summary>

$h=x-\sin x$.

</details>

<details><summary>✅ Answer</summary>

$h(0)=0$, $h'=1-\cos x\ge0$: done.

</details>

### 🎓 Exam level

(a) Show $x-\dfrac{x^2}2\lt\ln(1+x)$ for $x\gt0$. (b) Which is larger, $e^\pi$ or $\pi^e$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $h$. (b) Logarithm.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $h=\ln(1+x)-x+\dfrac{x^2}2$: $h(0)=0$, $h'=\dfrac1{1+x}-1+x=\dfrac{x^2}{1+x}\gt0$.

**(b)** $\dfrac{\ln e}e\gt\dfrac{\ln\pi}\pi$: $\pi\gt e\ln\pi$: $\mathbf{e^\pi\gt\pi^e}$.

**🔍 Test.** (b) $23.14$ against $22.46$. Right.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11) · [P28](./03-practice.md#p28) · [P40](./03-practice.md#p40) · [A9](./02-solved-numericals.md#a9) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Now look up: derivatives fly rockets.

---

<a id="8-curves-in-space"></a>
## 🤿 9. Curves in space

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** maximum, Newton.<br>
**The next question:** where do astronomers and engineers need $f'=0$?

🎬 Blue falls, green rises. Their product, the red pressure, has a top.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The hardest moment of a rocket">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Rocket pressure">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Rocket:** the pressure on the nose is $\frac12\rho v^2$. $\rho$ falls, $v$ grows: a maximum ("max q"). Engines are throttled there.

**Step 2.** **Orbit:** the distance to the Sun has $\dot r=0$ exactly at the nearest and the farthest point.

**Step 3.** **Telescope:** focusing means finding the maximum of the sharpness. Near it the change is tiny, because $f'=0$: that is why the last bit is hard to see.

**Step 4.** **Kepler's equation** $M=E-e\sin E$: solved with Newton.

**Step 5.** **Spectrum of a star:** the colour with the largest intensity tells its temperature.

**⭐ Result.** $q=h\thinspace e^{-h/H}$ is largest at $h=H$

**📎 Also useful.**

- Model of a rocket: air $\rho=\rho_0e^{-h/H}$ with $H\approx8$ km, steady acceleration $v^2=2ah$: $q=\rho_0a\cdot he^{-h/H}$.
- Newton for Kepler: $E_{new}=E-\dfrac{E-e\sin E-M}{1-e\cos E}$. Two or three steps are enough for a space probe.

</details>

> 🟡 **Key idea:** At a maximum nothing changes at first: easy to be near, hard to hit.

> 🟢 **Tip:** Product of a falling and a rising function: look for the top in between.

> 🔴 **Careful:** Largest speed and largest pressure are not at the same place.



### ✋ Your turn

$q=h\thinspace e^{-h/8}$ ($h$ in km): where is the pressure largest?

<details><summary>💡 Hint</summary>

Product rule.

</details>

<details><summary>✅ Answer</summary>

$1-\dfrac h8=0$: $h=\mathbf8$ **km**.

</details>

### 🎓 Exam level

Solve $E-0.5\sin E=1$ (radians) with two Newton steps from $E=1$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$f'=1-0.5\cos E$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$f(1)=-0.4207$, $f'(1)=0.7298$: $E=1.5765$.

$f=0.0765$, $f'=1.0028$: $E=\mathbf{1.500}$.

**🔍 Test.** $1.500-0.5\cdot0.9975=1.001$. The exact value is $1.4987$. Right.

</details>

🎯 **More of this kind:** [P3](./03-practice.md#p3)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Slope as speed and as line | 1, 2 | Differentiate the equation; the tangent replaces the curve. |
| Signs of the slope | 3, 4, 7, 8 | They draw the map: hills, valleys, roots, always above. |
| The best of all | 5, 6, 9 | One variable, $f'=0$, and never forget the ends. |

### 🏁 The last dive

$f(x)=x^3-6x^2+9x+1$. (a) Where does $f$ rise and fall? (b) Local extrema and inflection? (c) Largest and smallest value on $[0,5]$? (d) For which $k$ has $f(x)=k$ three different solutions? (e) Tangent at the inflection point? (f) A point runs along the curve with $\dot x=2$. How fast does $y$ change at $x=4$? (g) One Newton step for $f(x)=0$ from $x=0$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Factor $f'$ (depth 3).
2. Sign change, $f''$ (depth 4).
3. Ends (depth 5).
4. Between the values (depth 7).
5. Point and slope (depth 2).
6. $\dot y=f'(x)\dot x$ (depth 1).
7. Depth 2.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $3(x-1)(x-3)$: rises on $(-\infty,1]$, $[3,\infty)$; falls on $[1,3]$.

**(b)** Maximum $\mathbf{(1,5)}$, minimum $\mathbf{(3,1)}$, inflection $\mathbf{(2,3)}$.

**(c)** $f(0)=1$, $f(1)=5$, $f(3)=1$, $f(5)=21$: $\mathbf{21}$ and $\mathbf1$.

**(d)** $\mathbf{1\lt k\lt5}$.

**(e)** Slope $-3$: $\mathbf{y=-3x+9}$.

**(f)** $f'(4)=9$: $\mathbf{18}$.

**(g)** $0-\dfrac19=\mathbf{-\dfrac19}$.

**🔍 Does it make sense?** (b) The inflection lies in the middle between maximum and minimum: $(2,3)$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The inventor of Lake Serena](https://namansinghpatel.github.io/JEE-Forge/play/application-of-derivatives.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Domain** noted?
- **Ends** of the interval compared?
- **Corners** found?
- Sign change tested?
- Place **or** value asked?

</details>

> 🟢 **Tip:** Extreme value: put in a number a little to the left and a little to the right.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Differentiate first, then put in the numbers.
> - [ ] Rate of something that shrinks: minus.
> - [ ] Is the point on the curve?
> - [ ] Domain first, especially with $\ln$ and roots.
> - [ ] Corners are critical points, too.
> - [ ] Ends of the interval.
> - [ ] $f''=0$ proves nothing.
> - [ ] Rising on $\mathbb R$: $D\le0$, not $D\lt0$.
> - [ ] Asked: the place or the value?

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
