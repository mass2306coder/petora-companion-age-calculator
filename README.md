<p align="center">
  <img src="assets/petora-readme-banner.jpg" alt="PETORA — Every life has a story" width="100%">
</p>

<h1 align="center">PETORA — Every life has a story</h1>

<p align="center">
  <strong>A species-aware companion age and life-stage guide.</strong><br>
  Thoughtful age context, lifespan references and clearly labelled cross-species comparisons — for more than just cats and dogs.
</p>

<p align="center">
  <a href="https://nith2003m.github.io/petora-companion-age-calculator/">
    <img src="https://img.shields.io/badge/EXPLORE-PETORA-76549A?style=for-the-badge&logo=githubpages&logoColor=white" alt="Explore PETORA">
  </a>
  <a href="https://nith2003m.github.io/petora-companion-age-calculator/calculator.html">
    <img src="https://img.shields.io/badge/OPEN-CALCULATOR-A78BC0?style=for-the-badge&logo=calculator&logoColor=white" alt="Open calculator">
  </a>
  <a href="DATA-SOURCES.md">
    <img src="https://img.shields.io/badge/VIEW-DATA%20SOURCES-9A80B2?style=for-the-badge&logo=readthedocs&logoColor=white" alt="View data sources">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-structure-E46D8B?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-design-8B6BB0?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-logic-D5A84A?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript">
  <img src="https://img.shields.io/badge/Responsive-desktop%20%7C%20mobile-927CAF?style=flat-square" alt="Responsive">
  <img src="https://img.shields.io/badge/License-MIT-7B9D87?style=flat-square" alt="MIT License">
</p>

---

## 🐾 Meet PETORA

PETORA is a responsive, browser-based companion-animal age and life-stage guide. It brings together species-aware age validation, life-stage context, typical lifespan references and age comparisons across a growing catalogue of **112 entries in 10 animal groups**.

The project uses **HTML, CSS and vanilla JavaScript**. It runs entirely in the visitor's browser; no account, application backend or package manager is needed.

> **A note about comparisons:** Dog and cat results use simplified age guides. For other animals, PETORA provides a lifespan-scaled human-age analogy that is explicitly labelled as illustrative and not scientifically validated. It is not a veterinary assessment or a claim of equivalent biology.

## ✨ What you can explore

| Feature | What it does |
|:--|:--|
| **Species-aware age limits** | For a closed lifespan range, the upper value becomes the age-entry ceiling for the selected species. |
| **Flexible age entry** | Enter age in years, months, weeks or days. |
| **Life-stage guidance** | View broad life-stage context tailored to the animal group and, where available, the species. |
| **Typical lifespan context** | See a reference range and an illustrative position within that range. |
| **Human-age comparison** | Use simplified dog/cat guides or a clearly labelled lifespan-scaled analogy for other companions. |
| **Companion details** | Add optional name, weight, body measurement, sex and dog size details. |
| **Responsive interface** | Use the landing page and calculator on desktop or mobile. |
| **Local processing** | Pet details are calculated in the browser and are not sent to an application server. |

## 🦜 Catalogue at a glance

| Animal group | Entries |
|:--|--:|
| Dogs | 31 |
| Cats | 15 |
| Small rodents | 9 |
| Rabbits & other small mammals | 7 |
| Birds | 12 |
| Horses & equines | 5 |
| Fish | 12 |
| Reptiles | 11 |
| Amphibians | 5 |
| Other exotic companions | 5 |
| **Total** | **112** |

### 🇮🇳 Indian dog breeds and native types

The dog catalogue includes Indian Pariah Dog, Indian Spitz, Kanni, Chippiparai, Rajapalayam, Mudhol Hound, Kombai, Rampur Hound, Pandikona and Bully Kutta.

**Terminology matters:** Rajapalayam, Chippiparai and Mudhol Hound appear in India's 2020 notified-breed Gazette. The catalogue also includes native regional types and breeds whose registration status differs; PETORA does not describe every Indian-origin entry as officially registered.

### 🇮🇳 Indian cats

The catalogue includes **India Mau / Indian domestic shorthair** as a native domestic-cat landrace/type. It is not presented as a closed, internationally standardised pedigree breed. Coat-length labels such as domestic longhair are descriptive types, not separate pedigree breeds.

## 🧭 How the age limits work

1. PETORA reads the lifespan reference for the selected species.
2. If the reference is a closed range such as `12–16`, the upper value (`16`) becomes the maximum age accepted for that selection.
3. If the reference is open-ended or variable (for example `100+`, `sometimes longer` or `varies`), PETORA uses the broader animal-group input ceiling instead of inventing an exact maximum.
4. When the visitor changes species or age unit, the input limit is updated. An over-limit value displays a validation message and calculation remains disabled until corrected.

These are **software validation boundaries**, not absolute biological maximum ages. Individual animals may live beyond broad published ranges. The values are intended to prevent implausible input in this educational calculator, not to judge an animal's health or survival.

## 🧬 Human-age analogy and scientific scope

- Dog and cat outputs use simplified age guides; actual ageing varies with breed, size, health and individual development.
- For other animal groups, PETORA calculates an explicitly illustrative comparison using:

  `illustrative human-age value = (entered animal age ÷ typical lifespan midpoint) × 80`

- The midpoint is derived from the numeric lifespan range recorded for the selected entry. If an entry has no numeric range, the calculator uses the median numeric lifespan reference for that animal group and identifies that fallback.
- Values at or above the 80-year display scale are shown as `80+ human years` to avoid implying false precision.
- This analogy is **not scientifically validated**. It does not mean that an animal has the same physiology, development, health or remaining lifespan as a human of that age.
- Life-stage categories and lifespan ranges are broad educational context, not clinical thresholds or predictions.

PETORA is an educational reference tool, **not a veterinary diagnostic instrument**. For individual care decisions, consult a veterinarian or an appropriately qualified species specialist.

See [`DATA-SOURCES.md`](DATA-SOURCES.md) for source notes and catalogue scope. The catalogue itself is maintained in [`species-data.js`](species-data.js).

## 🚀 Run PETORA locally

No build tools, package manager or backend are required.

**Using Visual Studio Code**

1. Download and extract the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension.
4. Select **Open PETORA** to launch the calculator.

**Using Python's local server**

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## 🌐 Publish with GitHub Pages

1. Create a **Public** repository named `petora-companion-age-calculator` under your GitHub account.
2. Upload the contents of this project folder to the repository root. Keep `index.html` at the root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/(root)`, then save.
6. After GitHub Pages finishes deploying, the landing page will be available at:

   `https://nith2003m.github.io/petora-companion-age-calculator/`

   The calculator is available at:

   `https://nith2003m.github.io/petora-companion-age-calculator/calculator.html`

If you use a different GitHub username or repository name, update the two links above accordingly. GitHub Pages hosts this static project without a separate paid domain or application server.

## 🗂️ Project structure

```text
petora-companion-age-calculator/
├── index.html                    # PETORA introduction / landing page
├── landing.css                   # Landing page styles
├── calculator.html               # Interactive companion age calculator
├── styles.css                    # Calculator styles
├── script.js                     # Validation and result logic
├── species-data.js               # Species catalogue and lifespan references
├── DATA-SOURCES.md               # Source notes and methodology
├── README.md
├── LICENSE
└── assets/
    ├── petora-readme-banner.jpg  # README hero banner
    ├── petora-social-preview.jpg # GitHub social preview image
    ├── masha.jpg                 # Optional: first contributor photo
    └── nithish.jpg               # Optional: second contributor photo
```

## 👩‍💻 Project contributors

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://github.com/mass2306coder">
        <img src="https://github.com/mass2306coder.png" width="112" height="112" alt="Masha's GitHub profile picture" style="border-radius:50%">
        <br><strong>Masha</strong>
      </a>
      <br>First contributor
      <br>Bioinformatics · Computational Biology · Comparative Genomics
      <br><a href="https://github.com/mass2306coder">@mass2306coder</a>
    </td>
    <td align="center" width="50%">
      <a href="https://github.com/nith2003m">
        <img src="https://github.com/nith2003m.png" width="112" height="112" alt="Nithish's GitHub profile picture" style="border-radius:50%">
        <br><strong>Nithish</strong>
      </a>
      <br>Second contributor
      <br>Bioinformatics · Computational Workflows · Development
      <br><a href="https://github.com/nith2003m">@nith2003m</a>
    </td>
  </tr>
</table>

### Add your own contributor photographs

The landing page is prepared for optional profile photographs. Add the files below to `assets/` using these exact lowercase names:

- `masha.jpg` — Masha's photo
- `nithish.jpg` — Nithish's photo

The contributor cards will display the photographs automatically. Until those files are added, the initials remain as a fallback. Use square portraits for the best fit.

## 🔒 Privacy

PETORA performs calculations in the visitor's browser. Entered companion details are not transmitted to an application backend or stored by this project. GitHub Pages may still process standard hosting logs; see GitHub's privacy documentation for hosting-level details.

## 📄 Licence

Released under the [MIT License](LICENSE).
