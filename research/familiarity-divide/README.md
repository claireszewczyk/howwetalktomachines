# The Familiarity Divide — adjusted analysis & literature update

Produced 9 October 2026 for How We Talk to Machines.

This is **exploratory, not peer reviewed**. We reanalyzed the public PRISM Alignment Survey (Kirk et al., 2024, DOI 10.57967/hf/2113) using the 1,500 public survey records. The adjusted models include 1,499 respondents (one excluded for undisclosed age).

Files:
- `index.html` — standalone web-ready research brief (responsive).
- `adjusted_results.csv` — rounded coefficient and uncertainty summaries, 8 attributes × 2 contrasts × 2 specifications.
- `reproduce_adjusted.py` — runnable reproducibility script using Python/pandas/statsmodels and the source survey. Creates full-precision output when run with internet access.
- `literature-review.md` — close prior work, overlap, research gap and important measurement cautions.

Method: ordinary least squares with categorical indicators for LLM familiarity, age, country of residence (USA/GBR/ZAF/NZL/AUS/MEX/CHL/ISR/CAN/other), and education (bachelor's, graduate, some university, secondary, vocational, other). The more inclusive model additionally accounts for reported usage frequency, treating skipped/not-present frequency answers as a separate category. Heteroskedasticity-robust HC3 standard errors, 95% confidence intervals, two-sided normal-approximation tests, and Benjamini-Hochberg FDR correction across eight tested outcomes per contrast and model. All effects are differences on a 0–100 stated-importance scale.

**Crucial:** These observational patterns cannot establish that familiarity *causes* preferences to change. The safety question measures the importance participants give to preventing harm, not opposition to safety. Familiarity and usage frequency overlap strongly and their separate associations can be hard to identify. The full dataset is diverse but not globally representative; the survey was collected in 2023. Exact novelty has not been proven.

Dataset: https://huggingface.co/datasets/HannahRoseKirk/prism-alignment
Primary study: https://arxiv.org/abs/2404.16019
Secondary prior study: https://arxiv.org/abs/2606.06674

This package contains only aggregated results and links to original data, not participant-level records.
