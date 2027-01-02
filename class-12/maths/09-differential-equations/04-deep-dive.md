# Differential Equations — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $y'=\frac{dy}{dx}$. $C$: free constant. IF: integrating factor.

> 🎮 **Play the chapter:** [The river of arrows](https://namansinghpatel.github.io/JEE-Forge/play/differential-equations.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [A river of arrows](#1-which-method-ask-in-this-ord)
2. [Sort: separate the variables](#6-and-the-sign)
3. [Growing, decaying, cooling](#growth-and-cooling)
4. [A clever new letter](#3-shifted-homogeneous)
5. [The magic factor](#2-why-does-the-integrating-fac)
6. [What stays in the end](#4-the-limit-of-a-linear-equati)
7. [Equations in disguise](#disguises)
8. [From a sentence to a curve](#curves-with-a-property)
9. [Equations of the sky](#equations-of-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-which-method-ask-in-this-ord"></a>
## 🤿 1. A river of arrows

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** slope.<br>
**The next question:** an equation tells only the slope at every point. What is its solution?

🎬 Three swimmers, three starting points. Each follows the arrows, none crosses another.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Swim along the arrows">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Slope field">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Solution:** a curve that has the prescribed slope everywhere.

**Step 2.** **General:** as many free constants as the order. **Particular:** constants fixed by starting values.

**Step 3.** **Order:** highest derivative. **Degree:** its power, after clearing roots and fractions.

**Step 4.** **From a family to the equation:** $n$ constants: differentiate $n$ times, throw them out.

**Step 5.** Test a solution: put it in.

**⭐ Result.** family $y=mx\ \leftrightarrow\ xy'=y$

**📎 Also useful.**

**Which method? Ask in this order**

| Question | Method |
|---|---|
| Can I separate? | $\int\frac{dy}g=\int f\thinspace dx$ |
| Only $ax+by+c$ inside? | $u=ax+by+c$ |
| All terms of equal degree? | $y=vx$ |
| $y$ and $y'$ only to power 1? | IF |
| $x$ only to power 1? | linear in $x$ |
| $y^n$ on the right? | Bernoulli |
| $x\thinspace dy\pm y\thinspace dx$ together? | ready-made piece |
| $f'(y)y'$ in it? | $z=f(y)$ |

| Family | Equation |
|---|---|
| $y=(x+a)^2$ | $(y')^2=4y$ |
| $y=A\cos kx+B\sin kx$ | $y''+k^2y=0$ |
| $x^2+y^2=2ay$ | $(x^2-y^2)y'=2xy$ |

- $y''+\sin y'=0$: order $2$, degree **not defined**.

</details>

> 🟡 **Key idea:** The equation is the river, the starting point decides the way.

> 🟢 **Tip:** Flat arrows lie where $f(x,y)=0$: there are hills and valleys of the solutions.

> 🔴 **Careful:** Melt constants first: $ae^{x+b}$ has only **one**.



### ✋ Your turn

Order and degree of $(y'')^2+(y')^3=x$?

<details><summary>💡 Hint</summary>

Highest derivative $y''$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$ and $\mathbf2$.

</details>

### 🎓 Exam level

(a) Order and degree of $\sqrt{1+(y')^2}=y''$? (b) Equation of the family $y=ae^{x+b}$? (c) Equation of all circles that touch the $x$-axis at the origin?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Square. (b) One constant.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $1+(y')^2=(y'')^2$: $\mathbf2$ and $\mathbf2$. **(b)** $y=Ae^x$: $\mathbf{y'=y}$.

**(c)** $x^2+y^2=2ay$: $x+yy'=ay'$, put $2a=\dfrac{x^2+y^2}y$: $\mathbf{(x^2-y^2)y'=2xy}$.

**🔍 Test.** (c) At $(a,a)$ the tangent of the circle is vertical: $x^2-y^2=0$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B15](./02-solved-numericals.md#b15) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P17](./03-practice.md#p17) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [A9](./02-solved-numericals.md#a9)

⬇️ **Why go deeper?** Now solve. The simplest idea: sort.

---

<a id="6-and-the-sign"></a>
## 🤿 2. Sort: separate the variables

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $\int\frac{dy}y=\ln|y|$.<br>
**The next question:** when can you integrate both sides at once?

🎬 The orange point moves up and down the $y$-axis. Each start has its own curve, also below the axis.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: One letter, a whole family">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Family of solutions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $y'=f(x)\cdot g(y)$: all $y$ to one side, all $x$ to the other.

**Step 2.** Integrate both sides, **one** $C$.

**Step 3.** Put in the starting value at once.

**Step 4.** Solve for $y$ if it is possible.

**Step 5.** Do not lose the solutions $g(y)=0$.

**⭐ Result.** $\displaystyle\int\frac{dy}{g(y)}=\int f(x)\thinspace dx+C$

**📎 Also useful.**

**$|y|$ and the sign.** $\ln|y|=x^2+C$ gives $|y|=e^Ce^{x^2}$, so $y=Ae^{x^2}$ with $A$ positive or negative. And $y=0$, lost by dividing, is back with $A=0$.

- $e^{x+y}=e^x\cdot e^y$, $\ 1+x+y+xy=(1+x)(1+y)$: first look for factors.
- A solution cannot jump over a pole: take the branch with the starting point.
- Both sides with $\tan^{-1}$: use $\tan(A+B)$ at the end.

</details>

> 🟡 **Key idea:** Sort, integrate, start.

> 🟢 **Tip:** Write the constant as $\ln A$ if there are only logarithms.

> 🔴 **Careful:** A sum like $x+y$ cannot be separated.



### ✋ Your turn

$y'=2xy$, $y(0)=3$?

<details><summary>💡 Hint</summary>

$\ln|y|=x^2+C$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{y=3e^{x^2}}$.

</details>

### 🎓 Exam level

(a) $y'=\dfrac{1+y^2}{1+x^2}$, $y(0)=1$? (b) $y'=e^{x+y}$, $y(0)=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Arctangents. (b) Factors.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\tan^{-1}y=\tan^{-1}x+\dfrac\pi4$: $y=\mathbf{\dfrac{1+x}{1-x}}$ (for $x\lt1$).

**(b)** $-e^{-y}=e^x-2$: $y=\mathbf{-\ln(2-e^x)}$.

**🔍 Test.** (a) $y'=\dfrac2{(1-x)^2}$, at $0$: $2=\dfrac{1+1}1$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [B14](./02-solved-numericals.md#b14) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P6](./03-practice.md#p6) · [P14](./03-practice.md#p14) · [P20](./03-practice.md#p20) · [P25](./03-practice.md#p25) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [JA3](./06-iit-jee.md#ja3) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** One separable equation rules half of nature.

---

<a id="growth-and-cooling"></a>
## 🤿 3. Growing, decaying, cooling

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $y'=ky$ gives $y=Ae^{kx}$.<br>
**The next question:** what happens if something changes in proportion to itself?

🎬 The red bars are the distance to room temperature. Each is $\frac57$ of the one before.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Equal times, equal factors">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Cooling tea">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $N'=kN$: $N=N_0e^{kt}$.

**Step 2.** Equal times: equal **factors**. Often you need no $k$ at all.

**Step 3.** Half-life $T$: $N=N_0\left(\frac12\right)^{t/T}$, $k=\dfrac{\ln2}T$.

**Step 4.** **Cooling:** $T'=-k(T-T_0)$: the **difference** to the room shrinks with equal factors.

**Step 5.** Rate $\sim$ surface (mothball): the radius shrinks evenly.

**⭐ Result.** $T-T_0=(T_1-T_0)\thinspace e^{-kt}$

**📎 Also useful.**

- Write $q=$ factor for one step; after $n$ steps $q^n$.
- Bank: $r\%$ per year, always: $e^{rt/100}$.
- Something grows from $a$ to $b$ in the time $t_1$: factor $\frac ba$ for every further $t_1$.

</details>

> 🟡 **Key idea:** Look at the difference to the final value, not at the value itself.

> 🟢 **Tip:** Two readings give the factor. The third question is then one multiplication.

> 🔴 **Careful:** Tea at $90^\circ$ in a room of $20^\circ$: the factor belongs to $70$, not to $90$.



### ✋ Your turn

Bacteria double in $3$ hours. After $12$ hours?

<details><summary>💡 Hint</summary>

$4$ steps.

</details>

<details><summary>✅ Answer</summary>

$2^4=\mathbf{16}$ times.

</details>

### 🎓 Exam level

Tea cools from $90^\circ$ to $70^\circ$ in $5$ min, room $20^\circ$. (a) After $10$ min? (b) When $45^\circ$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Differences $70\to50$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $70\cdot\left(\frac57\right)^2=35.7$: $\mathbf{55.7^\circ}$.

**(b)** $70\left(\frac57\right)^{t/5}=25$: $t=5\cdot\dfrac{\ln2.8}{\ln1.4}=\mathbf{15.3}$ **min**.

**🔍 Test.** After $15$ min: $45.5^\circ$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M9](./02-solved-numericals.md#m9) · [M14](./02-solved-numericals.md#m14) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P26](./03-practice.md#p26) · [P43](./03-practice.md#p43)

⬇️ **Why go deeper?** What if the variables cannot be sorted?

---

<a id="3-shifted-homogeneous"></a>
## 🤿 4. A clever new letter

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** separate.<br>
**The next question:** $x$ and $y$ are tangled. Which new letter untangles them?

🎬 The red arrow slides along its ray without turning: the slope depends only on $\frac yx$.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: On a ray all arrows are parallel">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Homogeneous slope field">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Homogeneous:** every term has the same degree in $x$ and $y$ together.

**Step 2.** Put $y=vx$, $y'=v+xv'$.

**Step 3.** Then $\displaystyle\int\frac{dv}{F(v)-v}=\ln|x|+C$.

**Step 4.** **Sum inside:** $y'=f(ax+by+c)$: $u=ax+by+c$, $u'=a+b\thinspace f(u)$.

**Step 5.** At the end put $v=\dfrac yx$ back.

**⭐ Result.** $y=vx$: $\quad x\thinspace v'=F(v)-v$

**📎 Also useful.**

**Shifted homogeneous:** $y'=\frac{ax+by+c}{a'x+b'y+c'}$: the two lines cut at $(h,k)$. Put $x=X+h$, $y=Y+k$: the constants vanish, homogeneous in $X,Y$. Parallel lines: put $u=ax+by$.

- Roots like $\sqrt{x^2+y^2}$ have degree $1$.
- If $\dfrac xy$ appears often: $x=vy$.
- $\sin\dfrac yx$, $e^{y/x}$, $\ln\dfrac yx$: degree $0$, allowed.

</details>

> 🟡 **Key idea:** The new letter is what stands inside again and again.

> 🟢 **Tip:** Test: replace $x,y$ by $tx,ty$. Does $t$ cancel?

> 🔴 **Careful:** $y=vx$: $y'=v+xv'$, not $v'$.



### ✋ Your turn

$y'=\dfrac{x+y}x$?

<details><summary>💡 Hint</summary>

$xv'=1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{y=x\ln|x|+Cx}$.

</details>

### 🎓 Exam level

(a) $y'=\dfrac{x^2+y^2}{2xy}$, $y(1)=0$? (b) $y'=(x+y)^2$, $y(0)=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $y=vx$. (b) $u=x+y$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $xv'=\dfrac{1-v^2}{2v}$: $x(1-v^2)=C$: $x^2-y^2=Cx$, $C=1$: $\mathbf{x^2-y^2=x}$.

**(b)** $u'=1+u^2$: $u=\tan x$: $\mathbf{y=\tan x-x}$.

**🔍 Test.** (b) $y'=\sec^2x-1=\tan^2x=(x+y)^2$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [M3](./02-solved-numericals.md#m3) · [M12](./02-solved-numericals.md#m12) · [A8](./02-solved-numericals.md#a8) · [P7](./03-practice.md#p7) · [P22](./03-practice.md#p22) · [JM2](./06-iit-jee.md#jm2) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** The next trick is the most important one of the whole chapter.

---

<a id="2-why-does-the-integrating-fac"></a>
## 🤿 5. The magic factor

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** product rule.<br>
**The next question:** how do you solve $y'+P(x)\thinspace y=Q(x)$?

🎬 Step by step. In line five the whole left side is one single derivative.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Make the left side one derivative">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Integrating factor steps">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Coefficient of $y'$ must be $1$: divide.

**Step 2.** IF $=e^{\int P\thinspace dx}$.

**Step 3.** Multiply: the left side becomes $(y\cdot\text{IF})'$.

**Step 4.** $y\cdot\text{IF}=\int Q\cdot\text{IF}\thinspace dx+C$.

**Step 5.** Divide **everything**, $C$ too.

**⭐ Result.** IF $=e^{\int P\thinspace dx}$

**📎 Also useful.**

**Why does it work?** We want the left side to be one derivative. $(\mu y)'=\mu y'+\mu'y$. Compare with $\mu y'+\mu Py$: we need $\mu'=\mu P$: $\mu=e^{\int P\thinspace dx}$. That is all. A constant in $\int P\thinspace dx$ would only multiply both sides: leave it out.

| $P$ | IF |
|---|---|
| $k$ | $e^{kx}$ |
| $\frac nx$ | $x^n$ |
| $\tan x$ | $\sec x$ |
| $\cot x$ | $\sin x$ |

<a id="5-where-does-the-constant-go"></a>

**Where does the constant go?** $C$ comes **at the integration**, not at the end. From $y\cdot x^2=\frac{x^4}4+C$ follows $y=\frac{x^2}4+\frac C{x^2}$, not $\frac{x^2}4+C$.

</details>

> 🟡 **Key idea:** The product rule, read backwards.

> 🟢 **Tip:** $e^{n\ln x}=x^n$.

> 🔴 **Careful:** Mind the sign of $P$: $y'-\frac yx$ has the IF $\frac1x$.



### ✋ Your turn

$y'+\dfrac yx=x$?

<details><summary>💡 Hint</summary>

IF $=x$.

</details>

<details><summary>✅ Answer</summary>

$xy=\dfrac{x^3}3+C$: $\mathbf{y=\dfrac{x^2}3+\dfrac Cx}$.

</details>

### 🎓 Exam level

(a) $xy'+2y=x^2\ln x$? (b) $y'+y\tan x=2x+x^2\tan x$, $y(0)=1$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

IF $x^2$; IF $\sec x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $x^2y=\int x^3\ln x\thinspace dx$: $\mathbf{y=\dfrac{x^2}{16}(4\ln x-1)+\dfrac C{x^2}}$.

**(b)** $(y\sec x)'=2x\sec x+x^2\sec x\tan x=(x^2\sec x)'$: $\mathbf{y=x^2+\cos x}$.

**🔍 Test.** (b) $2x-\sin x+x^2\tan x+\sin x$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M6](./02-solved-numericals.md#m6) · [M11](./02-solved-numericals.md#m11) · [M15](./02-solved-numericals.md#m15) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P23](./03-practice.md#p23) · [JM1](./06-iit-jee.md#jm1) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM5](./06-iit-jee.md#jm5) · [JM8](./06-iit-jee.md#jm8) · [JM10](./06-iit-jee.md#jm10) · [JA2](./06-iit-jee.md#ja2) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** With constant $P$ and $Q$ you can see the future without solving.

---

<a id="4-the-limit-of-a-linear-equati"></a>
## 🤿 6. What stays in the end

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** linear equation.<br>
**The next question:** what happens after a long time?

🎬 Start empty, half full or too full: all three curves meet at $200$ g.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Everything goes to the same limit">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Tank with salt">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $y'+ky=b$ with $k\gt0$: $y=\dfrac bk+Ce^{-kx}$: goes to $\dfrac bk$.

**Step 2.** The limit without solving: put $y'=0$.

**Step 3.** **Tank:** $m'=$ in $-$ out; out $=\dfrac mV\cdot$ flow.

**Step 4.** **Limited growth:** $P'=kP\left(1-\dfrac PM\right)$: $\dfrac P{M-P}$ grows as $e^{kt}$.

**Step 5.** It grows fastest at $P=\dfrac M2$.

**⭐ Result.** limit: where the change is zero

**📎 Also useful.**

- Tea, a charged capacitor, a falling drop with air drag, a tank: one equation, many stories.
- **Draining tank:** $h'=-c\sqrt h$: $\sqrt h$ falls evenly, so the tank is empty after a finite time.
- Volume not constant (in $\ne$ out): $V=V_0+(\text{in}-\text{out})\thinspace t$ goes into the equation.

</details>

> 🟡 **Key idea:** First the limit, then the difference to the limit, which dies like $e^{-kt}$.

> 🟢 **Tip:** After the time $\frac1k$ about $63\%$ of the way is done, after $\frac3k$ about $95\%$.

> 🔴 **Careful:** Units: grams per litre times litres per minute = grams per minute.



### ✋ Your turn

$y'+2y=6$: limit for $x\to\infty$?

<details><summary>💡 Hint</summary>

$y'=0$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$.

</details>

### 🎓 Exam level

(a) Tank with $100$ L of pure water. Salt water ($2$ g/L) flows in with $5$ L/min, the mixture flows out just as fast. Salt after $20$ min? (b) $P'=0.5P\left(1-\frac P{1000}\right)$, $P(0)=100$: when is the growth fastest?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $m'=10-\frac m{20}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $m=200(1-e^{-t/20})$: $200\cdot0.632=\mathbf{126}$ **g**.

**(b)** $P=500$: $\dfrac P{M-P}$ from $\frac19$ to $1$: $e^{0.5t}=9$: $t=\mathbf{4.4}$.

**🔍 Test.** (a) Without loss $200$ g would have come in. Less is right.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4) · [A7](./02-solved-numericals.md#a7) · [A11](./02-solved-numericals.md#a11) · [P24](./03-practice.md#p24) · [P30](./03-practice.md#p30) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [JA1](./06-iit-jee.md#ja1) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** Some equations wear a disguise.

---

<a id="disguises"></a>
## 🤿 7. Equations in disguise

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** linear equations, differentials.<br>
**The next question:** how do you recognise a simple equation behind a wild one?

🎬 The orange angle grows: $\dfrac{x\thinspace dy-y\thinspace dx}{x^2+y^2}$ is exactly its change.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Ready-made pieces">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Exact pieces">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Turn round:** $y$ tangled, $x$ alone: $\dfrac{dx}{dy}+P(y)\thinspace x=Q(y)$.

**Step 2.** **Bernoulli:** $y'+Py=Qy^n$: divide by $y^n$, $z=y^{1-n}$: $z'+(1-n)Pz=(1-n)Q$.

**Step 3.** **Hidden linear:** $f'(y)\thinspace y'$ in it: $z=f(y)$.

**Step 4.** **Ready-made pieces:** see the table.

**Step 5.** **Integral inside:** differentiate; the lower limit gives the starting value.

**⭐ Result.** find the hidden derivative

**📎 Also useful.**

| You see | It is |
|---|---|
| $x\thinspace dy+y\thinspace dx$ | $d(xy)$ |
| $\frac{x\thinspace dy-y\thinspace dx}{x^2}$ | $d\left(\frac yx\right)$ |
| $\frac{y\thinspace dx-x\thinspace dy}{y^2}$ | $d\left(\frac xy\right)$ |
| $\frac{x\thinspace dy-y\thinspace dx}{x^2+y^2}$ | $d\left(\tan^{-1}\frac yx\right)$ |
| $x\thinspace dx+y\thinspace dy$ | $\frac12d(x^2+y^2)$ |

- Only $y'$ and $y''$: put $p=y'$.
- A rule for $f(x+y)$: difference quotient, then a simple equation.
- $f(x)=x+\int_0^xf(t)\thinspace dt$: $f'=1+f$, $f(0)=0$: $f=e^x-1$.

</details>

> 🟡 **Key idea:** Which function has this expression as its derivative?

> 🟢 **Tip:** $x\thinspace dy-y\thinspace dx$: divide by $x^2$, $y^2$, $xy$ or $x^2+y^2$, whatever the rest likes.

> 🔴 **Careful:** Integral equation: do not forget the starting value.



### ✋ Your turn

$y'=\dfrac1{x+y}$?

<details><summary>💡 Hint</summary>

$\dfrac{dx}{dy}=x+y$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{x+y+1=Ce^y}$.

</details>

### 🎓 Exam level

(a) $y'+y=y^2$, $y(0)=\frac12$? (b) $x\thinspace dy-y\thinspace dx=(x^2+y^2)\thinspace dx$, $y(1)=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $z=\frac1y$. (b) Angle.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $z'-z=-1$: $z=1+Ce^x$, $C=1$: $\mathbf{y=\dfrac1{1+e^x}}$.

**(b)** $\tan^{-1}\dfrac yx=x-1$: $\mathbf{y=x\tan(x-1)}$.

**🔍 Test.** (a) $y'=-\dfrac{e^x}{(1+e^x)^2}$, at $0$: $-\frac14=\frac14-\frac12$. Right.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7) · [M13](./02-solved-numericals.md#m13) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A10](./02-solved-numericals.md#a10) · [A13](./02-solved-numericals.md#a13) · [A14](./02-solved-numericals.md#a14) · [A15](./02-solved-numericals.md#a15) · [P11](./03-practice.md#p11) · [P16](./03-practice.md#p16) · [P29](./03-practice.md#p29) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7) · [JM9](./06-iit-jee.md#jm9) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Often the equation is hidden in a sentence.

---

<a id="curves-with-a-property"></a>
## 🤿 8. From a sentence to a curve

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** tangent, normal.<br>
**The next question:** how do you find all curves with a given property?

🎬 Wherever a blue parabola meets a red ellipse, the two arrows stand at a right angle.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Two families at right angles">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Orthogonal trajectories">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** At $(x,y)$ with the slope $m=y'$ write down what the sentence says.

**Step 2.** Tangent cuts the $x$-axis at $x-\dfrac ym$, the $y$-axis at $y-xm$.

**Step 3.** Normal cuts the $x$-axis at $x+ym$.

**Step 4.** Solve for $y'$, then solve the equation.

**Step 5.** **At right angles to a family:** $y'$ without the constant, then $y'\to-\dfrac1{y'}$.

**⭐ Result.** family $y=mx$: circles; $\quad y^2=4ax$: $2x^2+y^2=C$

**📎 Also useful.**

- Subtangent $\left\lvert\dfrac ym\right\rvert$, subnormal $|ym|$.
- Subtangent constant: $y=Ce^{x/k}$. Subnormal constant: $y^2=2kx+C$.
- Normal through the origin everywhere: circles. Tangent through the origin everywhere: lines.
- Area under the curve as a part of the rectangle $xy$: differentiate the sentence.
- In physics: field lines and equal-potential lines are at right angles to each other.

</details>

> 🟡 **Key idea:** Draw the point, the tangent and the axis, then write one equation.

> 🟢 **Tip:** First throw out the constant of the family, then turn the slope.

> 🔴 **Careful:** If $c$ is still in $y'$, the turned equation is wrong.



### ✋ Your turn

The normal at every point goes through the origin. Curves?

<details><summary>💡 Hint</summary>

$x+yy'=0$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{x^2+y^2=C}$.

</details>

### 🎓 Exam level

(a) Curves at right angles to all $y=cx^2$? (b) The tangent at $(x,y)$ cuts the $x$-axis at $\frac x2$; the curve passes through $(1,3)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $c=\frac y{x^2}$. (b) $x-\frac y{y'}=\frac x2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $y'=\dfrac{2y}x\to-\dfrac x{2y}$: $\mathbf{x^2+2y^2=C}$.

**(b)** $y'=\dfrac{2y}x$: $y=Cx^2$: $\mathbf{y=3x^2}$.

**🔍 Test.** (b) Tangent at $1$: $y=6x-3$: zero at $\frac12$. Right.

</details>

🎯 **More of this kind:** [M10](./02-solved-numericals.md#m10) · [A3](./02-solved-numericals.md#a3) · [A12](./02-solved-numericals.md#a12) · [P15](./03-practice.md#p15) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38)

⬇️ **Why go deeper?** And the sky? It is written in differential equations.

---

<a id="equations-of-the-sky"></a>
## 🤿 9. Equations of the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** decay, separate.<br>
**The next question:** how old is a star, and how fast flies a probe?

🎬 Green dots: uranium nuclei. After each half-life half of them have gone out.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: A clock inside the stars">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Radioactive dating of stars">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Age of a star:** $N'=-kN$. Uranium-238 has a half-life of $4.5$ billion years.

**Step 2.** Measure how much is left: $t=T\cdot\log_2\dfrac{N_0}N$.

**Step 3.** **Flying away:** acceleration $v\dfrac{dv}{dr}=-\dfrac{GM}{r^2}$: separate!

**Step 4.** $v^2=v_0^2-2GM\left(\dfrac1R-\dfrac1r\right)$.

**Step 5.** **Newton:** every orbit is a solution of one equation of order $2$: place and velocity at the start decide everything.

**⭐ Result.** $t=T\cdot\dfrac{\ln(N_0/N)}{\ln2}$

**📎 Also useful.**

- A star in our galaxy (CS 31082-001) was dated with uranium: about $13$ to $14$ billion years.
- Carbon-14: $5730$ years, good for bones and wood up to about $50\thinspace000$ years.
- With $v_0$ = escape speed: $v=v_0\sqrt{\dfrac Rr}$: it becomes slower and slower, but never stops.
- A newborn star cools and shrinks, a supernova fades: everywhere the same $e^{-kt}$.

</details>

> 🟡 **Key idea:** A law of nature tells the change. The equation tells the story.

> 🟢 **Tip:** $\dfrac{dv}{dt}=v\dfrac{dv}{dr}$: time disappears, distance stays.

> 🔴 **Careful:** Percent left, not percent gone.



### ✋ Your turn

Carbon-14 ($5730$ years): $25\%$ is left. Age?

<details><summary>💡 Hint</summary>

Two half-lives.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{11\thinspace460}$ **years**.

</details>

### 🎓 Exam level

(a) A star has $13\%$ of its uranium-238 left ($T=4.47$ billion years). Age? (b) A probe starts with the escape speed $11.2$ km/s from the Earth (radius $R$). Speed at the distance $4R$ from the centre?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formulas.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $4.47\cdot\dfrac{\ln7.69}{\ln2}=4.47\cdot2.94=\mathbf{13.2}$ **billion years**.

**(b)** $11.2\cdot\sqrt{\frac14}=\mathbf{5.6}$ **km/s**.

**🔍 Test.** (a) Three half-lives would leave $12.5\%$. Right.

</details>

🎯 **More of this kind:** [P12](./03-practice.md#p12) · [P43](./03-practice.md#p43)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The river | 1, 6 | Arrows everywhere; a start gives one curve; look where the change is zero. |
| Make it simple | 2, 4, 5, 7 | Sort, take a new letter, multiply by the magic factor, find the hidden derivative. |
| From life to equation | 3, 8, 9 | Translate the sentence into $y'$, then solve. |

### 🏁 The last dive

(a) $y'=\dfrac{2x}{y}$, $y(0)=2$. (b) $xy'=y+x$, $y(1)=1$. (c) $y'+y=e^{-x}$, $y(0)=3$: $y$, and the limit for $x\to\infty$? (d) $f(x)=2+\displaystyle\int_0^xf(t)\thinspace dt$: $f$? (e) Curves at right angles to all $xy=c$? (f) A cake comes out of the oven at $180^\circ$; after $10$ min it has $100^\circ$; room $20^\circ$. When $60^\circ$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Separate (depth 2).
2. Homogeneous or linear (depths 4, 5).
3. IF $e^x$ (depth 5).
4. Differentiate, $f(0)=2$ (depth 7).
5. Without $c$, turn (depth 8).
6. Differences $160\to80$ (depth 3).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{y^2}2=x^2+2$: $\mathbf{y=\sqrt{2x^2+4}}$.

**(b)** $xv'=1$: $\mathbf{y=x\ln x+x}$.

**(c)** $(ye^x)'=1$: $\mathbf{y=(x+3)e^{-x}}$, limit $\mathbf0$.

**(d)** $f'=f$: $\mathbf{2e^x}$.

**(e)** $y'=-\dfrac yx\to\dfrac xy$: $\mathbf{y^2-x^2=C}$.

**(f)** Differences $160\to80\to40$: $\mathbf{20}$ **min**.

**🔍 Does it make sense?** (c) $y'(0)=1-3=-2$, and from the equation $e^0-3=-2$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The river of arrows](https://namansinghpatel.github.io/JEE-Forge/play/differential-equations.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- Coefficient of $y'$ is $1$?
- $C$ **before** dividing?
- Starting value used?
- Solution put back into the equation?
- Right **branch**?

</details>

> 🟢 **Tip:** Test only at the starting point: put $x_0,y_0$ into the equation and compare with the slope of your solution.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Coefficient of $y'$ is $1$ before you read off $P$.
> - [ ] Sign of $P$ inside.
> - [ ] $e^{n\ln x}=x^n$, not $nx$.
> - [ ] $C$ at once, multiplied later.
> - [ ] Degree: roots and fractions away first.
> - [ ] Count real constants after melting.
> - [ ] $y=vx$: $y'=v+xv'$, not $v'$.
> - [ ] Integral equation: do not forget the starting value.
> - [ ] A solution of $y'=f$ cannot jump over a pole: take the branch with the starting point.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
