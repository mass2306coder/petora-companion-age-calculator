<!-- PETORA project README | Repository owner: mass2306coder -->

<p align="center">
  <img src="assets/petora-readme-banner.jpg" alt="PETORA — Every life has a story" width="100%">
</p>

<h1 align="center">🐾 PETORA — Every life has a story</h1>

<p align="center">
  <strong>A species-aware companion age and life-stage guide.</strong><br>
  Lifespan context, animal-specific age limits and clearly labelled cross-species comparisons.
</p>

<p align="center">
  <a href="https://mass2306coder.github.io/petora-companion-age-calculator/">
    <img src="https://img.shields.io/badge/EXPLORE-PETORA-76549A?style=for-the-badge&logo=githubpages&logoColor=white" alt="Explore PETORA">
  </a>
  <a href="https://mass2306coder.github.io/petora-companion-age-calculator/calculator.html">
    <img src="https://img.shields.io/badge/OPEN-CALCULATOR-A78BC0?style=for-the-badge&logo=calculator&logoColor=white" alt="Open calculator">
  </a>
  <a href="DATA-SOURCES.md">
    <img src="https://img.shields.io/badge/EXPLORE-DATA%20SOURCES-9A80B2?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Explore data sources">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-STRUCTURE-E46D8B?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-DESIGN-8B6BB0?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JAVASCRIPT-LOGIC-D5A84A?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript">
  <img src="https://img.shields.io/badge/RESPONSIVE-DESKTOP%20%7C%20MOBILE-927CAF?style=flat-square" alt="Responsive">
  <img src="https://img.shields.io/badge/LICENCE-MIT-7B9D87?style=flat-square" alt="MIT licence">
</p>

---

## 🌿 About PETORA

**PETORA** is a responsive, browser-based companion-animal age and life-stage guide. It brings together species-aware age validation, life-stage context, typical lifespan references and age comparisons across a catalogue of **112 entries in 10 animal groups**.

Built with **HTML, CSS and vanilla JavaScript**, PETORA runs in the visitor's browser. It does not require an account, application backend or package manager.

> **Important note about human-age comparisons:** Dog and cat results use simplified age guides. For other animals, PETORA displays a lifespan-scaled human-age analogy that is explicitly labelled as illustrative and not scientifically validated. It is not a veterinary assessment and does not imply equivalent biology.

## ✨ Features

| Feature | What it offers |
|:--|:--|
| **Species-aware age limits** | Uses the upper value of a closed lifespan range as the age-entry ceiling for the selected species. |
| **Flexible age entry** | Enter an animal's age in the supported time units. |
| **Life-stage guidance** | Displays broad life-stage context based on the selected animal group and available species information. |
| **Typical lifespan context** | Shows the recorded lifespan reference and an illustrative position within that range. |
| **Human-age comparison** | Provides simplified dog/cat guides and a clearly labelled lifespan-scaled analogy for other animals. |
| **Companion profile details** | Supports optional details such as companion name, weight, body measurement and sex where applicable. |
| **Indian dog breeds and native types** | Includes a selection of Indian-origin breeds and regional types. |
| **Responsive interface** | Includes a dedicated introduction page and an interactive calculator for desktop and mobile. |
| **Browser-side calculations** | Calculates locally without sending companion details to an application server. |

## 🐕 Animal catalogue

PETORA currently includes **112 catalogue entries across 10 animal groups**.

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

### 🇮🇳 Indian dogs and native types

The catalogue includes Indian Pariah Dog, Indian Spitz, Kanni, Chippiparai, Rajapalayam, Mudhol Hound, Kombai, Rampur Hound, Pandikona and Bully Kutta.

Breed terminology is kept specific: some entries are notified breeds, while others are native regional types or landraces. PETORA does not imply that every Indian-origin entry has the same official registration status.

### 🇮🇳 Indian cats

The catalogue includes **India Mau / Indian domestic shorthair** as a native domestic-cat landrace/type. It is not presented as a closed, internationally standardised pedigree breed. Domestic longhair is treated as a coat type, not a separate pedigree breed.

## 🧭 How lifespan-based age limits work

1. PETORA reads the lifespan reference attached to the selected species.
2. For a closed range such as `12–16`, the upper value (`16`) becomes the maximum age accepted for that selection.
3. For open-ended or variable references such as `100+`, `sometimes longer` or `varies`, PETORA uses the broader animal-group input ceiling instead of inventing an exact maximum.
4. When the species or age unit changes, the input limit is recalculated. An over-limit value displays a validation message and the calculation remains unavailable until the value is corrected.

These limits are **software validation boundaries**, not absolute biological maximum ages. Individual animals may live beyond broad published ranges. The limits help prevent implausible entries in an educational calculator; they do not assess an animal's health or survival.

## 🧬 Human-age analogy: scope and limitations

- **Dogs and cats:** PETORA retains simplified dog- and cat-age guides. Actual ageing varies with breed, size, health and individual development.
- **Other animals:** PETORA uses an explicitly illustrative lifespan-scaled analogy:

  ```text
  illustrative human-age value = (entered animal age ÷ typical lifespan midpoint) × 80
  ```

- The lifespan midpoint is calculated from the numeric range recorded for the selected entry. Where a species has no numeric range, the calculator uses the median numeric lifespan reference available for that animal group and identifies the fallback.
- Results at or above the 80-year display scale are shown as `80+ human years` to avoid implying false precision.
- This analogy is **not scientifically validated**. It does not establish equivalent development, physiology, health or remaining lifespan between an animal and a human.

PETORA is an educational reference tool, **not a veterinary diagnostic instrument**. Consult a veterinarian or an appropriately qualified species specialist for individual care decisions.

For catalogue notes and references, see [`DATA-SOURCES.md`](DATA-SOURCES.md). The species catalogue is maintained in [`species-data.js`](species-data.js).

## 🚀 Run PETORA locally

No build tools, package manager or backend are required.

### Using Visual Studio Code

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension.
4. Select **Open PETORA** to move from the introduction page to the calculator.

### Using Python

From the repository root, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## 🌐 Publish with GitHub Pages

This repository is configured for a project site owned by **`mass2306coder`**.

1. Keep `index.html` and the other project files in the repository root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/(root)`, then save.
5. After the Pages deployment succeeds, the landing page will be available at:

   **[https://mass2306coder.github.io/petora-companion-age-calculator/](https://mass2306coder.github.io/petora-companion-age-calculator/)**

   Open the calculator directly at:

   **[https://mass2306coder.github.io/petora-companion-age-calculator/calculator.html](https://mass2306coder.github.io/petora-companion-age-calculator/calculator.html)**

No separate paid domain or application server is required for this static project.

## 🗂️ Project structure

```text
petora-companion-age-calculator/
├── index.html          # PETORA introduction / landing page
├── landing.css         # Landing page styling
├── calculator.html     # Interactive companion age calculator
├── styles.css          # Calculator styling
├── script.js           # Validation and calculator logic
├── species-data.js     # Species catalogue and lifespan references
├── DATA-SOURCES.md     # Source notes and methodology
├── README.md
├── LICENSE
└── assets/
    ├── petora-readme-banner.jpg   # README banner (add when uploading assets)
    ├── petora-social-preview.jpg  # Optional GitHub social preview
    ├── masha.jpg                  # Optional Masha profile photo
    └── nithish.jpg                # Optional Nithish profile photo
```

## 👩‍💻 Project contributors

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://github.com/mass2306coder">
        <img src="https://github.com/mass2306coder.png" width="112" height="112" alt="Masha's GitHub profile picture">
        <br><strong>Masha</strong>
      </a>
      <br><strong>First contributor</strong>
      <br>Bioinformatics · Computational Biology · Comparative Genomics
      <br><a href="https://github.com/mass2306coder">@mass2306coder</a>
    </td>
    <td align="center" width="50%">
      <a href="https://github.com/nith2003m">
        <img src="https://github.com/nith2003m.png" width="112" height="112" alt="Nithish's GitHub profile picture">
        <br><strong>Nithish</strong>
      </a>
      <br><strong>Second contributor</strong>
      <br>Bioinformatics · Computational Workflows · Development
      <br><a href="https://github.com/nith2003m">@nith2003m</a>
    </td>
  </tr>
</table>

### Contributor photographs

The landing page can use optional contributor photographs. Add square JPEG images to `assets/` with these exact names:

- `masha.jpg` — Masha's photograph
- `nithish.jpg` — Nithish's photograph

Until those files are added, the contributor cards use their initials as a fallback.

## 🔒 Privacy

PETORA performs its calculations in the visitor's browser. Companion details are not transmitted to an application backend or stored by this project. GitHub Pages may still process standard hosting logs; refer to GitHub's privacy documentation for hosting-level details.

## 📄 Licence

Released under the [MIT License](LICENSE).
