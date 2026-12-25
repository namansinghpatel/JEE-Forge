# Sequences & Series — Learn It Step by Step

> **Start here if the chapter is new for you.** From "add 1 to 100 in your head" to telescopes, means and greatest values.
> You need only: linear equations, powers, and $\frac{a}{b}$ rules. In the last lesson square roots.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Stairs with equal steps](#l1)
2. [Adding stairs: Gauss's trick](#l2) 🎬
3. [From the sum back to the term](#l3)
4. [Choose the unknowns cleverly](#l4)
5. [Equal factors: slow, then explosive](#l5) 🎬
6. [Infinitely many, and still finite](#l6) 🎬
7. [Three kinds of "middle"](#l7) 🎬
8. [Sums of squares and cubes](#l8) 🎬
9. [The telescope](#l9) 🎬
10. [Look at the differences](#l10)
11. [AP times GP](#l11)
12. [Greatest and least with AM and GM](#l12) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Stairs with equal steps

![1. Stairs with equal steps](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$3,7,11,15,\ldots$: each step is $4$ high. How high is the 20th stair? Do not climb. Start at $3$ and go $19$ steps. Not $20$: you already **stand** on the first.


**🤔 Think**

1. AP: each term = the one before $+d$.
2. Term $n$: start $a$ and $n-1$ steps: $a_n=a+(n-1)d$.
3. Two terms given? Their difference is so many steps: $d=\frac{a_m-a_k}{m-k}$.
4. "How many terms?" Set $a_n$ equal to the last one and solve for $n$. It must be whole.
5. Terms common to two APs: again an AP, with the LCM of the two $d$ as step.

**⭐ Result**

$$\boxed{a_n=a+(n-1)d\qquad d=\frac{a_m-a_k}{m-k}}$$

**🔍 Test it**

$n=1$: $a_1=a$. Correct.

**⚠️ A common wrong idea**

"The 20th term is $a+20d$." One step too many (the fence problem: $20$ posts, $19$ gaps).

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do you see from $a_n=5n-2$ that it is an AP?

*Answer:* Linear in $n$: each step adds $5$. The number before $n$ is $d$.

**Step 1 (easy).** Find the 20th term of $3,7,11,\ldots$ Which term is $99$?

*Answer:* $3+76=\mathbf{79}$. $4(n-1)=96$: the $\mathbf{25}$**th**.

**Step 2 (medium).** $a_4=14$, $a_{10}=38$. Find $a_{25}$.

*Answer:* $d=\frac{24}6=4$. $a_{25}=38+15\cdot4=\mathbf{98}$.

**Step 3 (hard).** How many numbers are in both $1,5,9,\ldots,401$ and $2,7,12,\ldots,402$?

*Answer:* First common one: $17$. Step $20$. $17+20(n-1)\le401$: $n\le20.2$: $\mathbf{20}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--nth-term-of-an-ap) · [B2](./02-solved-numericals.md#b2--which-term) · [P1](./03-practice.md#p1--term) · [P2](./03-practice.md#p2--falling-ap) · [P16](./03-practice.md#p16--three-digit-numbers) · [M1](./02-solved-numericals.md#m1--two-terms-given) · [M15](./02-solved-numericals.md#m15--common-terms)

---

<a id="l2"></a>
## 2. Adding stairs: Gauss's trick

![2. Adding stairs: Gauss's trick](./assets/learn/l2.webp)

🎬 **Moving picture.** The staircase and its turned copy together make a rectangle. So the sum is half of the rectangle.

![Moving picture: gauss](./assets/anim/gauss.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$1+2+\dots+100$. The boy Gauss wrote it a second time backwards below: $1+100$, $2+99$, … each pair $101$, a hundred pairs, but everything counted twice. $5050$.


**🤔 Think**

1. First + last = second + last but one = always the same.
2. So the mean of all terms is $\frac{a_1+a_n}2$. Sum = number × mean.
3. With $a_n$ put in: $S_n=\frac n2\left(2a+(n-1)d\right)$: a quadratic in $n$ without constant.
4. Falling AP: the sum is greatest where the terms stop being positive.
5. Odd number of terms: the mean is the **middle** term: $S_{2k-1}=(2k-1)a_k$. This turns a ratio of sums into a ratio of terms.

**⭐ Result**

$$\boxed{S_n=\frac n2(a_1+a_n)=\frac n2\bigl(2a+(n-1)d\bigr)}$$

**🔍 Test it**

Odd numbers: $1+3+\dots+(2n-1)=\frac n2\cdot2n=n^2$. $1+3+5=9$. Correct.

**⚠️ A common wrong idea**

Multiplying "number × last term". The mean counts, not the last.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $S_m=S_n$ for $m\ne n$. Why is $S_{m+n}=0$?

*Answer:* $S_n$ is a parabola in $n$ through $0$. Equal heights lie symmetric to the vertex. So the other zero is $m+n$.

**Step 1 (easy).** Find $5+8+11+\dots+62$.

*Answer:* $n=\frac{57}3+1=20$. $\frac{20}2\cdot67=\mathbf{670}$.

**Step 2 (medium).** $25,22,19,\ldots$ Find the greatest sum.

*Answer:* $25-3(n-1)\gt0$: $n\le9$. $a_9=1$: $\frac92\cdot26=\mathbf{117}$.

**Step 3 (hard).** Two APs have sums in the ratio $\frac{S_n}{S'_n}=\frac{3n+1}{2n+5}$. Find the ratio of their 7th terms.

*Answer:* $n=13$: the 7th is the middle: $\frac{40}{31}$: $\mathbf{40:31}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--sum-of-an-ap) · [M2](./02-solved-numericals.md#m2--largest-sum) · [M3](./02-solved-numericals.md#m3--equal-sums) · [M5](./02-solved-numericals.md#m5--ratio-of-sums) · [P3](./03-practice.md#p3--first-numbers) · [P4](./03-practice.md#p4--odd-numbers) · [P17](./03-practice.md#p17--two-sums) · [P27](./03-practice.md#p27--savings) · [P40](./03-practice.md#p40--middle-term-of-ap) · [P43](./03-practice.md#p43--integers-left-out) · [A1](./02-solved-numericals.md#a1--sum-of-the-first-terms-equal) · [A2](./02-solved-numericals.md#a2--ratio-of-sums-to-ratio-of-terms)

---

<a id="l3"></a>
## 3. From the sum back to the term

![3. From the sum back to the term](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The odometer shows $S_n$, the way so far. What did you drive on day $10$? Reading after day $10$ minus reading after day $9$. Every sum has such a way back.


**🤔 Think**

1. $a_n=S_n-S_{n-1}$ for $n\ge2$. And $a_1=S_1$.
2. $S_n=An^2+Bn$: an AP with $d=2A$. A constant at the end disturbs the first term.
3. **AP or GP?** Look at differences and at quotients of neighbours. All equal? You need it for a **general** $n$, not just three terms.
4. If $a,b,c$ are in AP, so are $a+k$, $ka$. If in GP ($\gt0$), the logarithms are in AP.

**⭐ Result**

$$\boxed{a_n=S_n-S_{n-1}\ (n\ge2)\qquad a_1=S_1}$$

**🔍 Test it**

$S_n=n^2$: $n^2-(n-1)^2=2n-1$: the odd numbers. Correct.

**⚠️ A common wrong idea**

Using the formula for $a_1$, too. $S_n=n^2+1$: $a_1=2$, but $2\cdot1-1=1$. This is no AP.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a sequence be AP and GP at the same time?

*Answer:* Only a constant one ($d=0$, $r=1$, not zero).

**Step 1 (easy).** $S_n=3n^2+2n$. Find $a_n$.

*Answer:* $3(2n-1)+2=\mathbf{6n-1}$ ($a_1=5=S_1$. Correct.)

**Step 2 (medium).** $S_n=2^{n+1}-2$. Find $a_n$ and the kind of sequence.

*Answer:* $2^{n+1}-2^n=\mathbf{2^n}$: **GP** with $r=2$ ($a_1=2=S_1$).

**Step 3 (hard).** $a_1+2a_2+3a_3+\dots+na_n=n(n+1)(n+2)$. Find $a_n$.

*Answer:* Right side $R_n$. $na_n=R_n-R_{n-1}=n(n+1)(n+2-n+1)=3n(n+1)$: $a_n=\mathbf{3(n+1)}$ ($n=1$: $6$. Correct.)

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--from-sum-to-term) · [B10](./02-solved-numericals.md#b10--ap-gp-or-neither) · [P12](./03-practice.md#p12--sum-to-term) · [P35](./03-practice.md#p35--which-are-true)

---

<a id="l4"></a>
## 4. Choose the unknowns cleverly

![4. Choose the unknowns cleverly](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Three numbers in AP with sum $15$. Call them $a$, $a+d$, $a+2d$? Better: $a-d$, $a$, $a+d$. Now $d$ vanishes from the sum at once: $3a=15$. The symmetry works for you.


**🤔 Think**

1. AP, three: $a-d,a,a+d$. Four: $a-3d,a-d,a+d,a+3d$ (step $2d$). Five: $a-2d,\ldots,a+2d$.
2. GP, three: $\frac ar,a,ar$: the product is $a^3$.
3. Three in AP: $2b=a+c$. In GP: $b^2=ac$.
4. Product of a GP: pairs around the middle: $(\text{middle})^n$.

**⭐ Result**

$$\boxed{\text{AP: }a-d,\ a,\ a+d\qquad\text{GP: }\frac ar,\ a,\ ar\qquad2b=a+c\qquad b^2=ac}$$

**🔍 Test it**

$2,6,18$: $6^2=36=2\cdot18$. Correct.

**⚠️ A common wrong idea**

Four numbers as $a-2d,a-d,a+d,a+2d$. In the middle the gap is $2d$: no AP.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which terms must be in GP so that $x$, $x+4$, $x+12$ works, and how do you test the answer?

*Answer:* $(x+4)^2=x(x+12)$: $x=4$: $4,8,16$. Test: factor $2$ twice.

**Step 1 (easy).** Three numbers in AP: sum $15$, product $80$. Find them.

*Answer:* $a=5$. $5(25-d^2)=80$: $d=\pm3$: $\mathbf{2,5,8}$.

**Step 2 (medium).** Three numbers in GP: product $216$, sum $26$. Find them.

*Answer:* $a=6$. $\frac6r+6r=20$: $3r^2-10r+3=0$: $r=3$ or $\frac13$: $\mathbf{2,6,18}$.

**Step 3 (hard).** Three numbers in AP have the sum $21$. Subtract $1$ from the second and add $1$ to the third: now they are in GP. Find them.

*Answer:* $7-d$, $6$, $8+d$: $36=(7-d)(8+d)=56-d-d^2$: $d^2+d-20=0$: $d=4$ or $-5$.

$\mathbf{3,7,11}$ (GP $3,6,12$) or $\mathbf{12,7,2}$ (GP $12,6,3$).

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--three-terms) · [M4](./02-solved-numericals.md#m4--three-numbers-in-gp) · [M12](./02-solved-numericals.md#m12--ap-between-three-terms) · [P10](./03-practice.md#p10--middle-term) · [P11](./03-practice.md#p11--gp-middle) · [P25](./03-practice.md#p25--product-of-terms) · [P41](./03-practice.md#p41--ap-and-gp-together) · [A5](./02-solved-numericals.md#a5--four-numbers)

---

<a id="l5"></a>
## 5. Equal factors: slow, then explosive

![5. Equal factors: slow, then explosive](./assets/learn/l5.webp)

🎬 **Moving picture.** The AP adds 10 each time. The GP doubles. First the AP is ahead, then nothing can stop the GP.

![Moving picture: double](./assets/anim/double.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Fold a paper: $2$, $4$, $8$, $16$ layers. After $42$ folds it would reach the Moon. Multiplying always the same factor: this is a **geometric** sequence.


**🤔 Think**

1. $a_n=ar^{n-1}$: again $n-1$ steps.
2. Sum: write $S=a+ar+\dots+ar^{n-1}$ and below it $rS$, shifted by one. Subtract: all in the middle falls out: $rS-S=ar^n-a$.
3. $r=1$: simply $na$.
4. $7+77+777+\ldots$: $\frac79(9+99+\ldots)$, and $9=10-1$, $99=100-1$.
5. Unknown $n$ in the exponent: compare powers, or take logarithms.

**⭐ Result**

$$\boxed{a_n=ar^{n-1}\qquad S_n=\frac{a(r^n-1)}{r-1}\ (r\ne1)}$$

**🔍 Test it**

$1+2+4+8=15=\frac{2^4-1}1$. Correct.

**⚠️ A common wrong idea**

$2\cdot3^4$ is not $6^4$. First the power, then times $2$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $r$ is negative. What does the sequence look like?

*Answer:* The signs swing: $2,-6,18,-54$.

**Step 1 (easy).** Find the 8th term and the sum of $8$ terms of $3,6,12,\ldots$

*Answer:* $3\cdot2^7=\mathbf{384}$. $3(2^8-1)=\mathbf{765}$.

**Step 2 (medium).** $a_3=12$, $a_6=96$. Find $a$ and $r$.

*Answer:* $r^3=8$: $r=\mathbf2$, $a=\mathbf3$.

**Step 3 (hard).** Find $7+77+777+\ldots$ ($n$ terms).

*Answer:* $\frac79\left[(10+10^2+\dots+10^n)-n\right]=\mathbf{\frac79\left[\frac{10(10^n-1)}9-n\right]}$. Test $n=2$: $\frac79(110-2)=84$. Correct.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--nth-term-of-a-gp) · [B5](./02-solved-numericals.md#b5--sum-of-a-gp) · [M7](./02-solved-numericals.md#m7--sum-of-nines) · [P5](./03-practice.md#p5--ratio) · [P6](./03-practice.md#p6--small-sum) · [P18](./03-practice.md#p18--sevens) · [P19](./03-practice.md#p19--how-many-terms) · [P28](./03-practice.md#p28--bacteria) · [P45](./03-practice.md#p45--brightness-of-stars) · [A12](./02-solved-numericals.md#a12--sum-of-odd-places)

---

<a id="l6"></a>
## 6. Infinitely many, and still finite

![6. Infinitely many, and still finite](./assets/learn/l6.webp)

🎬 **Moving picture.** Each bounce reaches half of the height before. Infinitely many bounces, but the whole way has a finite length.

![Moving picture: bounce](./assets/anim/bounce.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Walk half of the way to the door, then half of the rest, again and again. Infinitely many steps, and yet never more than the way to the door. An infinite sum can be a quite ordinary number.


**🤔 Think**

1. $S_n=\frac{a(1-r^n)}{1-r}$. If $|r|\lt1$, $r^n$ dies away to $0$.
2. What remains: $\frac a{1-r}$.
3. If $|r|\ge1$: no sum.
4. Decimals: $0.454545\ldots=0.45+0.0045+\ldots$: $a=0.45$, $r=0.01$.
5. A ball: the first fall once, all other heights **twice** (up and down).

**⭐ Result**

$$\boxed{S_\infty=\frac a{1-r}\qquad\text{only for }|r|\lt1}$$

**🔍 Test it**

$\frac12+\frac14+\frac18+\ldots=\frac{1/2}{1/2}=1$. Correct.

**⚠️ A common wrong idea**

"$1+2+4+\ldots=\frac1{1-2}=-1$." The formula was not allowed: $r=2$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $0.999\ldots$ a little less than $1$?

*Answer:* No. $\frac{0.9}{1-0.1}=1$. Exactly.

**Step 1 (easy).** Find $8+4+2+\ldots$ and $1-\frac13+\frac19-\ldots$

*Answer:* $\mathbf{16}$. $\frac1{1+\frac13}=\mathbf{\frac34}$.

**Step 2 (medium).** A ball falls from $10$ m and always rises to $\frac35$ of the height. Find the whole way.

*Answer:* $10+2\cdot\frac6{1-0.6}=10+30=\mathbf{40}$ **m**.

**Step 3 (hard).** An infinite GP has the sum $6$, the sum of its squares is $18$. Find $a$ and $r$.

*Answer:* $\frac{a}{1-r}=6$, $\frac{a^2}{1-r^2}=18$. Divide: $\frac a{1+r}=3$. $6(1-r)=3(1+r)$: $r=\mathbf{\frac13}$, $a=\mathbf4$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--infinite-gp) · [M6](./02-solved-numericals.md#m6--repeating-decimal) · [M14](./02-solved-numericals.md#m14--bouncing-ball) · [P7](./03-practice.md#p7--infinite) · [P8](./03-practice.md#p8--does-it-have-a-sum) · [P20](./03-practice.md#p20--decimal) · [A14](./02-solved-numericals.md#a14--triangles-in-triangles)

---

<a id="l7"></a>
## 7. Three kinds of "middle"

![7. Three kinds of "middle"](./assets/learn/l7.webp)

🎬 **Moving picture.** Two pieces a and b form the diameter. The radius is the AM, the height is the GM, and the piece cut off on the radius is the HM.

![Moving picture: means](./assets/anim/means.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$2$ and $8$. The middle by adding is $5$. The middle by multiplying is $4$: $2\cdot2=4$, $4\cdot2=8$. For speeds you need a third one: there and back.


**🤔 Think**

1. **AM** $\frac{a+b}2$, **GM** $\sqrt{ab}$, **HM** $\frac{2ab}{a+b}$ (AM of the reciprocals, turned over).
2. HP: the reciprocals are in AP. For every HP question: turn over, solve as AP, turn back.
3. $\frac{a+b}2-\sqrt{ab}=\frac{(\sqrt a-\sqrt b)^2}2\ge0$: so AM $\ge$ GM, equal only for $a=b$.
4. $A\cdot H=ab=G^2$: so H is below G.
5. $n$ means between $a$ and $b$: $n+1$ steps. AP: $d=\frac{b-a}{n+1}$. GP: $r^{n+1}=\frac ba$.

**⭐ Result**

$$\boxed{A\ge G\ge H\qquad G^2=AH}$$

For positive numbers.

**🔍 Test it**

$2$, $8$: $5\ge4\ge3.2$. $5\cdot3.2=16=4^2$. Correct.

**⚠️ A common wrong idea**

There with $30$, back with $60$ km/h: mean speed $45$? No: HM: $\frac{2\cdot1800}{90}=40$. You spend more **time** at the slow speed.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The sum of $n$ arithmetic means between $a$ and $b$ is so simple. Why?

*Answer:* Their mean is $\frac{a+b}2$: sum $n\cdot\frac{a+b}2$.

**Step 1 (easy).** Find AM, GM and HM of $4$ and $16$.

*Answer:* $\mathbf{10}$, $\mathbf8$, $\mathbf{6.4}$.

**Step 2 (medium).** In an HP the 3rd term is $\frac17$, the 7th $\frac1{15}$. Find the 10th.

*Answer:* Reciprocals: $a+2d=7$, $a+6d=15$: $d=2$, $a=3$. $a+9d=21$: $\mathbf{\frac1{21}}$.

**Step 3 (hard).** AM of two positive numbers is $2$ greater than the GM, and the larger is $4$ times the smaller. Find them.

*Answer:* $a$, $4a$: $\frac{5a}2-2a=\frac a2=2$: $\mathbf4$ and $\mathbf{16}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--arithmetic-mean) · [B8](./02-solved-numericals.md#b8--geometric-mean) · [B12](./02-solved-numericals.md#b12--harmonic-progression) · [B15](./02-solved-numericals.md#b15--means-between-two-numbers) · [P9](./03-practice.md#p9--means) · [P14](./03-practice.md#p14--harmonic) · [P15](./03-practice.md#p15--geometric-means) · [P21](./03-practice.md#p21--sum-of-the-means) · [P31](./03-practice.md#p31--ap-from-hp) · [A4](./02-solved-numericals.md#a4--statements-about-means) · [A10](./02-solved-numericals.md#a10--logarithms-in-ap) · [A15](./02-solved-numericals.md#a15--ap-inside-a-condition)

---

<a id="l8"></a>
## 8. Sums of squares and cubes

![8. Sums of squares and cubes](./assets/learn/l8.webp)

🎬 **Moving picture.** Angles of 1, 3, 6, 10 … squares: the ring number k holds k³ little squares. Together they fill a big square.

![Moving picture: cubes](./assets/anim/cubes.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$1^3+2^3+3^3=36=6^2$. And $1+2+3=6$. Chance? No: the cubes always fill a square exactly, whose side is $1+2+\dots+n$.


**🤔 Think**

1. Where from? $(k+1)^3-k^3=3k^2+3k+1$. Add for $k=1$ to $n$: left almost all cancels. Solve for $\sum k^2$.
2. General plan: multiply the k-th term **out** and add piece by piece: $\sum(k^2+2k)=\sum k^2+2\sum k$.
3. A constant: $\sum c=cn$.
4. From $11$ to $20$: $\sum_1^{20}-\sum_1^{10}$.
5. $\sum_{i\lt j}a_ia_j=\frac12\left[(\sum a)^2-\sum a^2\right]$.

**⭐ Result**

$$\boxed{\sum k=\frac{n(n+1)}2\quad\sum k^2=\frac{n(n+1)(2n+1)}6\quad\sum k^3=\left[\frac{n(n+1)}2\right]^2}$$

**🔍 Test it**

$1+4+9=14=\frac{3\cdot4\cdot7}6$. Correct.

**⚠️ A common wrong idea**

"$\sum k^2=\left(\sum k\right)^2$." That is the sum of the **cubes**.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why can you always test a sum formula with $n=1$ and $n=2$, and what does it prove?

*Answer:* It finds nearly every slip. It is no proof, but a formula that fails there is certainly wrong.

**Step 1 (easy).** Find $1^2+2^2+\dots+20^2$ and $1^3+\dots+10^3$.

*Answer:* $\frac{20\cdot21\cdot41}6=\mathbf{2870}$. $55^2=\mathbf{3025}$.

**Step 2 (medium).** Find $1\cdot3+2\cdot4+3\cdot5+\dots+10\cdot12$.

*Answer:* $\sum(k^2+2k)=385+110=\mathbf{495}$.

**Step 3 (hard).** Find $1^2-2^2+3^2-4^2+\dots+99^2$.

*Answer:* $1+(3^2-2^2)+(5^2-4^2)+\ldots=1+5+9+\dots+197$: all numbers $1+2+3+\dots+99=\mathbf{4950}$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--sum-of-squares) · [B14](./02-solved-numericals.md#b14--sum-of-cubes) · [M10](./02-solved-numericals.md#m10--sum-of-products) · [P13](./03-practice.md#p13--squares) · [P22](./03-practice.md#p22--odd-squares) · [P29](./03-practice.md#p29--products-in-pairs) · [P30](./03-practice.md#p30--alternating-squares) · [P36](./03-practice.md#p36--matching-sums) · [A8](./02-solved-numericals.md#a8--matching-sums) · [A11](./02-solved-numericals.md#a11--rows-of-odd-numbers) · [A13](./02-solved-numericals.md#a13--square-of-the-sum)

---

<a id="l9"></a>
## 9. The telescope

![9. The telescope](./assets/learn/l9.webp)

🎬 **Moving picture.** Each fraction is split into two. Neighbours cancel. Only the very first and the very last piece remain.

![Moving picture: tele](./assets/anim/tele.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A long telescope is pushed together: only the two ends remain. If every term can be written as "this one minus the next one", a sum of a thousand terms falls together in one moment.


**🤔 Think**

1. $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$. Write out three terms, and you see what cancels.
2. Gap $g$: $\frac1{k(k+g)}=\frac1g\left(\frac1k-\frac1{k+g}\right)$. Then $g$ pieces remain on each side.
3. Roots: $\frac1{\sqrt k+\sqrt{k+1}}=\sqrt{k+1}-\sqrt k$.
4. Factorials: $k\cdot k!=(k+1)!-k!$
5. Three factors: $\frac1{k(k+1)(k+2)}=\frac12\left(\frac1{k(k+1)}-\frac1{(k+1)(k+2)}\right)$.

**⭐ Result**

$$\boxed{\sum_{k=1}^n\bigl(f(k)-f(k+1)\bigr)=f(1)-f(n+1)\qquad\sum\frac1{k(k+1)}=\frac n{n+1}}$$

**🔍 Test it**

$\frac12+\frac16+\frac1{12}=\frac34$. Correct.

**⚠️ A common wrong idea**

Forgetting the $\frac1g$. $\frac13-\frac15=\frac2{15}$, not $\frac1{15}$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is $\sum\frac1{k(k+1)}$ up to infinity?

*Answer:* $1$: the last piece $\frac1{n+1}$ vanishes.

**Step 1 (easy).** Find $\frac1{1\cdot2}+\dots+\frac1{49\cdot50}$.

*Answer:* $1-\frac1{50}=\mathbf{\frac{49}{50}}$.

**Step 2 (medium).** Find $\frac1{1\cdot3}+\frac1{3\cdot5}+\dots+\frac1{(2n-1)(2n+1)}$.

*Answer:* $\frac12\left(1-\frac1{2n+1}\right)=\mathbf{\frac n{2n+1}}$.

**Step 3 (hard).** Find $\sum_{k=1}^n\frac{k}{k^4+k^2+1}$.

*Answer:* $k^4+k^2+1=(k^2-k+1)(k^2+k+1)$, difference $2k$: term $=\frac12\left(\frac1{k^2-k+1}-\frac1{k^2+k+1}\right)$.

The second is the next first one: $\frac12\left(1-\frac1{n^2+n+1}\right)=\mathbf{\frac{n^2+n}{2(n^2+n+1)}}$.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9--telescoping) · [P23](./03-practice.md#p23--telescope-with-gap-three) · [P24](./03-practice.md#p24--roots-telescope) · [P33](./03-practice.md#p33--product-of-three) · [P42](./03-practice.md#p42--factorials) · [P44](./03-practice.md#p44--long-telescope) · [A7](./02-solved-numericals.md#a7--three-in-the-denominator)

---

<a id="l10"></a>
## 10. Look at the differences

![10. Look at the differences](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$3,7,13,21,31$: no AP, no GP. But the differences $4,6,8,10$ are an AP! The secret sits one floor lower. Go down, and build up again.


**🤔 Think**

1. $a_n=a_1+$ (sum of the first $n-1$ differences).
2. Differences in AP: $a_n$ is quadratic: $An^2+Bn+C$: put in three terms.
3. Differences in GP: $a_n=Ar^{n-1}+B$.
4. Then sum $a_n$ with the special sums.

**⭐ Result**

$$\boxed{a_n=a_1+\sum_{k=1}^{n-1}(a_{k+1}-a_k)}$$

**🔍 Test it**

$3,7,13,21$: $a_n=n^2+n+1$: $3$, $7$, $13$, $21$. Correct.

**⚠️ A common wrong idea**

Adding $n$ differences instead of $n-1$. Between $n$ posts are $n-1$ gaps.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The second differences are constant $=6$. What is the number before $n^2$?

*Answer:* $3$: half of it.

**Step 1 (easy).** Find $a_n$ for $2,5,10,17,26,\ldots$

*Answer:* Differences $3,5,7$: $a_n=\mathbf{n^2+1}$.

**Step 2 (medium).** Find $a_n$ for $3,5,9,17,33,\ldots$

*Answer:* Differences $2,4,8$: $3+(2^n-2)=\mathbf{2^n+1}$.

**Step 3 (hard).** Find the sum of $n$ terms of $3+7+13+21+\ldots$

*Answer:* $\sum(k^2+k+1)=\frac{n(n+1)(2n+1)}6+\frac{n(n+1)}2+n=\mathbf{\frac{n(n^2+3n+5)}3}$. Test $n=2$: $\frac{2\cdot15}3=10$. Correct.

</details>

🎯 **More of this kind:** [P37](./03-practice.md#p37--differences-again) · [P38](./03-practice.md#p38--differences-in-gp) · [A6](./02-solved-numericals.md#a6--method-of-differences)

---

<a id="l11"></a>
## 11. AP times GP

![11. AP times GP](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$1+2x+3x^2+4x^3+\ldots$: in front an AP, behind a GP. The old GP trick helps again: multiply by $x$, shift, subtract. What remains is an ordinary GP.


**🤔 Think**

1. $S=1+2x+3x^2+\ldots$, $xS=x+2x^2+\ldots$
2. $S-xS=1+x+x^2+\ldots=\frac1{1-x}$. So $S=\frac1{(1-x)^2}$ for $|x|\lt1$.
3. Finite: do the same, but do not forget the **last** term that sticks out.
4. In front squares ($1,4,9$)? Shift and subtract **twice**.

**⭐ Result**

$$\boxed{a+(a+d)r+(a+2d)r^2+\ldots=\frac a{1-r}+\frac{dr}{(1-r)^2}\qquad|r|\lt1}$$

**🔍 Test it**

$a=1,d=1,r=x$: $\frac1{1-x}+\frac x{(1-x)^2}=\frac1{(1-x)^2}$. Correct.

**⚠️ A common wrong idea**

Multiplying the two sums (that of the AP and that of the GP). A sum of products is not the product of the sums.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does $nx^n$ go to $0$ for $|x|\lt1$, although $n$ grows?

*Answer:* The shrinking by a factor beats every growth by equal steps.

**Step 1 (easy).** Find $1+\frac22+\frac34+\frac48+\ldots$

*Answer:* $\frac1{(1-\frac12)^2}=\mathbf4$.

**Step 2 (medium).** Find $1+\frac45+\frac7{25}+\frac{10}{125}+\ldots$

*Answer:* $a=1$, $d=3$, $r=\frac15$: $\frac54+\frac{3/5}{16/25}=\frac54+\frac{15}{16}=\mathbf{\frac{35}{16}}$.

**Step 3 (hard).** Find $1\cdot2+2\cdot2^2+3\cdot2^3+\dots+n\cdot2^n$.

*Answer:* $2S-S=n2^{n+1}-(2+2^2+\dots+2^n)=n2^{n+1}-2^{n+1}+2$.

$S=\mathbf{(n-1)2^{n+1}+2}$. Test $n=2$: $8+2=10=2+8$. Correct.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11--agp) · [P32](./03-practice.md#p32--agp-without-end) · [A3](./02-solved-numericals.md#a3--infinite-agp)

---

<a id="l12"></a>
## 12. Greatest and least with AM and GM

![12. Greatest and least with AM and GM](./assets/learn/l12.webp)

🎬 **Moving picture.** The sum of two sides stays 10. The product is greatest when both are equal. A square wins.

![Moving picture: amgm](./assets/anim/amgm.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Sum fixed: the product is greatest when all parts are **equal**. Product fixed: the sum is least when all are equal. One line, AM $\ge$ GM, solves tasks that otherwise need calculus.


**🤔 Think**

1. For positive numbers: $\frac{x_1+\dots+x_n}n\ge\sqrt[n]{x_1\cdots x_n}$. Equal only if all are equal.
2. Least of $x+\frac9x$: product fixed $9$: at least $2\cdot3$.
3. **Weights:** greatest $x^2y$ for $x+y=6$: split $x$ into $\frac x2+\frac x2$: three parts.
4. Two brackets: $(x+y)\left(\frac1x+\frac4y\right)$: multiply out, then AM–GM on the rest.
5. At the end check: can equality really happen?

**⭐ Result**

$$\boxed{\frac{x_1+\dots+x_n}n\ge\sqrt[n]{x_1x_2\cdots x_n}\quad(x_i\gt0),\quad=\text{ only if all equal}}$$

**🔍 Test it**

$1$, $4$: $2.5\ge2$. $3$, $3$: $3=3$. Correct.

**⚠️ A common wrong idea**

Using it twice with different conditions for equality: $\left(x+\frac1x\right)\left(x+\frac4x\right)\ge2\cdot4$. The first needs $x=1$, the second $x=2$: $8$ is never reached (least: $9$).

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $x+\frac1x\ge2$ also true for negative $x$?

*Answer:* No: there it is $\le-2$.

**Step 1 (easy).** Find the least value of $x+\frac{25}x$ for $x\gt0$.

*Answer:* $2\sqrt{25}=\mathbf{10}$, at $x=5$.

**Step 2 (medium).** $x+y=6$, positive. Find the greatest $x^2y$.

*Answer:* $\frac x2+\frac x2+y=6$: $\frac{x^2y}4\le2^3$: $\mathbf{32}$ ($x=4$, $y=2$).

**Step 3 (hard).** $x+y=1$, positive. Find the least value of $\frac1x+\frac4y$.

*Answer:* Times $x+y$: $1+4+\frac yx+\frac{4x}y\ge5+4=\mathbf9$. Equality: $y=2x$: $x=\frac13$, $y=\frac23$: $3+6=9$. Correct.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8--am-and-gm) · [M13](./02-solved-numericals.md#m13--least-value) · [P26](./03-practice.md#p26--least-sum) · [P34](./03-practice.md#p34--three-variables) · [P39](./03-practice.md#p39--constrained-minimum) · [A9](./02-solved-numericals.md#a9--greatest-product)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
