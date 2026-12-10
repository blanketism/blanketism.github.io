---
title: measure-theoretic probability
---

# baby measure theory

## what's measure-theoretic probability?

first, let's set up some concepts from measure theory that we'll need.

informally, a measure is a way to assign a size or weight to sets in a consistent manner. for example, in the context of probability, the measure represents the likelihood of events occurring. this allows us to handle complex scenarios, such as infinitely many outcomes, in a rigorous way.

to get to a formal definition of a measure, we first need to talk about $\sigma$-algebras. let's first take an arbitrary, nonempty set $X$. a $\sigma$-algebra $\mathcal{F}$ on $X$ is a collection of subsets of $X$ that satisfies three properties:

1. $X \in \mathcal{F}$.
2. if $A \in \mathcal{F}$, then $X \setminus A \in \mathcal{F}$.
3. if $A_1, A_2, \dots \in \mathcal{F}$, then $\bigcup_{i=1}^{\infty} A_i \in \mathcal{F}$.

the sets in $\mathcal{F}$ are called measurable sets or events. the $\sigma$-algebra provides a structured way to talk about which subsets of $X$ we can assign a measure to.


## the goat Kolmogorov

andrei nikolayevich kolmogorov was a russian mathematician who formalized probability theory using measure theory. his axioms, known as the kolmogorov axioms, provide a rigorous foundation for probability, and they're ubiquitous in modern probability theory. these axioms define probability as a measure on a sigma-algebra of events, ensuring consistency and allowing for the treatment of complex probabilistic scenarios.
