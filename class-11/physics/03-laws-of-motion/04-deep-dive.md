# Laws of Motion — Deep Dive

> The habits that make dynamics problems fast and safe. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [The free-body diagram is the whole game](#1-fbd)
2. [Connected bodies: system first, then cut](#2-connected)
3. [Friction: assume, check, correct](#3-friction)
4. [Which frame should I use?](#4-frames)
5. [Circular motion: radial and tangential](#5-circular)
6. [Banked road = accelerating wedge](#6-same)
7. [What can change suddenly, and what cannot](#7-sudden)
8. [Pulleys inside pulleys: the equivalent mass](#8-equivalent)
9. [Exam traps checklist](#9-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-fbd"></a>
## 1. The free-body diagram is the whole game

![1. The free-body diagram is the whole game](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Most mistakes in this chapter are a missing or an extra force.

1. **Isolate one body.** Draw only the forces acting **on** it.
2. **Name the giver of each force:** Earth ($mg$), each surface ($N$ and maybe $f$), each string ($T$), each hand. If you cannot name the giver, the force does not exist.
3. **Put one axis along the acceleration.** Then the other axis has zero net force.
4. Write $\sum F = ma$ on each axis.

> [!IMPORTANT]
> $N$ is an unknown, not automatically $mg$. On an incline $N = mg\cos\theta$. In a lift $N = m(g+a)$. If you pull upward at an angle, $N = mg-F\sin\theta$. On a smooth accelerating wedge that carries the block along, $N = mg/\cos\theta$.

</details>

---

<a id="2-connected"></a>
## 2. Connected bodies: system first, then cut

![2. Connected bodies: system first, then cut](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If all parts have the **same acceleration**:

- **System:** $a = \dfrac{F_{net,ext}}{M_{total}}$. Internal tensions and contact forces cancel in pairs.
- **Cut:** to find an internal force, cut there and apply $F = ma$ to whichever side is simpler.

For three blocks pulled by $F$, the string just behind the first block pulls only the blocks behind it.

> [!TIP]
> Use the cut on ropes with mass and on hanging chains too. "What does this point have to accelerate and hold up?" gives the tension in one line.

> [!WARNING]
> The system method in this form needs one common acceleration. With a movable pulley or a sliding wedge, write separate equations.

</details>

---

<a id="3-friction"></a>
## 3. Friction: assume, check, correct

![3. Friction: assume, check, correct](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. **Assume no slipping.** Find the friction that would be **needed**.
2. **Check** it against $\mu_sN$.
3. Needed $\le \mu_sN$: your assumption is right, and friction equals the needed value.
4. Needed $> \mu_sN$: the surfaces slip. Start again with $f = \mu_kN$, against the relative velocity.

**Finding the direction:** imagine the friction switched off. Which way would the body slide on the surface? Friction acts the other way.

> [!TIP]
> "Find the **range** of $F$ (or $m$, $a$, $v$, $\omega$)" means two limits. At one limit friction acts one way, at the other limit it has turned round. Test yourself on [M2](./02-solved-numericals.md#m2--range-of-the-hanging-mass), [M6](./02-solved-numericals.md#m6--pressed-against-a-wall-at-an-angle) and [A10](./02-solved-numericals.md#a10--accelerating-wedge-with-friction).

</details>

---

<a id="4-frames"></a>
## 4. Which frame should I use?

![4. Which frame should I use?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Frame | Forces to write | Best when |
|---|---|---|
| Ground (inertial) | real forces only | always correct |
| Accelerating | real forces $-\,m\vec a_0$ | the body is at rest, or slides simply, in that frame |

A block riding on an accelerating wedge is in **equilibrium** in the wedge's frame. A bob hanging in a car is in equilibrium in the car's frame, under an effective gravity $\sqrt{g^2+a_0^2}$.

> [!WARNING]
> Do not mix frames. If you write $mv^2/r$ as an outward force **and** also as mass × acceleration, you have counted it twice.

</details>

---

<a id="5-circular"></a>
## 5. Circular motion: radial and tangential

![5. Circular motion: radial and tangential](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\sum F_{inward} = \frac{mv^2}{r}, \qquad \sum F_{tangent} = ma_t$$

- **Steady speed:** only the inward equation matters.
- **Speeding up on a flat curve:** one friction force supplies both parts, so $\sqrt{a_c^2+a_t^2} \le \mu_sg$.
- **Vertical circle:** speed changes with height. Use energy for $v$, then the inward equation for $T$ or $N$.

**Find the centre and the radius first.** In a conical pendulum or a spinning hoop the circle is horizontal and its radius is $L\sin\theta$ or $R\sin\theta$, not $L$ or $R$.

> [!TIP]
> Loss of contact means $N = 0$. A slack string means $T = 0$. Put that in the inward equation and the condition appears.

</details>

---

<a id="6-same"></a>
## 6. Banked road = accelerating wedge

![6. Banked road = accelerating wedge](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A car on a banked road has a horizontal acceleration $\dfrac{v^2}{r}$. A block carried by a wedge has a horizontal acceleration $a$. The free-body diagrams are **identical**, so one formula does both:
$$a_{h} = g\,\frac{\tan\theta\pm\mu_s}{1\mp\mu_s\tan\theta}$$

| | Banked road | Wedge |
|---|---|---|
| $a_h$ means | $v^2/r$ | acceleration of the wedge |
| Upper signs | greatest speed | block about to slip up |
| Lower signs | least speed | block about to slip down |
| $\mu_s = 0$ | $v^2 = rg\tan\theta$ | $a = g\tan\theta$ |

With $\mu_s = \tan\lambda$ this is simply $a_h = g\tan(\theta\pm\lambda)$.

> [!NOTE]
> Look at the limits. If $\lambda \ge \theta$, there is no lower limit: the car can stand still. If $\theta+\lambda \ge 90°$, there is no upper limit from slipping.

</details>

---

<a id="7-sudden"></a>
## 7. What can change suddenly, and what cannot

![7. What can change suddenly, and what cannot](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Questions that say "**just after** the string is cut" test this one idea.

| Quantity | Just after the cut |
|---|---|
| Position and velocity | same as before |
| Spring force $kx$ (ends attached to masses) | same as before, because $x$ has not changed yet |
| Spring force, if one end of the spring becomes free | drops to zero (light spring) |
| Tension in a string, normal force, static friction | can change at once |

**Method:** find all forces before the cut. Keep the spring forces. Recalculate tensions using the new constraint.

> [!TIP]
> A bob released from rest, or freed by cutting a side string, has $v = 0$ at that instant. So there is no acceleration **along** the remaining string, and $T = mg\cos\theta$. See [A13](./02-solved-numericals.md#a13--cut-the-string) and [P41](./03-practice.md#p41--two-strings-one-cut).

</details>

---

<a id="8-equivalent"></a>
## 8. Pulleys inside pulleys: the equivalent mass

![8. Pulleys inside pulleys: the equivalent mass](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Masses $m_1$ and $m_2$ hang over a **light** pulley, and that pulley itself hangs from a string. For the upper string, the pair behaves like a single mass
$$m_{eq} = \frac{4m_1m_2}{m_1+m_2}$$

**Why:** let the pulley accelerate up at $a$. In its frame gravity is $(g+a)$, so $T = \dfrac{2m_1m_2}{m_1+m_2}(g+a)$. The upper string pulls with $2T = m_{eq}(g+a)$, exactly like a mass $m_{eq}$.

$m_{eq}$ is less than $m_1+m_2$ unless the masses are equal. That is why $3$ kg can balance a pair of $1$ kg and $3$ kg ([A3](./02-solved-numericals.md#a3--double-atwood-machine)).

> [!NOTE]
> This works only if the pulley and strings are light and the pulley is smooth.

</details>

---

<a id="9-exam-traps"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

> [!WARNING]
> - **Weight and normal force are not a third-law pair.** Both act on the same body.
> - **$N$ is not always $mg$.** Work it out.
> - **$f_s = \mu_sN$ only at the point of slipping.**
> - **Friction can act along the motion.** It opposes relative sliding.
> - **Kinetic friction follows the velocity, not the applied force.**
> - **Lift:** the direction of acceleration matters, not the direction of motion.
> - **Tension is the same along a string only if** the string is light and the pulley is light and smooth.
> - **Force on a pulley's support is $2T$**, not the total weight, when the masses accelerate.
> - **Centripetal force is not drawn on an FBD.**
> - **Vertical circle:** $T_{bottom}-T_{top} = 6mg$, not $2mg$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice](./03-practice.md) · [Formula Sheet](./05-formula-recap.md)
