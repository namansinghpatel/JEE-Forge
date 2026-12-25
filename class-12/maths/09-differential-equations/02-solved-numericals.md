# Differential Equations — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $y'=\frac{dy}{dx}$. IF = integrating factor. $C$ = any constant; it may change its value from line to line. A starting value such as $y(0)=2$ fixes $C$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Order and degree · [B2](#b2) Not defined · [B3](#b3) Test a solution · [B4](#b4) Two constants · [B5](#b5) Lines · [B6](#b6) Separate · [B7](#b7) Two arcs · [B8](#b8) Sum in the exponent · [B9](#b9) Homogeneous · [B10](#b10) Linear · [B11](#b11) First divide · [B12](#b12) With tan · [B13](#b13) Bacteria · [B14](#b14) Slope and point · [B15](#b15) Constants

**🟡 Medium** — [M1](#m1) Melt the constants · [M2](#m2) Circles touching the axis · [M3](#m3) Sum squared · [M4](#m4) Sum of squares · [M5](#m5) Logs inside · [M6](#m6) Starting value and maximum · [M7](#m7) Turn it round · [M8](#m8) Arc tangent · [M9](#m9) Hot tea · [M10](#m10) Halved tangent · [M11](#m11) Slope is the sum · [M12](#m12) With a root · [M13](#m13) See the piece · [M14](#m14) Mothball · [M15](#m15) Value at 2

**🔴 Advanced** — [A1](#a1) Bernoulli · [A2](#a2) Angle inside · [A3](#a3) At right angles · [A4](#a4) Salt · [A5](#a5) Integral inside · [A6](#a6) JEE classic · [A7](#a7) Empty tank · [A8](#a8) Shift first · [A9](#a9) Read the field · [A10](#a10) Second order · [A11](#a11) Limited growth · [A12](#a12) One third of the rectangle · [A13](#a13) JEE Main type · [A14](#a14) Hidden linear · [A15](#a15) From a rule

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Order and degree

![B1 Order and degree](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Give order and degree: (a) $y''+(y')^3=x$, (b) $(y''')^2+y'=y$, (c) $\sqrt{1+(y')^2}=y''$.

**Step 1.** (c) square first.

**✅ Answer.** (a) $2$, $1$; (b) $3$, $2$; (c) $2$, $2$

</details>

---

<a id="b2"></a>
### B2 · Not defined

![B2 Not defined](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Order and degree of $y''+\sin(y')=0$?

**Step 1.** $\sin(y')$ is not a polynomial.

**✅ Answer.** order $2$, degree not defined

</details>

---

<a id="b3"></a>
### B3 · Test a solution

![B3 Test a solution](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** For which $r$ is $y=e^{rx}$ a solution of $y''-y'-2y=0$?

**Step 1.** $r^2-r-2=0$.

**✅ Answer.** $2$ and $-1$

</details>

---

<a id="b4"></a>
### B4 · Two constants

![B4 Two constants](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the equation of the family $y=A\cos2x+B\sin2x$.

**Step 1.** Differentiate twice: $y''=-4y$.

**✅ Answer.** $y''+4y=0$

</details>

---

<a id="b5"></a>
### B5 · Lines

![B5 Lines](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the equation of all lines through the origin (not vertical).

**Step 1.** $y=mx$, $m=y'$.

**✅ Answer.** $xy'=y$

</details>

---

<a id="b6"></a>
### B6 · Separate

![B6 Separate](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'=xy$, $y(0)=2$.

**Step 1.** $\ln|y|=\frac{x^2}2+C$.

**✅ Answer.** $y=2e^{x^2/2}$

</details>

---

<a id="b7"></a>
### B7 · Two arcs

![B7 Two arcs](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'=\frac{1+y^2}{1+x^2}$, $y(0)=1$.

**Step 1.** $\tan^{-1}y=\tan^{-1}x+\frac\pi4$.

**✅ Answer.** $y=\frac{1+x}{1-x}$

</details>

---

<a id="b8"></a>
### B8 · Sum in the exponent

![B8 Sum in the exponent](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'=e^{x+y}$, $y(0)=0$.

**Step 1.** $e^{-y}dy=e^xdx$: $-e^{-y}=e^x+C$.

**✅ Answer.** $e^x+e^{-y}=2$

</details>

---

<a id="b9"></a>
### B9 · Homogeneous

![B9 Homogeneous](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'=\frac{x+y}x$, $x\gt0$.

**Step 1.** $y=vx$: $xv'=1$.

**✅ Answer.** $y=x\ln x+Cx$

</details>

---

<a id="b10"></a>
### B10 · Linear

![B10 Linear](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'+y=e^x$.

**Step 1.** IF $=e^x$: $ye^x=\frac{e^{2x}}2+C$.

**✅ Answer.** $y=\frac{e^x}2+Ce^{-x}$

</details>

---

<a id="b11"></a>
### B11 · First divide

![B11 First divide](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $xy'+2y=x^2$, $y(1)=0$.

**Step 1.** $P=\frac2x$, IF $=x^2$: $yx^2=\frac{x^4}4+C$.

**✅ Answer.** $y=\frac14\left(x^2-\frac1{x^2}\right)$

</details>

---

<a id="b12"></a>
### B12 · With tan

![B12 With tan](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'+y\tan x=\cos x$.

**Step 1.** IF $=\sec x$: $y\sec x=x+C$.

**✅ Answer.** $y=(x+C)\cos x$

</details>

---

<a id="b13"></a>
### B13 · Bacteria

![B13 Bacteria](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A culture grows at a rate proportional to its size and doubles in $3$ h. When is it $8$ times as big?

**Step 1.** Three doublings.

**✅ Answer.** after $9$ h

</details>

---

<a id="b14"></a>
### B14 · Slope and point

![B14 Slope and point](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A curve through $(3,4)$ has the slope $-\frac xy$ at each point. Find it.

**Step 1.** $y\thinspace dy=-x\thinspace dx$.

**✅ Answer.** $x^2+y^2=25$

</details>

---

<a id="b15"></a>
### B15 · Constants

![B15 Constants](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many free constants has (a) the general, (b) a particular solution of an equation of order $3$?

**Step 1.** By definition.

**✅ Answer.** (a) $3$; (b) $0$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Melt the constants

![M1 Melt the constants](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the order of the equation of $y=(c_1+c_2)\cos(x+c_3)-c_4e^{x+c_5}$.

> [!TIP]
> 🧭 **Think first.** How many constants are really free?

**Step 1.** $c_1+c_2=A$; $c_4e^{c_5}=B$: $A$, $c_3$, $B$.

**✅ Answer.** $3$

> [!WARNING]
> **Trap.** $5$.

</details>

---

<a id="m2"></a>
### M2 · Circles touching the axis

![M2 Circles touching the axis](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the equation of all circles that touch the x-axis at the origin.

> [!TIP]
> 🧭 **Think first.** $x^2+y^2=2ay$.

**Step 1.** $2x+2yy'=2ay'$, and $2a=\frac{x^2+y^2}y$.

**✅ Answer.** $(x^2-y^2)y'=2xy$

> [!WARNING]
> **Trap.** Leaving $a$ in.

</details>

---

<a id="m3"></a>
### M3 · Sum squared

![M3 Sum squared](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'=(x+y)^2$, $y(0)=0$.

> [!TIP]
> 🧭 **Think first.** $u=x+y$.

**Step 1.** $u'=1+u^2$: $\tan^{-1}u=x+C$, $C=0$.

**✅ Answer.** $y=\tan x-x$

> [!WARNING]
> **Trap.** $u'=u^2$.

</details>

---

<a id="m4"></a>
### M4 · Sum of squares

![M4 Sum of squares](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'=\frac{x^2+y^2}{2xy}$, the curve goes through $(1,0)$.

> [!TIP]
> 🧭 **Think first.** $y=vx$.

**Step 1.** $xv'=\frac{1-v^2}{2v}$: $-\ln|1-v^2|=\ln|x|+C$.

**Step 2.** $x(1-v^2)=k$, $k=1$.

**✅ Answer.** $x^2-y^2=x$

> [!WARNING]
> **Trap.** $xv'=\frac{1+v^2}{2v}$: $v$ not taken away.

</details>

---

<a id="m5"></a>
### M5 · Logs inside

![M5 Logs inside](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $xy'=y(\ln y-\ln x+1)$, $x,y\gt0$.

> [!TIP]
> 🧭 **Think first.** $\ln y-\ln x=\ln v$.

**Step 1.** $v+xv'=v(\ln v+1)$: $\frac{dv}{v\ln v}=\frac{dx}x$.

**Step 2.** $\ln v=Cx$.

**✅ Answer.** $y=xe^{Cx}$

> [!WARNING]
> **Trap.** $\ln\ln v=\ln x+C$ and then $\ln v=x+C$.

</details>

---

<a id="m6"></a>
### M6 · Starting value and maximum

![M6 Starting value and maximum](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'+2y\tan x=\sin x$, $y\left(\frac\pi3\right)=0$. Find $y$ and its greatest value.

> [!TIP]
> 🧭 **Think first.** IF $=\sec^2x$.

**Step 1.** $y\sec^2x=\sec x+C$, $C=-2$.

**Step 2.** $y=\cos x-2\cos^2x$: top at $\cos x=\frac14$.

**✅ Answer.** $y=\cos x-2\cos^2x$; $\frac18$

> [!WARNING]
> **Trap.** IF $=2\sec x$.

</details>

---

<a id="m7"></a>
### M7 · Turn it round

![M7 Turn it round](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $(x+2y^3)\thinspace y'=y$, $y\gt0$.

> [!TIP]
> 🧭 **Think first.** $\frac{dx}{dy}$ is linear in $x$.

**Step 1.** $\frac{dx}{dy}-\frac xy=2y^2$, IF $=\frac1y$.

**Step 2.** $\frac xy=y^2+C$.

**✅ Answer.** $x=y^3+Cy$

> [!WARNING]
> **Trap.** Forcing it into the form $y'+Py=Q$.

</details>

---

<a id="m8"></a>
### M8 · Arc tangent

![M8 Arc tangent](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $(1+y^2)\thinspace dx=(\tan^{-1}y-x)\thinspace dy$.

> [!TIP]
> 🧭 **Think first.** Linear in $x$, IF $=e^{\tan^{-1}y}$.

**Step 1.** With $t=\tan^{-1}y$: $xe^t=\int te^t\thinspace dt=(t-1)e^t+C$.

**✅ Answer.** $x=\tan^{-1}y-1+Ce^{-\tan^{-1}y}$

> [!WARNING]
> **Trap.** IF $=\frac1{1+y^2}$.

</details>

---

<a id="m9"></a>
### M9 · Hot tea

![M9 Hot tea](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Tea of $100$ °C stands in a room of $20$ °C. After $10$ minutes it has $60$ °C. When has it $30$ °C?

> [!TIP]
> 🧭 **Think first.** Work with the difference to the room.

**Step 1.** $80\to40$ in $10$ min: half. $80\to10$: three halves.

**✅ Answer.** after $30$ min

> [!WARNING]
> **Trap.** $100\to60\to20$.

</details>

---

<a id="m10"></a>
### M10 · Halved tangent

![M10 Halved tangent](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The piece of each tangent between the axes is halved at the point of contact. The curve goes through $(2,3)$. Find it.

> [!TIP]
> 🧭 **Think first.** Tangent cuts the axes at $(2x,0)$ and $(0,2y)$.

**Step 1.** Slope $=-\frac yx$: $\ln|y|=-\ln|x|+C$.

**✅ Answer.** $xy=6$

> [!WARNING]
> **Trap.** Slope $\frac yx$.

</details>

---

<a id="m11"></a>
### M11 · Slope is the sum

![M11 Slope is the sum](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A curve through the origin has at each point the slope $x+y$. Find it.

> [!TIP]
> 🧭 **Think first.** $y'-y=x$.

**Step 1.** IF $=e^{-x}$: $ye^{-x}=-(x+1)e^{-x}+C$, $C=1$.

**✅ Answer.** $y=e^x-x-1$

> [!WARNING]
> **Trap.** Forgetting $C$: $y=-x-1$ does not go through the origin.

</details>

---

<a id="m12"></a>
### M12 · With a root

![M12 With a root](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x\thinspace dy-y\thinspace dx=\sqrt{x^2+y^2}\thinspace dx$, $x\gt0$, $y(1)=0$.

> [!TIP]
> 🧭 **Think first.** $y=vx$.

**Step 1.** $xv'=\sqrt{1+v^2}$: $v+\sqrt{1+v^2}=kx$, $k=1$.

**Step 2.** $y+\sqrt{x^2+y^2}=x^2$.

**✅ Answer.** $y=\frac{x^2-1}2$

> [!WARNING]
> **Trap.** Stopping at $\ln$.

</details>

---

<a id="m13"></a>
### M13 · See the piece

![M13 See the piece](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y\thinspace dx+(x-y^3)\thinspace dy=0$.

> [!TIP]
> 🧭 **Think first.** $y\thinspace dx+x\thinspace dy=d(xy)$.

**Step 1.** $d(xy)=y^3dy$.

**✅ Answer.** $xy=\frac{y^4}4+C$

> [!WARNING]
> **Trap.** Long way over $y=vx$: not homogeneous.

</details>

---

<a id="m14"></a>
### M14 · Mothball

![M14 Mothball](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A ball of camphor evaporates at a rate proportional to its surface. Its radius falls from $3$ mm to $2$ mm in $1$ month. When is it gone?

> [!TIP]
> 🧭 **Think first.** $V'=-kS$ and $V'=S\thinspace r'$.

**Step 1.** $r'=-k$: the radius falls evenly.

**✅ Answer.** after $3$ months (from the start)

> [!WARNING]
> **Trap.** An exponential law.

</details>

---

<a id="m15"></a>
### M15 · Value at 2

![M15 Value at 2](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'+\frac yx=x^2$, $y(1)=1$. Find $y(2)$.

> [!TIP]
> 🧭 **Think first.** IF $=x$.

**Step 1.** $xy=\frac{x^4}4+\frac34$.

**✅ Answer.** $\frac{19}8$

> [!WARNING]
> **Trap.** $C=1$ without calculation.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Bernoulli

![A1 Bernoulli](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'+\frac yx=xy^2$, $y(1)=1$.

> [!TIP]
> 🧭 **Think first.** $z=\frac1y$.

**Step 1.** $z'-\frac zx=-x$, IF $=\frac1x$: $\frac zx=-x+C$, $C=2$.

**✅ Answer.** $y=\frac1{2x-x^2}$

> [!WARNING]
> **Trap.** Sign: $z'=-\frac{y'}{y^2}$.

</details>

---

<a id="a2"></a>
### A2 · Angle inside

![A2 Angle inside](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x\thinspace dy-y\thinspace dx=(x^2+y^2)\thinspace dx$.

> [!TIP]
> 🧭 **Think first.** Divide by $x^2+y^2$.

**Step 1.** $d\left(\tan^{-1}\frac yx\right)=dx$.

**✅ Answer.** $y=x\tan(x+C)$

> [!WARNING]
> **Trap.** Taking it as homogeneous: the degrees are not equal.

</details>

---

<a id="a3"></a>
### A3 · At right angles

![A3 At right angles](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the curves that cut all parabolas $y^2=4ax$ at right angles.

> [!TIP]
> 🧭 **Think first.** First remove $a$: $y'=\frac y{2x}$.

**Step 1.** New: $y'=-\frac{2x}y$.

**✅ Answer.** $2x^2+y^2=c$ (ellipses)

> [!WARNING]
> **Trap.** $-\frac1{y'}$ with $a$ still inside.

</details>

---

<a id="a4"></a>
### A4 · Salt

![A4 Salt](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A tank holds $100$ L of pure water. Brine with $0.2$ kg/L flows in at $5$ L/min, the mixture flows out at $5$ L/min. When are $10$ kg of salt in the tank? ($\ln2=0.693$)

> [!TIP]
> 🧭 **Think first.** $m'=1-\frac m{20}$.

**Step 1.** $m=20(1-e^{-t/20})$: $e^{-t/20}=\frac12$.

**✅ Answer.** after $13.9$ min

> [!WARNING]
> **Trap.** $10$ min: nothing flowing out.

</details>

---

<a id="a5"></a>
### A5 · Integral inside

![A5 Integral inside](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=x+\int_0^xf(t)\thinspace dt$. Find $f(\ln3)$.

> [!TIP]
> 🧭 **Think first.** Differentiate; $f(0)=0$.

**Step 1.** $f'=1+f$: $f=e^x-1$.

**✅ Answer.** $2$

> [!WARNING]
> **Trap.** $f=Ce^x-1$ without the starting value.

</details>

---

<a id="a6"></a>
### A6 · JEE classic

![A6 JEE classic](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $6\int_1^xf(t)\thinspace dt=3xf(x)-x^3-5$ for $x\ge1$. Find $f(2)$.

> [!TIP]
> 🧭 **Think first.** Differentiate; $x=1$ gives $f(1)$.

**Step 1.** $6f=3f+3xf'-3x^2$: $xf'-f=x^2$: $f=x^2+Cx$.

**Step 2.** $0=3f(1)-6$: $f(1)=2$, $C=1$.

**✅ Answer.** $6$

> [!WARNING]
> **Trap.** $f(1)=0$.

</details>

---

<a id="a7"></a>
### A7 · Empty tank

![A7 Empty tank](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Water runs out of a hole in the bottom: $h'=-k\sqrt h$. The level falls from $100$ cm to $64$ cm in $10$ min. When is the tank empty (from the start)?

> [!TIP]
> 🧭 **Think first.** $\sqrt h$ falls evenly.

**Step 1.** $2\sqrt h=-kt+C$: $\sqrt h$: $10\to8$ in $10$ min.

**✅ Answer.** $50$ min

> [!WARNING]
> **Trap.** $27.8$ min: $h$ falling evenly.

</details>

---

<a id="a8"></a>
### A8 · Shift first

![A8 Shift first](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'=\frac{x+2y-3}{2x+y-3}$.

> [!TIP]
> 🧭 **Think first.** The lines meet at $(1,1)$: $x=X+1$, $y=Y+1$.

**Step 1.** $Y=vX$: $Xv'=\frac{1-v^2}{2+v}$.

**Step 2.** $\frac{1+v}{(1-v)^3}=CX^2$.

**✅ Answer.** $x+y-2=C(x-y)^3$

> [!WARNING]
> **Trap.** $y=vx$ at once.

</details>

---

<a id="a9"></a>
### A9 · Read the field

![A9 Read the field](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(More than one correct)* For $y'+2y=4$: (A) every solution goes to $2$ for $x\to\infty$; (B) the solution with $y(0)=5$ falls; (C) $y=2$ is a solution; (D) the solution with $y(0)=1$ crosses $y=2$.

> [!TIP]
> 🧭 **Think first.** $y'=2(2-y)$.

**Step 1.** $y=2+Ce^{-2x}$. Solutions never cross.

**✅ Answer.** (A), (B), (C)

> [!WARNING]
> **Trap.** (D).

</details>

---

<a id="a10"></a>
### A10 · Second order

![A10 Second order](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $yy''=(y')^2$, $y(0)=1$, $y(1)=2$, $y\gt0$. Find $y(3)$.

> [!TIP]
> 🧭 **Think first.** $\left(\frac{y'}y\right)'=\frac{yy''-(y')^2}{y^2}$.

**Step 1.** $\frac{y'}y=b$: $y=ae^{bx}=2^x$.

**✅ Answer.** $8$

> [!WARNING]
> **Trap.** Integrating $y$ and $y''$ one by one.

</details>

---

<a id="a11"></a>
### A11 · Limited growth

![A11 Limited growth](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $P'=kP\left(1-\frac P{1000}\right)$, $P(0)=100$, $P(1)=200$. Find $P(2)$.

> [!TIP]
> 🧭 **Think first.** $\frac P{1000-P}$ grows by equal factors.

**Step 1.** $\frac19\to\frac14$: factor $\frac94$; then $\frac9{16}$.

**✅ Answer.** $360$

> [!WARNING]
> **Trap.** $400$.

</details>

---

<a id="a12"></a>
### A12 · One third of the rectangle

![A12 One third of the rectangle](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** For each $x\gt0$ the area under a curve from $0$ to $x$ is one third of the rectangle $x\cdot y$. The curve goes through $(2,8)$. Find it.

> [!TIP]
> 🧭 **Think first.** $\int_0^xy\thinspace dt=\frac{xy}3$. Differentiate.

**Step 1.** $3y=y+xy'$: $xy'=2y$.

**✅ Answer.** $y=2x^2$

> [!WARNING]
> **Trap.** $y=\frac x3$.

</details>

---

<a id="a13"></a>
### A13 · JEE Main type

![A13 JEE Main type](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y(1+xy)\thinspace dx=x\thinspace dy$, $y(1)=-1$. Find $y\left(-\frac12\right)$ from the same formula.

> [!TIP]
> 🧭 **Think first.** $y\thinspace dx-x\thinspace dy$ over $y^2$.

**Step 1.** $d\left(\frac xy\right)+x\thinspace dx=0$: $\frac xy+\frac{x^2}2=C$, $C=-\frac12$.

**Step 2.** $\frac xy=-\frac58$.

**✅ Answer.** $\frac45$

> [!WARNING]
> **Trap.** $-\frac45$.

</details>

---

<a id="a14"></a>
### A14 · Hidden linear

![A14 Hidden linear](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y'=e^{x-y}(e^x-e^y)$.

> [!TIP]
> 🧭 **Think first.** $z=e^y$.

**Step 1.** $z'+e^xz=e^{2x}$, IF $=e^{e^x}$.

**Step 2.** $\int e^{2x}e^{e^x}dx=(e^x-1)e^{e^x}$.

**✅ Answer.** $e^y=e^x-1+Ce^{-e^x}$

> [!WARNING]
> **Trap.** Separating: not possible.

</details>

---

<a id="a15"></a>
### A15 · From a rule

![A15 From a rule](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x+y)=e^yf(x)+e^xf(y)$ for all $x,y$, $f'(0)=2$. Find $f$.

> [!TIP]
> 🧭 **Think first.** Derivative by the limit; $f(0)=0$.

**Step 1.** $f'(x)=f(x)+2e^x$: IF $=e^{-x}$.

**✅ Answer.** $f(x)=2xe^x$

> [!WARNING]
> **Trap.** $f(x)=2e^x$.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sub-topic>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
