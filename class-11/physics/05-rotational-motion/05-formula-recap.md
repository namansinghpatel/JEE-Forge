# Rotational Motion — Formula Sheet

> One page for the night before a test. **Print it:** [formula-sheet.pdf](./assets/formula-sheet.pdf)
> ⚡ **Flash sheet** (opens in the browser, on laptop and phone): [open](https://namansinghpatel.github.io/JEE-Forge/flash/p05-rotational-motion.html)
> Not sure where a formula comes from? Go to [Concepts](./01-concepts.md).

![Rotational Motion formula sheet](./assets/formula-sheet.png)

---

# Same formulas as text (for copy and search)

## Centre of mass

$$\vec r_{cm} = \frac{\sum m_i\vec r_i}{M}, \qquad \vec F_{ext} = M\vec a_{cm}, \qquad \vec P = M\vec v_{cm}$$

| Body | COM |
|---|---|
| Half ring, half disc | $\dfrac{2R}{\pi}$, $\dfrac{4R}{3\pi}$ from the centre |
| Hemisphere: hollow, solid | $\dfrac R2$, $\dfrac{3R}8$ from the centre |
| Cone: hollow, solid | $\dfrac h3$, $\dfrac h4$ above the base |

## Moment of inertia

| Body and axis | $I$ |
|---|---|
| Rod: centre, end | $\tfrac1{12}ML^2$, $\tfrac13ML^2$ |
| Ring: own axis, diameter | $MR^2$, $\tfrac12MR^2$ |
| Disc: own axis, diameter | $\tfrac12MR^2$, $\tfrac14MR^2$ |
| Sphere: solid, hollow | $\tfrac25MR^2$, $\tfrac23MR^2$ |
| Rectangle, perpendicular axis | $\tfrac1{12}M(a^2+b^2)$ |
| Thick ring $R_1$, $R_2$ | $\tfrac12M(R_1^2+R_2^2)$ |

$$I = I_{cm}+Md^2, \qquad I_z = I_x+I_y \ (\text{flat bodies}), \qquad I = Mk^2$$

## Rotation

$$\vec\tau = \vec r\times\vec F, \qquad \tau = I\alpha = \frac{dL}{dt}, \qquad L = I\omega, \qquad K = \tfrac12I\omega^2 = \frac{L^2}{2I}, \qquad P = \tau\omega$$

- Body that moves and spins: $L = Mv_{cm}d+I_{cm}\omega$.
- Atwood machine with a disc pulley: $a = \dfrac{(m_2-m_1)g}{m_1+m_2+M/2}$.

## Rolling

$$v = R\omega, \qquad K = \tfrac12Mv^2\left(1+\frac{k^2}{R^2}\right), \qquad a = \frac{g\sin\theta}{1+k^2/R^2}, \qquad \mu\ge\frac{\tan\theta}{1+R^2/k^2}$$

| Situation | Result |
|---|---|
| Force at height $h$ above the centre | $a = \dfrac FM\cdot\dfrac{1+h/R}{1+k^2/R^2}$ |
| Unwinding from a string | $a = \dfrac{g}{1+k^2/R^2}$ |
| Slides at $v_0$, then rolls | $v = \dfrac{v_0}{1+k^2/R^2}$ |
| Full loop of radius $R$ | $h = 2R+\tfrac12R\left(1+\dfrac{k^2}{R^2}\right)$, solid sphere $2.7R$ |

## Standard results

| Situation | Result |
|---|---|
| Hinged rod released from horizontal | $\alpha = \dfrac{3g}{2L}$, end $\tfrac32g$, hinge force $\tfrac14Mg$ |
| Same rod when vertical | $\omega = \sqrt{3g/L}$, hinge force $\tfrac52Mg$ |
| Sweet spot of a hinged rod | $\tfrac23L$ from the hinge |
| Ladder, smooth wall | $\mu\ge\dfrac1{2\tan\theta}$ |
| Block on a slope topples | $\tan\theta>\dfrac{\text{base}}{\text{height}}$ |

---

📎 Original coaching notes, and a list of mistakes found in them: see [notes/README.md](./notes/README.md).

**Back to:** [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice](./03-practice.md) · [Deep Dive](./04-deep-dive.md)
