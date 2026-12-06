# Review
- Veredito: aprovado com ressalvas.
- No blocking findings in the change. The score is compared before rounding; the card and modal title already hide unavailable scores.
- Low scores show a neutral message, while valid scores and absent scores preserve the server explanation.
- MVVM retained: pure rule in Model, localized display in View; no navigation or service changes.
- Focused assertions passed; global typecheck failed on existing errors and device testing remains pending.
- Follow-up: verified BELOW_MINIMUM_SCORE is emitted by EstateBadgeService with score null; modal now masks the explanation for this response.
