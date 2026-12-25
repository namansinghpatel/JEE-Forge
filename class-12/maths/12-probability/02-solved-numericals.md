# Probability — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $P(A\mid B)$: probability of $A$ if $B$ has happened. $A'$: not $A$. $AB$: both. $E(X)=\mu$ mean, $\mathrm{Var}(X)=\sigma^2$. $q=1-p$. $\binom nr$ = number of choices.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Both ways · [B2](#b2) Two children · [B3](#b3) Red and black die · [B4](#b4) Cards · [B5](#b5) One die · [B6](#b6) Find p · [B7](#b7) Two try · [B8](#b8) Two bags · [B9](#b9) Three machines · [B10](#b10) Find k · [B11](#b11) Three coins · [B12](#b12) One die again · [B13](#b13) Six throws · [B14](#b14) Back to n and p · [B15](#b15) At least one six

**🟡 Medium** — [M1](#m1) Rare disease · [M2](#m2) The truth · [M3](#m3) Lost card · [M4](#m4) How often? · [M5](#m5) In turn · [M6](#m6) Hits · [M7](#m7) The larger one · [M8](#m8) Two unknowns · [M9](#m9) Two more · [M10](#m10) Most likely · [M11](#m11) Bulbs · [M12](#m12) Squares · [M13](#m13) Three independent · [M14](#m14) Pairs only · [M15](#m15) Given one head

**🔴 Advanced** — [A1](#a1) Four solvers · [A2](#a2) Two urns · [A3](#a3) Three friends · [A4](#a4) No two heads · [A5](#a5) Meeting · [A6](#a6) Broken stick · [A7](#a7) Wrong envelopes · [A8](#a8) Which bag? · [A9](#a9) Two matches · [A10](#a10) Different faces · [A11](#a11) Waiting for a pattern · [A12](#a12) Six before seven · [A13](#a13) True? · [A14](#a14) Three numbers · [A15](#a15) Which coin?

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Both ways

![B1 Both ways](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $P(A)=0.6$, $P(B)=0.3$, $P(A\cap B)=0.2$. $P(A\mid B)$ and $P(B\mid A)$?

**Step 1.** Divide by the given one.

**✅ Answer.** $\frac23$; $\frac13$

</details>

---

<a id="b2"></a>
### B2 · Two children

![B2 Two children](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A family has two children. Probability of two girls, if (a) at least one is a girl, (b) the elder is a girl?

**Step 1.** GG, GB, BG; GG, GB.

**✅ Answer.** (a) $\frac13$; (b) $\frac12$

</details>

---

<a id="b3"></a>
### B3 · Red and black die

![B3 Red and black die](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A red and a black die are thrown. Probability of the sum $8$, if the red one shows less than $4$?

**Step 1.** $18$ cases; $(2,6)$, $(3,5)$.

**✅ Answer.** $\frac19$

</details>

---

<a id="b4"></a>
### B4 · Cards

![B4 Cards](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Three cards without putting back. Probability of king, king, ace in this order?

**Step 1.** $\frac4{52}\cdot\frac3{51}\cdot\frac4{50}$.

**✅ Answer.** $\frac2{5525}$

</details>

---

<a id="b5"></a>
### B5 · One die

![B5 One die](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** One die: $E$ a multiple of $3$, $F$ even. Independent?

**Step 1.** $\frac13\cdot\frac12$; both: only $6$.

**✅ Answer.** yes: $\frac16=\frac16$

</details>

---

<a id="b6"></a>
### B6 · Find p

![B6 Find p](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $P(A)=\frac12$, $P(A\cup B)=\frac35$, $P(B)=p$. $p$, if $A,B$ are (a) exclusive, (b) independent?

**Step 1.** $\frac35=\frac12+p$; $\frac35=\frac12+p-\frac p2$.

**✅ Answer.** (a) $\frac1{10}$; (b) $\frac15$

</details>

---

<a id="b7"></a>
### B7 · Two try

![B7 Two try](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A$ solves a problem with $\frac12$, $B$ with $\frac13$, independently. (a) The problem is solved, (b) exactly one solves it.

**Step 1.** $1-\frac12\cdot\frac23$; $\frac12\cdot\frac23+\frac12\cdot\frac13$.

**✅ Answer.** (a) $\frac23$; (b) $\frac12$

</details>

---

<a id="b8"></a>
### B8 · Two bags

![B8 Two bags](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Bag I: $3$ red, $4$ black. Bag II: $5$ red, $6$ black. A bag is chosen at random, one ball drawn. (a) It is red. (b) It is red: from bag II?

**Step 1.** $\frac12\left(\frac37+\frac5{11}\right)$.

**✅ Answer.** (a) $\frac{34}{77}$; (b) $\frac{35}{68}$

</details>

---

<a id="b9"></a>
### B9 · Three machines

![B9 Three machines](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Machines $A,B,C$ make $25\%,35\%,40\%$ of the bolts; $5\%,4\%,2\%$ of them are bad. A bolt is bad. From $B$?

**Step 1.** $125+140+80=345$ of $10\thinspace 000$.

**✅ Answer.** $\frac{28}{69}$

</details>

---

<a id="b10"></a>
### B10 · Find k

![B10 Find k](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $X=0,1,2,\ldots,7$ with $P=0,k,2k,2k,3k,k^2,2k^2,7k^2+k$. Find $k$ and $P(X\lt3)$.

**Step 1.** $10k^2+9k-1=0$.

**✅ Answer.** $k=\frac1{10}$; $\frac3{10}$

</details>

---

<a id="b11"></a>
### B11 · Three coins

![B11 Three coins](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Distribution and mean of the number of heads with three coins?

**Step 1.** $1,3,3,1$ of $8$.

**✅ Answer.** $\frac18,\frac38,\frac38,\frac18$; $1.5$

</details>

---

<a id="b12"></a>
### B12 · One die again

![B12 One die again](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Mean and variance of one die? $\sigma$?

**Step 1.** $\frac{91}6-\frac{49}4$.

**✅ Answer.** $3.5$; $\frac{35}{12}$; $1.71$

</details>

---

<a id="b13"></a>
### B13 · Six throws

![B13 Six throws](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A die is thrown $6$ times, odd = success. Probability of (a) $5$ successes, (b) at least $5$, (c) at most $5$?

**Step 1.** $\frac6{64}$; $\frac{6+1}{64}$; $1-\frac1{64}$.

**✅ Answer.** (a) $\frac3{32}$; (b) $\frac7{64}$; (c) $\frac{63}{64}$

</details>

---

<a id="b14"></a>
### B14 · Back to n and p

![B14 Back to n and p](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A binomial distribution has mean $6$ and variance $4$. $n$, $p$?

**Step 1.** $q=\frac46$.

**✅ Answer.** $18$; $\frac13$

</details>

---

<a id="b15"></a>
### B15 · At least one six

![B15 At least one six](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Four throws of a die. At least one six?

**Step 1.** $1-\left(\frac56\right)^4$.

**✅ Answer.** $\frac{671}{1296}$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Rare disease

![M1 Rare disease](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $0.1\%$ of the people have a disease. A test finds $90\%$ of the sick and calls $1\%$ of the healthy sick. A person is tested positive. Sick?

> [!TIP]
> 🧭 **Think first.** Count $100\thinspace 000$ people.

**Step 1.** $90$ sick, $999$ healthy are positive.

**✅ Answer.** $\frac{90}{1089}\approx8.3\%$

> [!WARNING]
> **Trap.** $90\%$.

</details>

---

<a id="m2"></a>
### M2 · The truth

![M2 The truth](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A man speaks the truth in $3$ of $4$ cases. He throws a die and says: six. Was it a six?

> [!TIP]
> 🧭 **Think first.** He lies by saying six when it is none.

**Step 1.** $\frac16\cdot\frac34$, $\frac56\cdot\frac14$.

**✅ Answer.** $\frac38$

> [!WARNING]
> **Trap.** $\frac34$.

</details>

---

<a id="m3"></a>
### M3 · Lost card

![M3 Lost card](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** One card is lost from a pack of $52$. Two cards are drawn: both diamonds. Was the lost one a diamond?

> [!TIP]
> 🧭 **Think first.** Four cases or two.

**Step 1.** $\frac14\binom{12}2:\frac34\binom{13}2=66:234$.

**✅ Answer.** $\frac{11}{50}$

> [!WARNING]
> **Trap.** $\frac14$.

</details>

---

<a id="m4"></a>
### M4 · How often?

![M4 How often?](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many tosses of a coin are needed so that at least one head comes with more than $90\%$?

> [!TIP]
> 🧭 **Think first.** $1-\frac1{2^n}$.

**Step 1.** $2^n\gt10$.

**✅ Answer.** $4$

> [!WARNING]
> **Trap.** $2$.

</details>

---

<a id="m5"></a>
### M5 · In turn

![M5 In turn](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A$ and $B$ throw a die in turn, $A$ first; the first six wins. Chances?

> [!TIP]
> 🧭 **Think first.** $\frac1{1+q}$.

**Step 1.** $q=\frac56$.

**✅ Answer.** $\frac6{11}$; $\frac5{11}$

> [!WARNING]
> **Trap.** $\frac12$ each.

</details>

---

<a id="m6"></a>
### M6 · Hits

![M6 Hits](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gun hits with $\frac34$. How many shots at least, so that the target is hit with more than $99\%$?

> [!TIP]
> 🧭 **Think first.** $\left(\frac14\right)^n\lt0.01$.

**Step 1.** $4^n\gt100$.

**✅ Answer.** $4$

> [!WARNING]
> **Trap.** $2$.

</details>

---

<a id="m7"></a>
### M7 · The larger one

![M7 The larger one](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two dice. $X$: the larger number (or the common one). $P(X=k)$, $E(X)$?

> [!TIP]
> 🧭 **Think first.** $P(X\le k)=\frac{k^2}{36}$.

**Step 1.** $\frac{2k-1}{36}$; $\frac{161}{36}$.

**✅ Answer.** $\frac{2k-1}{36}$; $\frac{161}{36}\approx4.47$

> [!WARNING]
> **Trap.** $E=6$.

</details>

---

<a id="m8"></a>
### M8 · Two unknowns

![M8 Two unknowns](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A,B$ independent, $P(AB)=\frac16$, $P(\text{neither})=\frac13$, $P(A)\gt P(B)$. Find both.

> [!TIP]
> 🧭 **Think first.** Sum and product.

**Step 1.** $1-(a+b)+\frac16=\frac13$: $a+b=\frac56$.

**✅ Answer.** $\frac12$, $\frac13$

> [!WARNING]
> **Trap.** $1-a-b=\frac13$.

</details>

---

<a id="m9"></a>
### M9 · Two more

![M9 Two more](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** An urn has $5$ red, $5$ black balls. One is drawn and put back with $2$ more of its colour. Now a second one: red?

> [!TIP]
> 🧭 **Think first.** Two branches.

**Step 1.** $\frac12\cdot\frac7{12}+\frac12\cdot\frac5{12}$.

**✅ Answer.** $\frac12$

> [!WARNING]
> **Trap.** $\frac7{12}$.

</details>

---

<a id="m10"></a>
### M10 · Most likely

![M10 Most likely](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Most likely number of successes: $n=11$, $p=\frac13$; and $n=10$, $p=\frac14$?

> [!TIP]
> 🧭 **Think first.** $(n+1)p$.

**Step 1.** $4$ (whole); $2.75$.

**✅ Answer.** $3$ and $4$; $2$

> [!WARNING]
> **Trap.** Only $4$.

</details>

---

<a id="m11"></a>
### M11 · Bulbs

![M11 Bulbs](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $6$ of $30$ bulbs are bad. $4$ are drawn (each put back). Distribution of the number of bad ones? Mean?

> [!TIP]
> 🧭 **Think first.** $p=\frac15$.

**Step 1.** $\binom4r\frac{4^{4-r}}{625}$.

**✅ Answer.** $\frac{256}{625},\frac{256}{625},\frac{96}{625},\frac{16}{625},\frac1{625}$; $0.8$

> [!WARNING]
> **Trap.** Without putting back: not binomial.

</details>

---

<a id="m12"></a>
### M12 · Squares

![M12 Squares](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $E(X)=2$, $\mathrm{Var}(X)=3$. $E\left((2X-1)^2\right)$?

> [!TIP]
> 🧭 **Think first.** $E(X^2)=7$.

**Step 1.** $28-8+1$.

**✅ Answer.** $21$

> [!WARNING]
> **Trap.** $(2\cdot2-1)^2=9$.

</details>

---

<a id="m13"></a>
### M13 · Three independent

![M13 Three independent](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Three independent events have $\frac12,\frac13,\frac14$. (a) At least one, (b) exactly one?

> [!TIP]
> 🧭 **Think first.** None: $\frac12\cdot\frac23\cdot\frac34$.

**Step 1.** (b) $\frac{6+3+2}{24}$.

**✅ Answer.** (a) $\frac34$; (b) $\frac{11}{24}$

> [!WARNING]
> **Trap.** Adding: $\frac{13}{12}$.

</details>

---

<a id="m14"></a>
### M14 · Pairs only

![M14 Pairs only](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two coins. $A$: first is head, $B$: second is head, $C$: both equal. Independent in pairs? All three?

> [!TIP]
> 🧭 **Think first.** Check all products.

**Step 1.** $P(AB)=P(BC)=P(CA)=\frac14$, $P(ABC)=\frac14$.

**✅ Answer.** pairs yes, all three no

> [!WARNING]
> **Trap.** Pairs are enough.

</details>

---

<a id="m15"></a>
### M15 · Given one head

![M15 Given one head](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Five tosses. Exactly four heads, if there is at least one head?

> [!TIP]
> 🧭 **Think first.** $\frac5{32}:\frac{31}{32}$.

**Step 1.** The whole is now $31$ cases.

**✅ Answer.** $\frac5{31}$

> [!WARNING]
> **Trap.** $\frac5{32}$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Four solvers

![A1 Four solvers](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Four persons solve a problem independently with $\frac12,\frac34,\frac14,\frac18$. Probability that at least one solves it?

> [!TIP]
> 🧭 **Think first.** $1-$ none.

**Step 1.** $\frac12\cdot\frac14\cdot\frac34\cdot\frac78=\frac{21}{256}$.

**✅ Answer.** $\frac{235}{256}$

> [!WARNING]
> **Trap.** Sum.

</details>

---

<a id="a2"></a>
### A2 · Two urns

![A2 Two urns](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $U_1$: $3$ white, $2$ red. $U_2$: $1$ white. Coin: head: one ball goes from $U_1$ to $U_2$; tail: two balls. Then one ball is drawn from $U_2$. (a) White? (b) White: was it head?

> [!TIP]
> 🧭 **Think first.** Two steps in each branch.

**Step 1.** Head: $\frac12\left(\frac35+\frac25\cdot\frac12\right)=\frac25$.

**Step 2.** Tail: $\frac12\left(\frac3{10}+\frac6{10}\cdot\frac23+\frac1{10}\cdot\frac13\right)=\frac{11}{30}$.

**✅ Answer.** (a) $\frac{23}{30}$; (b) $\frac{12}{23}$

> [!WARNING]
> **Trap.** (b) $\frac12$.

</details>

---

<a id="a3"></a>
### A3 · Three friends

![A3 Three friends](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A,B,C$ throw a ball, each time to one of the two others with equal chance. $A$ starts. Probability that $A$ has it after $n$ throws?

> [!TIP]
> 🧭 **Think first.** $p_n=\frac12(1-p_{n-1})$.

**Step 1.** Fixed value $\frac13$, factor $-\frac12$.

**✅ Answer.** $\frac13+\frac23\left(-\frac12\right)^n$

> [!WARNING]
> **Trap.** $\frac13$ always.

</details>

---

<a id="a4"></a>
### A4 · No two heads

![A4 No two heads](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Ten tosses. Probability that two heads never follow each other?

> [!TIP]
> 🧭 **Think first.** $a_n=a_{n-1}+a_{n-2}$.

**Step 1.** $a_1=2,a_2=3,\ldots,a_{10}=144$.

**✅ Answer.** $\frac{144}{1024}=\frac9{64}$

> [!WARNING]
> **Trap.** $\left(\frac34\right)^9$.

</details>

---

<a id="a5"></a>
### A5 · Meeting

![A5 Meeting](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two friends come at random between $5$ and $6$; each waits $15$ minutes. Do they meet?

> [!TIP]
> 🧭 **Think first.** Square $60\times60$.

**Step 1.** Two triangles with side $45$ are bad.

**✅ Answer.** $\frac7{16}$

> [!WARNING]
> **Trap.** $\frac14$.

</details>

---

<a id="a6"></a>
### A6 · Broken stick

![A6 Broken stick](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A stick is broken at two random places. Can the three parts make a triangle?

> [!TIP]
> 🧭 **Think first.** Each part $\lt\frac12$.

**Step 1.** In the square of the two places the good area is $\frac14$.

**✅ Answer.** $\frac14$

> [!WARNING]
> **Trap.** $\frac12$.

</details>

---

<a id="a7"></a>
### A7 · Wrong envelopes

![A7 Wrong envelopes](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Four letters are put at random into four envelopes. (a) All wrong, (b) exactly one right, (c) mean number of right ones?

> [!TIP]
> 🧭 **Think first.** $D_4=9$, $D_3=2$.

**Step 1.** $\frac9{24}$; $\frac{4\cdot2}{24}$; $4\cdot\frac14$.

**✅ Answer.** (a) $\frac38$; (b) $\frac13$; (c) $1$

> [!WARNING]
> **Trap.** (a) $\left(\frac34\right)^4$.

</details>

---

<a id="a8"></a>
### A8 · Which bag?

![A8 Which bag?](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A bag has $4$ balls; each number of white ones from $0$ to $4$ is equally likely. Two balls are drawn: both white. Are all four white?

> [!TIP]
> 🧭 **Think first.** $\binom w2$ for $w=2,3,4$.

**Step 1.** $1:3:6$.

**✅ Answer.** $\frac35$

> [!WARNING]
> **Trap.** $\frac13$.

</details>

---

<a id="a9"></a>
### A9 · Two matches

![A9 Two matches](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $T_1$ plays twice against $T_2$: wins with $\frac12$, draws with $\frac16$, loses with $\frac13$. Win $3$ points, draw $1$. $X,Y$: points of $T_1,T_2$. $P(X\gt Y)$, $P(X=Y)$?

> [!TIP]
> 🧭 **Think first.** Write the pairs.

**Step 1.** WW, WD, DW: $\frac14+\frac16$; DD, WL, LW: $\frac1{36}+\frac13$.

**✅ Answer.** $\frac5{12}$; $\frac{13}{36}$

> [!WARNING]
> **Trap.** Order of the matches forgotten.

</details>

---

<a id="a10"></a>
### A10 · Different faces

![A10 Different faces](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A die is thrown $6$ times. Mean number of different faces?

> [!TIP]
> 🧭 **Think first.** One $0$–$1$ count for each face.

**Step 1.** Face appears: $1-\left(\frac56\right)^6$.

**✅ Answer.** $6\left(1-\left(\frac56\right)^6\right)\approx3.99$

> [!WARNING]
> **Trap.** $6$.

</details>

---

<a id="a11"></a>
### A11 · Waiting for a pattern

![A11 Waiting for a pattern](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A coin is tossed until (a) head, head, (b) head, tail appear one after the other. Mean number of tosses?

> [!TIP]
> 🧭 **Think first.** $E$ from the state after the last toss.

**Step 1.** (a) $E=1+\frac12E_H+\frac12E$, $E_H=1+\frac12E$. (b) $E_H=1+\frac12E_H$.

**✅ Answer.** (a) $6$; (b) $4$

> [!WARNING]
> **Trap.** Both $4$.

</details>

---

<a id="a12"></a>
### A12 · Six before seven

![A12 Six before seven](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A$ and $B$ throw two dice in turn, $A$ first. $A$ wins with the sum $6$, $B$ with the sum $7$. Probability that $A$ wins?

> [!TIP]
> 🧭 **Think first.** $\frac{p_1}{1-q_1q_2}$.

**Step 1.** $p_1=\frac5{36}$, $q_1q_2=\frac{31}{36}\cdot\frac{30}{36}$.

**✅ Answer.** $\frac{30}{61}$

> [!WARNING]
> **Trap.** $\frac5{11}$.

</details>

---

<a id="a13"></a>
### A13 · True?

![A13 True?](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(More than one correct)* $A,B$ independent, both probabilities between $0$ and $1$. (A) $A$ and $B'$ are independent. (B) $A'$ and $B'$ are independent. (C) $P(A\mid B)+P(A'\mid B)=1$. (D) $P(A\mid B)+P(A\mid B')=1$.

> [!TIP]
> 🧭 **Think first.** (D): both are $P(A)$.

**Step 1.** $2P(A)=1$ only for $\frac12$.

**✅ Answer.** (A), (B), (C)

> [!WARNING]
> **Trap.** (D).

</details>

---

<a id="a14"></a>
### A14 · Three numbers

![A14 Three numbers](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Three different numbers from $1$ to $10$. (a) The smallest is $3$, if the largest is $7$. (b) The smallest is $3$ or the largest is $7$.

> [!TIP]
> 🧭 **Think first.** Count.

**Step 1.** (a) $3$ of $\binom62=15$. (b) $\frac{21+15-3}{120}$.

**✅ Answer.** (a) $\frac15$; (b) $\frac{11}{40}$

> [!WARNING]
> **Trap.** (a) $\frac3{120}$.

</details>

---

<a id="a15"></a>
### A15 · Which coin?

![A15 Which coin?](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** One coin is normal, one has two heads. One is chosen and tossed $5$ times: always head. Is it the false one? How many heads in a row are needed for more than $99\%$?

> [!TIP]
> 🧭 **Think first.** Odds $1:1$, each head doubles.

**Step 1.** $32:1$; $2^n\gt99$.

**✅ Answer.** $\frac{32}{33}$; $7$

> [!WARNING]
> **Trap.** $\frac12$.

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
