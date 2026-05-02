export const mapDiseaseToBodyPart = (symptoms = []) => {
  const rules = {
    Head: ["headache", "migraine", "blurred vision", "dizziness", "confusion"],

    Chest: ["chest pain", "shortness of breath", "difficulty breathing", "cough"],

    Abdomen: ["nausea", "vomiting", "diarrhea", "abdominal pain", "stomach pain", "bloating"],

    "Upper Back": ["upper back pain", "shoulder blade pain"],
    "Lower Back": ["lower back pain", "lumbar pain"],

    "Left Shoulder": ["left shoulder pain"],
    "Right Shoulder": ["right shoulder pain"],

    "Left Arm": ["left arm pain", "left hand pain"],
    "Right Arm": ["right arm pain", "right hand pain"],

    "Left Leg": ["left leg pain", "left knee pain"],
    "Right Leg": ["right leg pain", "right knee pain"]
  };

  const score = {};
  Object.keys(rules).forEach(part => (score[part] = 0));

  symptoms.forEach((raw) => {
    const symptom = raw.toLowerCase().trim();
    for (const part in rules) {
      rules[part].forEach((key) => {
        if (symptom.includes(key)) score[part]++;
      });
    }
  });

  let selectedPart = null;
  let maxScore = 0;

  for (const part in score) {
    if (score[part] > maxScore) {
      maxScore = score[part];
      selectedPart = part;
    }
  }

  return selectedPart || "General";
};
