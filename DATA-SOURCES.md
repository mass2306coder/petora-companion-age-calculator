# PETORA data sources and scope notes

PETORA uses approximate lifespan references to support educational context and age-entry validation. These are not survival guarantees or biological maximum-age claims. Sources and published estimates can differ by geography, population, husbandry and study design.

## Indian dog breeds and native types

| Catalogue entries | Source notes |
|---|---|
| Rajapalayam | UKCI breed profile gives an approximate 9–12-year lifespan: https://ukci.in/breeds/rajapalayam |
| Chippiparai | UKCI breed profile gives an approximate 12–14-year lifespan: https://ukci.in/breeds/chippiparai |
| Mudhol Hound | Published breed-profile estimates differ; UKCI reports 13–16 years and other Indian breed references report nearby ranges. PETORA uses a broad 12–16-year context: https://ukci.in/breeds/mudhol-hound |
| Kombai | A 2024 peer-reviewed breed-characterisation paper reports an average lifespan of 12–15 years: https://doi.org/10.9734/jsrr/2024/v30i51955 |
| Indian Pariah Dog, Kanni, Indian Spitz, Rampur Hound, Pandikona and Bully Kutta | Approximate ranges are compiled from Indian breed profiles and published reporting. These estimates are not substitutes for a longitudinal breed-longevity study: https://dogeats.in/stats/dog-breed-lifespan-india/ and https://www.newindianexpress.com/cities/hyderabad/2022/Apr/11/bredfor-a-purpose-indian-canine-breeds-2440846.html |

### Breed-registration terminology

The Government of India's 13 November 2020 Gazette notification identifies Rajapalayam, Chippiparai and Mudhol Hound as notified dog breeds with accession numbers. This official notification should not be taken to mean every Indian-origin dog type in PETORA has the same registration status.

- Gazette of India, S.O. 4086(E), 13 November 2020: https://lexcomply.com/rsjadmin/news/202012010807Notf%20SO%204086%28E%29-Notified%20breed%20of%20state%20to%20be%20kept%20%26%20reared%20of%20canine%20husbandry%20product%20breed%20conserv%20utilization%20%26%20trade.pdf
- ICAR-NBAGR breed registration guidelines: https://nbagr.res.in/sites/default/files/2025-06/Guideliens-for-Breed-Reg.pdf

## Other dog breeds

The added international dog-breed ranges are broad guide values informed by breed-profile references and population studies. For context, the American Kennel Club explains typical lifespans by breed and size, including shorter average ranges among many large and giant breeds:

- American Kennel Club, dog life expectancy: https://www.akc.org/expert-advice/health/how-long-do-dogs-live/
- Primary-care veterinary cohort study of dog lifespan: https://pmc.ncbi.nlm.nih.gov/articles/PMC7386164/

## Cat breeds and Indian domestic-cat type

Cat lifespan references are particularly sensitive to population, indoor/outdoor exposure and sample size. PETORA's values are broad guide ranges, not predictions for an individual cat.

- VetCompass life tables for cat life expectancy and breed differences (2024): https://pmc.ncbi.nlm.nih.gov/articles/PMC11156239/
- Earlier primary-care veterinary study of cat longevity by breed: https://journals.sagepub.com/doi/full/10.1177/1098612X14536176
- Breed-level cat lifespan overview with ranges drawn from veterinary and population data: https://www.embracepetinsurance.com/waterbowl/article/how-long-do-cats-live

The catalogue's **India Mau / Indian domestic shorthair** entry represents an Indian domestic-cat landrace/type, not a closed pedigree breed with a universally accepted breed standard. The Indian cat population is discussed as a native/random-bred population in these references:

- Supertails, Indian Billi / Desi cat guide: https://supertails.com/blogs/posts/cat-breeds-for-the-indian-climate-a-guide
- Feline Fanciers' Federation India category notes: https://fffcat.com/upfiles/202511/06/1762423854_3c4.pdf

## How the app uses lifespan strings

- For a closed range such as `12–16`, the upper value is used as the selected entry's age-input ceiling.
- For an open-ended or unknown string (such as `100+`, `sometimes longer` or `varies`), the app uses the animal-group ceiling rather than inventing a precise upper bound.
- If a source range is later revised, update the matching entry in `species-data.js`. The age-entry ceiling will update automatically from the lifespan string.

Please review and update these sources periodically before treating this catalogue as production-grade veterinary guidance.


## Illustrative human-age analogy methodology

For dogs and cats, PETORA retains simplified dog- and cat-age guides. For all other animal groups, it provides an explicitly non-scientific, lifespan-scaled analogy:

`illustrative human-age value = (entered animal age ÷ typical lifespan midpoint) × 80`

The midpoint is calculated from the numeric lifespan range recorded for the selected catalogue entry. If no numeric range is present (for example, a generic “varies” entry), the calculator uses the median numeric lifespan reference among entries in that animal group and tells the user that a group-level fallback was used. Results at or above 80 are shown as `80+ human years`.

This is a user-facing analogy selected for exploratory/educational display. It is **not scientifically validated**, is not evidence of equivalent development or physiology, and must not be used for veterinary decisions, life-expectancy predictions or care planning. The lifespan ranges elsewhere in this file remain broad context references, not hard biological maxima.
