---
title: models, sufficiency, and completeness
---

# basic statistics

## statistical models

when we talk about statistical models, we are referring to mathematical representations of data-generating processes. a statistical model specifies a set of probability distributions that could have produced the observed data, often parameterized by unknown quantities that we aim to estimate or test hypotheses about. understanding the structure and assumptions of these models is crucial for valid inference and effective data analysis.

## sufficiency

one may intuitively understand sufficiency based on the word alone: we define sufficient in general as being "enough", or just adequate for a particular purpose. in statistics, this definition carries over cleanly as a sufficient statistic. there, a sufficient statistic captures all the information about the parameter of interest contained in the data, meaning that once we know the sufficient statistic, the original data provides no additional information about the parameter.

## completeness

again, we may intuit the same thing. defining something to be complete (especially in real analysis) often means that there are no gaps or missing elements. complete statistics do just that: they ensure that there are no nontrivial functions of the statistic that have an expected value of zero for all parameter values. completeness is a desirable property because it often leads to unique and optimal estimators within a given class of statistics.
