const categorySelect = document.getElementById("category");
const speciesSelect = document.getElementById("species");
const ageInput = document.getElementById("age");
const ageUnit = document.getElementById("ageUnit");
const errorBox = document.getElementById("error");
const resultBox = document.getElementById("result");
const emptyBox = document.getElementById("empty");
const calculateButton = document.getElementById("calculate");

const categoryIcons = {
  "Dogs":"🐕","Cats":"🐈","Small rodents":"🐹","Rabbits & other small mammals":"🐇",
  "Birds":"🦜","Horses & equines":"🐎","Fish":"🐠","Reptiles":"🦎",
  "Amphibians":"🐸","Other exotic companions":"🦔"
};

const AGE_UNIT_FACTORS = {
  years: 1,
  months: 12,
  weeks: 52.1775,
  days: 365.25
};

function fillCategories() {
  Object.keys(PET_CATALOG).forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = `${categoryIcons[category] || "🐾"}  ${category}`;
    categorySelect.appendChild(option);
  });
  updateSpecies();
}

function selectedRecord() {
  const group = PET_CATALOG[categorySelect.value];
  return group.species.find(item => item[1] === speciesSelect.value);
}

/*
 * A closed lifespan range supplies a species-specific input ceiling.
 * Open-ended entries (for example "100+") and unknown/variable ranges use
 * the broader group ceiling instead of pretending there is a biological max.
 */
function getSpeciesAgeLimitYears(record, group) {
  if (!record || !group) return group?.max ?? 30;

  const lifespan = String(record[2] || "").toLowerCase();
  const openEnded = lifespan.includes("+") ||
    lifespan.includes("sometimes longer") ||
    lifespan.includes("varies");

  if (openEnded) return group.max;

  const values = (lifespan.match(/\d+(?:\.\d+)?/g) || []).map(Number);
  if (!values.length || !values.every(Number.isFinite)) return group.max;

  return Math.max(...values);
}

function getCurrentAgeLimit() {
  const group = PET_CATALOG[categorySelect.value];
  const record = selectedRecord();
  const years = getSpeciesAgeLimitYears(record, group);
  const factor = AGE_UNIT_FACTORS[ageUnit.value] || 1;
  return { years, value: years * factor, record, group };
}

function formatNumber(value) {
  return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));
}

// For non-dog/cat species, PETORA offers a deliberately illustrative comparison:
// (entered age / typical lifespan midpoint) × an 80-year human reference.
// This is a visual analogy only, not a validated biological conversion.
function getNumericLifespanReference(record) {
  const text = String(record?.[2] || "");
  const values = (text.match(/\d+(?:\.\d+)?/g) || []).map(Number).filter(Number.isFinite);
  if (values.length >= 2) return (values[0] + values[1]) / 2;
  if (values.length === 1) return values[0];
  return null;
}

function getGroupMedianLifespan(group) {
  const references = (group?.species || [])
    .map(getNumericLifespanReference)
    .filter(value => Number.isFinite(value) && value > 0)
    .sort((a, b) => a - b);
  if (!references.length) return null;
  const middle = Math.floor(references.length / 2);
  return references.length % 2
    ? references[middle]
    : (references[middle - 1] + references[middle]) / 2;
}

function getIllustrativeHumanAge(ageYears, record, group, groupName) {
  const speciesReference = getNumericLifespanReference(record);
  const usedGroupFallback = !Number.isFinite(speciesReference) || speciesReference <= 0;
  const referenceYears = usedGroupFallback ? getGroupMedianLifespan(group) : speciesReference;
  if (!Number.isFinite(referenceYears) || referenceYears <= 0) {
    return { text: "Not enough lifespan data", explanation: "A numeric lifespan reference is not available for this species or its animal group." };
  }

  const scaledAge = Math.max(0, ageYears) / referenceYears * 80;
  const display = scaledAge >= 80
    ? "≈ 80+ human years"
    : scaledAge > 0 && scaledAge < 1
      ? "≈ less than 1 human year"
      : `≈ ${Math.round(scaledAge)} human years`;

  const basis = usedGroupFallback
    ? `No numeric lifespan range is listed for ${record[0]}. This comparison uses the median numeric lifespan reference for ${groupName.toLowerCase()} as a broad group-level fallback.`
    : `This comparison scales the age against the midpoint of the ${record[2]}-year lifespan reference, using an 80-year human reference.`;

  return {
    text: display,
    explanation: `${basis} This is an illustrative analogy only—not a scientifically validated age conversion, health assessment or prediction.`,
    referenceYears,
    usedGroupFallback
  };
}

function updateAgeLimit() {
  const limit = getCurrentAgeLimit();
  const unitLabel = ageUnit.options[ageUnit.selectedIndex]?.text.toLowerCase() || "years";
  ageInput.max = String(Number(limit.value.toFixed(3)));
  ageInput.placeholder = `Maximum ${formatNumber(limit.value)} ${unitLabel}`;

  const lifespanText = limit.record?.[2] || "not listed";
  const lifespanLower = lifespanText.toLowerCase();
  const usesGroupCap = lifespanLower.includes("+") ||
    lifespanLower.includes("sometimes longer") ||
    lifespanLower.includes("varies");

  document.getElementById("speciesHint").textContent = usesGroupCap
    ? `Lifespan reference: ${lifespanText} years. This open-ended entry uses the ${limit.group.max}-year ${categorySelect.value.toLowerCase()} input ceiling.`
    : `Typical lifespan reference: ${lifespanText} years. Maximum age accepted for this selection: ${formatNumber(limit.years)} years.`;

  validateAgeEntry();
}

function updateSpecies() {
  const group = PET_CATALOG[categorySelect.value];
  speciesSelect.innerHTML = "";
  group.species.forEach(record => {
    const option = document.createElement("option");
    option.value = record[1];
    option.textContent = record[5] ? `${record[0]} · ${record[5]}` : record[0];
    speciesSelect.appendChild(option);
  });

  document.getElementById("weight").disabled = !group.weight;
  document.getElementById("weightUnitLabel").textContent = group.weight ? "(kg, optional)" : "(not applicable)";
  document.getElementById("measureLabel").innerHTML = `${group.measure} <span>(${group.measureUnit}, optional)</span>`;
  document.getElementById("dogSizeField").hidden = categorySelect.value !== "Dogs";
  clearResult();
  updateAgeLimit();
}

function clearResult() {
  errorBox.textContent = "";
  emptyBox.hidden = false;
  resultBox.hidden = true;
}

function ageAsYears(value, unit) {
  const factors = { years: 1, months: 1/12, weeks: 1/52.1775, days: 1/365.25 };
  return value * (factors[unit] || 1);
}

function validateAgeEntry() {
  const raw = ageInput.value.trim();
  if (!raw) {
    errorBox.textContent = "";
    ageInput.setCustomValidity("");
    calculateButton.disabled = false;
    return true;
  }

  const numericAge = Number(raw);
  if (!Number.isFinite(numericAge) || numericAge < 0) {
    const message = "Enter a valid age of zero or more.";
    errorBox.textContent = message;
    ageInput.setCustomValidity(message);
    calculateButton.disabled = true;
    return false;
  }

  const limit = getCurrentAgeLimit();
  const enteredYears = ageAsYears(numericAge, ageUnit.value);
  if (enteredYears > limit.years + 1e-9) {
    const message = `Age exceeds this species' ${formatNumber(limit.years)}-year entry limit. Reduce the age or check the selected species.`;
    errorBox.textContent = message;
    ageInput.setCustomValidity(message);
    calculateButton.disabled = true;
    return false;
  }

  errorBox.textContent = "";
  ageInput.setCustomValidity("");
  calculateButton.disabled = false;
  return true;
}

function getStage(category, years, speciesId) {
  // Broad guide bands. These are not diagnostic thresholds and are deliberately
  // category/species-informed rather than a universal "pet age" formula.
  if (category === "Dogs") {
    if (years < 0.5) return ["Puppy", "A rapid growth and learning period. Nutrition, socialisation and preventive veterinary care should be age-appropriate."];
    if (years < 1.5) return ["Adolescent / young dog", "Your dog is still maturing physically and behaviourally. Consistent training, enrichment and suitable exercise are valuable."];
    if (years < 7) return ["Adult", "A broad adult period. Keep up routine veterinary care, appropriate activity, dental care and a balanced diet."];
    return ["Mature / senior", "Ageing varies by size and individual. Discuss mobility, dental health, weight and screening with your veterinarian."];
  }
  if (category === "Cats") {
    if (years < 0.5) return ["Kitten", "A fast-growing stage of exploration and development. Provide kitten-appropriate nutrition, safe play and veterinary care."];
    if (years < 1) return ["Junior", "Your cat is approaching adulthood. Play, enrichment, preventive care and a balanced diet remain important."];
    if (years < 7) return ["Adult", "An adult life stage. Maintain enrichment, dental care, a healthy body condition and regular veterinary checks."];
    if (years < 11) return ["Mature", "Changes can be subtle. Monitor weight, behaviour, mobility and appetite, and keep up with veterinary checks."];
    return ["Senior", "Senior cats benefit from attentive monitoring and regular veterinary care. Individual health matters more than age alone."];
  }
  if (category === "Small rodents") {
    if (years < 0.25) return ["Young / growing", "Small rodents mature quickly. Use species-specific feeding, housing and handling guidance."];
    if (years < 1.5) return ["Adult", "Many small rodents reach adulthood early. Enrichment, suitable housing and species-appropriate diet are central to welfare."];
    return ["Mature / senior", "For short-lived rodents, this may be a later-life stage. Watch for changes in eating, movement and behaviour."];
  }
  if (category === "Rabbits & other small mammals") {
    if (years < 0.5) return ["Young", "A growth and social-learning period. Housing, diet and handling should follow species-specific welfare guidance."];
    if (years < 4) return ["Adult", "Support natural behaviours with space, enrichment, appropriate nutrition and preventive veterinary care."];
    return ["Mature / senior", "Ageing differs across rabbits, ferrets and other small mammals. Monitor mobility, appetite, teeth and behaviour."];
  }
  if (category === "Birds") {
    const longLived = ["african-grey","macaw","amazon","cockatoo"].includes(speciesId);
    const matureAt = longLived ? 8 : 3;
    if (years < 1) return ["Young bird", "Growth and social development are underway. Species-specific diet, safe flight or movement opportunities and avian veterinary care matter."];
    if (years < matureAt) return ["Young / maturing", "Your bird may still be reaching adult maturity. The timing varies widely by species."];
    if (years < (longLived ? 25 : 8)) return ["Adult", "Provide species-appropriate nutrition, social interaction, enrichment and access to an avian veterinarian."];
    return ["Mature / senior", "Birds can hide signs of illness. Changes in weight, droppings, activity or feather condition deserve prompt avian veterinary attention."];
  }
  if (category === "Horses & equines") {
    if (years < 1) return ["Foal", "A young equine needs appropriate nutrition, safe movement, handling and veterinary support."];
    if (years < 4) return ["Young / developing", "Growth and training should be managed carefully with guidance suited to the animal and its workload."];
    if (years < 15) return ["Adult", "Maintain dental, hoof and veterinary care, appropriate exercise, nutrition and body-condition monitoring."];
    if (years < 20) return ["Mature", "Workload, teeth, joints and body condition may need closer monitoring as the animal ages."];
    return ["Senior", "Senior equines benefit from tailored nutrition, dental and hoof care, comfortable management and regular veterinary assessment."];
  }
  if (category === "Fish") {
    if (years < 0.25) return ["Juvenile", "Growth rates depend on species, water quality, diet and tank or pond conditions. Avoid treating all fish alike."];
    if (years < 2) return ["Young / maturing", "Many aquarium fish mature during this broad period, but timing varies greatly by species."];
    return ["Adult / mature", "This is a broad age label only. Fish ageing is species-dependent; water quality, environment and husbandry strongly affect health."];
  }
  if (category === "Reptiles") {
    if (years < 1) return ["Hatchling / juvenile", "Young reptiles have species-specific temperature, humidity, lighting and feeding requirements."];
    if (years < 4) return ["Juvenile / maturing", "Growth and maturity vary substantially between geckos, snakes, lizards and chelonians."];
    if (years < 15) return ["Adult", "Maintain species-appropriate heat, UVB where required, diet, enclosure and specialist veterinary care."];
    return ["Mature / senior", "Long-lived reptiles may remain active for decades. Monitor appetite, weight, mobility and shell or skin condition."];
  }
  if (category === "Amphibians") {
    if (years < 0.5) return ["Young / recently metamorphosed", "Developmental stage depends on species. Water quality, humidity and temperature are especially important."];
    if (years < 3) return ["Young adult", "Care needs differ greatly between aquatic and terrestrial amphibians. Follow species-specific husbandry guidance."];
    return ["Adult / mature", "Track appetite, skin condition, activity and environment. Amphibians are sensitive to water and habitat quality."];
  }
  if (years < 1) return ["Young", "Life-stage timing varies widely among exotic species. Use a species-specific husbandry reference."];
  if (years < 5) return ["Adult / maturing", "There is no single ageing pattern for exotic companion animals. Check reliable species-specific care information."];
  return ["Mature / age-dependent", "Lifespan and maturity may vary dramatically. Treat this result as a general prompt to review specialist care guidance."];
}

function calculate() {
  const groupName = categorySelect.value;
  const group = PET_CATALOG[groupName];
  const record = selectedRecord();
  const rawAge = ageInput.value.trim();

  if (!rawAge || !Number.isFinite(Number(rawAge)) || Number(rawAge) < 0) {
    emptyBox.hidden = false;
    resultBox.hidden = true;
    errorBox.textContent = "Please enter a valid age of zero or more.";
    ageInput.focus();
    return;
  }

  if (!validateAgeEntry()) {
    emptyBox.hidden = false;
    resultBox.hidden = true;
    return;
  }

  const ageYears = ageAsYears(Number(rawAge), ageUnit.value);
  const limitYears = getSpeciesAgeLimitYears(record, group);
  if (ageYears > limitYears + 1e-9) {
    emptyBox.hidden = false;
    resultBox.hidden = true;
    errorBox.textContent = `The maximum accepted age for ${record[0]} is ${formatNumber(limitYears)} years in this reference guide.`;
    return;
  }

  const name = document.getElementById("petName").value.trim();
  const [stage, description] = getStage(groupName, ageYears, record[1]);
  const lifespanText = String(record[2]);
  const lifespanNumbers = (lifespanText.match(/\d+(?:\.\d+)?/g) || []).map(Number);
  const lifespanUpper = lifespanNumbers.length ? Math.max(...lifespanNumbers) : NaN;
  const ratio = Number.isFinite(lifespanUpper) && lifespanUpper > 0
    ? Math.max(0, Math.min(100, ageYears / lifespanUpper * 100)) : null;
  const percentText = ratio === null ? "Not estimated" : `${Math.round(ratio)}%`;
  const enteredAge = `${Number(rawAge)} ${ageUnit.options[ageUnit.selectedIndex].text.toLowerCase()}`;
  const weight = document.getElementById("weight").value;
  const measure = document.getElementById("measure").value;

  document.getElementById("resultIcon").textContent = group.icon;
  document.getElementById("resultName").textContent = name || "Your companion";
  document.getElementById("resultSpecies").textContent = record[0];
  document.getElementById("stageTitle").textContent = stage;
  document.getElementById("stageDescription").textContent = description;
  document.getElementById("resultAge").textContent = enteredAge;
  document.getElementById("resultLifespan").textContent = /varies/i.test(lifespanText) ? "Varies" : `${lifespanText} years`;
  document.getElementById("lifespanPercent").textContent = percentText;
  document.getElementById("trackFill").style.width = ratio === null ? "0%" : `${ratio}%`;
  document.getElementById("trackNote").textContent = ratio === null
    ? "A lifespan percentage is not available for this selection."
    : "An illustrative position against the upper end of the reference range—not a prediction of remaining life.";
  let note = `Typical lifespan references are broad estimates for ${record[0].toLowerCase()}.`;
  if (weight) note += ` Weight entered: ${weight} kg.`;
  if (measure) note += ` ${group.measure} entered: ${measure} cm.`;
  note += " Measurements provide context; they do not independently determine age or life stage.";
  document.getElementById("resultNote").textContent = note;

  // Every animal receives a comparison. Dogs and cats retain their familiar
  // simplified guides; all other groups use an explicitly illustrative lifespan scale.
  const human = document.getElementById("humanEquivalent");
  if (groupName === "Dogs") {
    const size = document.getElementById("dogSize").value || record[4] || "medium";
    const adultYears = { small: 4, medium: 5, large: 6, giant: 7 }[size] || 5;
    let humanAge;
    if (ageYears <= 1) humanAge = ageYears * 15;
    else if (ageYears <= 2) humanAge = 15 + (ageYears - 1) * 9;
    else humanAge = 24 + (ageYears - 2) * adultYears;
    human.innerHTML = `<span class="human-kicker">APPROXIMATE HUMAN-AGE COMPARISON · DOG GUIDE</span><strong>≈ ${Math.round(humanAge)} human years</strong><span class="human-explainer">A simplified dog-age guide adjusted for a ${size}-size dog. This is an illustrative approximation, not a scientifically validated biological equivalence or veterinary assessment.</span>`;
  } else if (groupName === "Cats") {
    let humanAge;
    if (ageYears <= 1) humanAge = ageYears * 15;
    else if (ageYears <= 2) humanAge = 15 + (ageYears - 1) * 9;
    else humanAge = 24 + (ageYears - 2) * 4;
    human.innerHTML = `<span class="human-kicker">APPROXIMATE HUMAN-AGE COMPARISON · CAT GUIDE</span><strong>≈ ${Math.round(humanAge)} human years</strong><span class="human-explainer">A simplified cat-age guide. This is an illustrative approximation, not a scientifically validated biological equivalence or veterinary assessment.</span>`;
  } else {
    const comparison = getIllustrativeHumanAge(ageYears, record, group, groupName);
    human.innerHTML = `<span class="human-kicker">ILLUSTRATIVE HUMAN-AGE ANALOGY · NOT SCIENTIFICALLY VALIDATED</span><strong>${comparison.text}</strong><span class="human-explainer">${comparison.explanation}</span>`;
  }
  human.hidden = false;

  emptyBox.hidden = true;
  resultBox.hidden = false;
  document.getElementById("result").scrollIntoView({behavior:"smooth", block:"nearest"});
}

function resetForm() {
  categorySelect.selectedIndex = 0;
  updateSpecies();
  ageInput.value = "";
  ageUnit.value = "years";
  document.getElementById("weight").value = "";
  document.getElementById("measure").value = "";
  document.getElementById("petName").value = "";
  document.getElementById("sex").value = "";
  document.getElementById("dogSize").value = "medium";
  updateAgeLimit();
  clearResult();
}

categorySelect.addEventListener("change", updateSpecies);
speciesSelect.addEventListener("change", () => {
  clearResult();
  updateAgeLimit();
});
ageUnit.addEventListener("change", updateAgeLimit);
ageInput.addEventListener("input", validateAgeEntry);
document.getElementById("calculate").addEventListener("click", calculate);
document.getElementById("reset").addEventListener("click", resetForm);
document.getElementById("editDetails").addEventListener("click", () => {
  document.getElementById("calculator").scrollIntoView({behavior:"smooth"});
  ageInput.focus();
});
ageInput.addEventListener("keydown", event => { if (event.key === "Enter") calculate(); });

fillCategories();
