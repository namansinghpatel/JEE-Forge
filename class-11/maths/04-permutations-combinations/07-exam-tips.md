# Permutations and Combinations — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Permutations and Combinations: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** Before you count, write **one example** and ask: does the order matter, may things repeat, is anything fixed?

## How the exam asks

- 🟦 **JEE Main:** One idea per question: gaps, block, stars and bars, dictionary, prime factors.
- 🟥 **JEE Advanced:** A story with one hidden rule: last step fixed, one colour enough, ring closed.

## Ideas beyond the school book

1. Ring = row minus the ring with one place less. → [JA2](./06-iit-jee.md#ja2)
2. If one colour is shared, the other is fixed. → [JA10](./06-iit-jee.md#ja10)
3. Zero is a special digit: treat it alone. → [JA9](./06-iit-jee.md#ja9)
4. Not all together is not the same as no two together. → [JM9](./06-iit-jee.md#jm9)
5. At least one of each: exact numbers per box, not first take one of each. → [JA6](./06-iit-jee.md#ja6) [JM6](./06-iit-jee.md#jm6)
6. The scarce prime decides how often a number divides $n!$. → [JM7](./06-iit-jee.md#jm7)
7. Given that: count only inside the new total. → [JA7](./06-iit-jee.md#ja7)

## Read the words, write the equations

| The question says | You write |
|---|---|
| at least one | all minus none |
| order fixed (alphabetical, increasing) | only choose |
| never neighbours | place the others, choose gaps |
| together | glue to one block |
| equal things to persons | stars and bars |
| must not, must not | all $-$ first $-$ second $+$ both |
| at most $m$ each | give $m+1$ first, subtract |
| stops at the fifth win | last step fixed |

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | First to win five | Stops at an event: the last step is fixed. |
| [JM2](./06-iit-jee.md#jm2) | Sixteen oranges | Equal things, each at least one: gaps. |
| [JM3](./06-iit-jee.md#jm3) | Triangles and five points on a line | Triangles: subtract triples on lines. |
| [JM4](./06-iit-jee.md#jm4) | No neighbours in the set | $k$ of $n$ without neighbours: $\binom{n-k+1}k$. |
| [JM5](./06-iit-jee.md#jm5) | M stands in the middle | Fixed order: choosing is all. |
| [JM6](./06-iit-jee.md#jm6) | Books into bags | Different into different, none empty: onto functions. |
| [JM7](./06-iit-jee.md#jm7) | How often does it divide? | The scarce prime decides, but check both. |
| [JM8](./06-iit-jee.md#jm8) | A hundred switches | Ask for each element: bound or free? |
| [JM9](./06-iit-jee.md#jm9) | Three vowels, not all together | Not all together is not the same as no two together. |
| [JM10](./06-iit-jee.md#jm10) | Page 440 of a dictionary | Subtract whole blocks, keep a rest of at least $1$. |
| [JA1](./06-iit-jee.md#ja1) | A team with a captain | Role inside a team: choose the team, then the role. |
| [JA2](./06-iit-jee.md#ja2) | Hats in a circle | Ring = row $-$ smaller ring. |
| [JA3](./06-iit-jee.md#ja3) | Visits with a break | Never neighbours: the others make the gaps. |
| [JA4](./06-iit-jee.md#ja4) | Six guests, four rooms | Pattern first, then named or unnamed groups. |
| [JA5](./06-iit-jee.md#ja5) | Numbers between two limits | Limits: free blocks plus a few border cases. |
| [JA6](./06-iit-jee.md#ja6) | Ten balls from four boxes | At least one of each: work with exact numbers per box. |
| [JA7](./06-iit-jee.md#ja7) | Numbers from a small bag | The question often contains the total: $38p$. |
| [JA8](./06-iit-jee.md#ja8) | Two students with wishes | Two prohibitions: $-\thinspace -\thinspace +$. |
| [JA9](./06-iit-jee.md#ja9) | At least one digit exactly twice | Zero is special: treat it alone. |
| [JA10](./06-iit-jee.md#ja10) | Red pens decide everything | Upper limit: give the forbidden amount first, subtract. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Counting $\binom95$ without knowing why, or letting B win the last game. |
| [JM2](./06-iit-jee.md#jm2) | $4^{16}$: that is for different oranges. |
| [JM3](./06-iit-jee.md#jm3) | Subtracting $\binom52$. |
| [JM4](./06-iit-jee.md#jm4) | Forgetting the empty set. |
| [JM5](./06-iit-jee.md#jm5) | $\binom{12}2\cdot\binom{12}2=4356$, option (D). |
| [JM6](./06-iit-jee.md#jm6) | One book in each bag first, then the last one anywhere: $24\cdot3=72$ counts each way twice, option (D). |
| [JM7](./06-iit-jee.md#jm7) | Forgetting the second five in $25$ and $50$: $12$, option (D). |
| [JM8](./06-iit-jee.md#jm8) | Forgetting $99$ and $100$: answer $98$. |
| [JM9](./06-iit-jee.md#jm9) | Reading: no two vowels together. That is another question: $5!\cdot6\cdot5\cdot4=14400$. |
| [JM10](./06-iit-jee.md#jm10) | An error by one at the end. |
| [JA1](./06-iit-jee.md#ja1) | Choosing the captain first from all $10$ and then the rest: careful with the cases. |
| [JA2](./06-iit-jee.md#ja2) | Answering $48$, the row. |
| [JA3](./06-iit-jee.md#ja3) | Counting all $\binom{15}4$ and trying to subtract the bad ones. |
| [JA4](./06-iit-jee.md#ja4) | Dividing once more by $2!\thinspace 2!$: the rooms are different. |
| [JA5](./06-iit-jee.md#ja5) | Forgetting that $2020$ is below $2022$. |
| [JA6](./06-iit-jee.md#ja6) | Taking one red and one blue per box first and then any two of the rest: it counts many choices several times. |
| [JA7](./06-iit-jee.md#ja7) | Counting all five-digit numbers: not needed. |
| [JA8](./06-iit-jee.md#ja8) | Forgetting to add the $105$. |
| [JA9](./06-iit-jee.md#ja9) | Taking the two digits as equal: $0$ must not stand first. |
| [JA10](./06-iit-jee.md#ja10) | Counting the blue pens as well and multiplying. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
