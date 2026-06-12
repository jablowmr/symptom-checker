export const SYMPTOMS = [
  { id: 'cough',           label: 'Cough',                icon: 'ti-wind' },
  { id: 'shortness_breath',label: 'Shortness of breath',  icon: 'ti-ripple' },
  { id: 'chest_pain',      label: 'Chest tightness',      icon: 'ti-heart-rate-monitor' },
  { id: 'fever',           label: 'Fever / chills',       icon: 'ti-thermometer' },
  { id: 'fatigue',         label: 'Fatigue',              icon: 'ti-zzz' },
  { id: 'headache',        label: 'Headache',             icon: 'ti-brain' },
  { id: 'nausea',          label: 'Nausea / vomiting',    icon: 'ti-mood-sick' },
  { id: 'abdominal_pain',  label: 'Abdominal pain',       icon: 'ti-focus-2' },
  { id: 'diarrhea',        label: 'Diarrhea',             icon: 'ti-refresh-alert' },
  { id: 'sore_throat',     label: 'Sore throat',          icon: 'ti-mouth' },
  { id: 'runny_nose',      label: 'Runny / stuffy nose',  icon: 'ti-droplet' },
  { id: 'muscle_pain',     label: 'Muscle / joint pain',  icon: 'ti-bone' },
  { id: 'rash',            label: 'Skin rash',            icon: 'ti-rectangle' },
  { id: 'dizziness',       label: 'Dizziness',            icon: 'ti-rotate-clockwise' },
  { id: 'sleep',           label: 'Sleep disturbance',    icon: 'ti-moon' },
  { id: 'appetite',        label: 'Loss of appetite',     icon: 'ti-salad' },
]

export const SYSTEMS = {
  respiratory:     { label: 'Respiratory',     icon: 'ti-lungs',          color: '#185FA5', bg: '#E6F1FB', border: '#B5D4F4', text: '#0C447C', desc: 'Lungs, airways, throat, and nasal passages — responsible for gas exchange.', triggers: ['cough','shortness_breath','chest_pain','sore_throat','runny_nose'] },
  cardiovascular:  { label: 'Cardiovascular',  icon: 'ti-heart',          color: '#A32D2D', bg: '#FCEBEB', border: '#F7C1C1', text: '#791F1F', desc: 'Heart and blood vessels — circulates oxygen and nutrients.', triggers: ['chest_pain','shortness_breath','fatigue','dizziness'] },
  digestive:       { label: 'Digestive',       icon: 'ti-stomach',        color: '#3B6D11', bg: '#EAF3DE', border: '#C0DD97', text: '#27500A', desc: 'Stomach, intestines, and liver — processes food and nutrients.', triggers: ['nausea','abdominal_pain','diarrhea','appetite'] },
  nervous:         { label: 'Nervous',         icon: 'ti-brain',          color: '#534AB7', bg: '#EEEDFE', border: '#CECBF6', text: '#3C3489', desc: 'Brain, spinal cord, and nerves — controls sensation and cognition.', triggers: ['headache','dizziness','fatigue','sleep','muscle_pain'] },
  immune:          { label: 'Immune',          icon: 'ti-shield-check',   color: '#0F6E56', bg: '#E1F5EE', border: '#9FE1CB', text: '#085041', desc: 'Lymph nodes and white blood cells — defends against infection.', triggers: ['fever','fatigue','rash','sore_throat','muscle_pain'] },
  musculoskeletal: { label: 'Musculoskeletal', icon: 'ti-bone',           color: '#BA7517', bg: '#FAEEDA', border: '#FAC775', text: '#633806', desc: 'Muscles, bones, and joints — movement and structural support.', triggers: ['muscle_pain','fatigue','chest_pain'] },
  integumentary:   { label: 'Integumentary',  icon: 'ti-hand-finger',    color: '#D4537E', bg: '#FBEAF0', border: '#F4C0D1', text: '#72243E', desc: 'Skin, hair, and nails — barrier, temperature, and systemic signals.', triggers: ['rash','fever'] },
}

export const CONDITIONS = [
  { name: 'Influenza (flu)',          type: 'Viral',        icon: 'ti-virus',    color: '#993C1D', bg: '#FAECE7', border: '#F5C4B3', text: '#712B13', triggers: ['fever','fatigue','muscle_pain','headache','cough','sore_throat'],                         minScore: 3, note: 'Caused by influenza A or B viruses; typically seasonal.',                             durations: ['acute','short','week'] },
  { name: 'Common cold',              type: 'Viral',        icon: 'ti-virus',    color: '#185FA5', bg: '#E6F1FB', border: '#B5D4F4', text: '#0C447C', triggers: ['runny_nose','sore_throat','cough','fatigue','headache'],                                    minScore: 2, note: 'Often caused by rhinoviruses; usually mild and self-limiting.',                      durations: ['acute','short','week'] },
  { name: 'COVID-19',                 type: 'Viral',        icon: 'ti-virus',    color: '#534AB7', bg: '#EEEDFE', border: '#CECBF6', text: '#3C3489', triggers: ['fever','cough','fatigue','shortness_breath','muscle_pain','headache','sore_throat','appetite','dizziness'], minScore: 3, note: 'Caused by SARS-CoV-2; wide symptom range from mild to severe.',               durations: ['acute','short','week','extended'] },
  { name: 'Strep throat',             type: 'Bacterial',    icon: 'ti-bacteria', color: '#0F6E56', bg: '#E1F5EE', border: '#9FE1CB', text: '#085041', triggers: ['sore_throat','fever','headache','nausea','appetite'],                                       minScore: 2, note: 'Caused by group A Streptococcus; may require antibiotics.',                        durations: ['acute','short','week'] },
  { name: 'Gastroenteritis',          type: 'Viral',        icon: 'ti-virus',    color: '#3B6D11', bg: '#EAF3DE', border: '#C0DD97', text: '#27500A', triggers: ['nausea','diarrhea','abdominal_pain','fever','fatigue','appetite'],                          minScore: 2, note: "Often caused by norovirus or rotavirus; sometimes called 'stomach flu.'",           durations: ['acute','short','week'] },
  { name: 'Mononucleosis',            type: 'Viral',        icon: 'ti-virus',    color: '#D4537E', bg: '#FBEAF0', border: '#F4C0D1', text: '#72243E', triggers: ['fatigue','sore_throat','fever','muscle_pain','headache','appetite','rash'],                  minScore: 3, note: 'Caused by Epstein-Barr virus (EBV); common in teens and young adults.',             durations: ['week','extended','chronic'], ageBoost: ['teen','adult'] },
  { name: 'Migraine',                 type: 'Neurological', icon: 'ti-brain',    color: '#534AB7', bg: '#EEEDFE', border: '#CECBF6', text: '#3C3489', triggers: ['headache','nausea','dizziness','fatigue','sleep'],                                          minScore: 2, note: 'A neurological condition; not caused by a virus or bacteria.',                      durations: ['acute','short'] },
  { name: 'Pneumonia',                type: 'Infection',    icon: 'ti-lungs',    color: '#185FA5', bg: '#E6F1FB', border: '#B5D4F4', text: '#0C447C', triggers: ['cough','fever','shortness_breath','chest_pain','fatigue','muscle_pain'],                     minScore: 3, note: 'Can be bacterial, viral, or fungal; affects the lungs directly.',                  durations: ['short','week','extended'] },
  { name: 'Allergic rhinitis',        type: 'Allergy',      icon: 'ti-droplet',  color: '#BA7517', bg: '#FAEEDA', border: '#FAC775', text: '#633806', triggers: ['runny_nose','cough','fatigue','headache'],                                                   minScore: 2, note: 'Immune response to allergens like pollen, dust, or pet dander.',                   durations: ['extended','chronic'] },
  { name: 'Urinary tract infection',  type: 'Bacterial',    icon: 'ti-bacteria', color: '#993556', bg: '#FBEAF0', border: '#F4C0D1', text: '#72243E', triggers: ['fever','fatigue','abdominal_pain','nausea'],                                                 minScore: 2, note: 'Caused by bacteria in the urinary tract; more common in women.',                  durations: ['acute','short','week'] },
  { name: 'Chronic fatigue syndrome', type: 'Chronic',      icon: 'ti-zzz',      color: '#5F5E5A', bg: '#F1EFE8', border: '#D3D1C7', text: '#444441', triggers: ['fatigue','sleep','muscle_pain','headache','dizziness'],                                      minScore: 3, note: 'Symptoms persist long-term and worsen with activity.',                             durations: ['chronic'] },
  { name: 'Anxiety / stress response',type: 'Mental health',icon: 'ti-brain',    color: '#7F77DD', bg: '#EEEDFE', border: '#AFA9EC', text: '#3C3489', triggers: ['chest_pain','shortness_breath','dizziness','fatigue','sleep','headache','nausea'],            minScore: 3, note: "Physical symptoms driven by the nervous system's stress response.",              durations: ['short','week','extended','chronic'] },
]

export const URGENT_RULES = [
  { triggers: ['chest_pain','shortness_breath'], matchAll: true,  level: 'emergency', icon: 'ti-ambulance',         label: 'Chest pain with breathing difficulty', detail: 'This combination may indicate a cardiac or pulmonary emergency. Call 911 or go to the ER immediately.' },
  { triggers: ['shortness_breath'],              matchAll: false, level: 'emergency', icon: 'ti-ripple',            label: 'Severe shortness of breath',           detail: 'Difficulty breathing that comes on suddenly or is severe should be evaluated in an emergency setting.' },
  { triggers: ['chest_pain'],                    matchAll: false, level: 'urgent',    icon: 'ti-heart-rate-monitor',label: 'Chest tightness or pain',              detail: 'Chest pain should be evaluated promptly — especially if new, worsening, or accompanied by sweating.' },
  { triggers: ['dizziness','headache','nausea'], matchAll: true,  level: 'urgent',    icon: 'ti-rotate-clockwise',  label: 'Dizziness with headache and nausea',   detail: 'This triad can sometimes indicate neurological issues; prompt evaluation is recommended.' },
  { triggers: ['fever','rash'],                  matchAll: true,  level: 'urgent',    icon: 'ti-thermometer',       label: 'Fever with a rash',                    detail: 'Fever combined with a rash may indicate a systemic infection requiring timely assessment.' },
  { triggers: ['headache'],                      matchAll: false, level: 'watchful',  icon: 'ti-brain',             label: 'Severe or sudden headache',            detail: "A headache described as 'worst of your life' or thunderclap onset warrants urgent care." },
  { triggers: ['fever','fatigue','shortness_breath'], matchAll: true, level: 'urgent', icon: 'ti-virus',            label: 'Fever, fatigue, and breathing changes', detail: 'May reflect a systemic infection affecting the respiratory system. See a doctor within 24 hours.' },
  { triggers: ['abdominal_pain','fever'],        matchAll: true,  level: 'urgent',    icon: 'ti-focus-2',           label: 'Abdominal pain with fever',            detail: 'Can indicate infection or inflammation of abdominal organs; evaluate promptly.' },
]

export const AGE_ALERTS = {
  child:  [
    { icon: 'ti-baby-carriage', text: 'In children under 3, any fever over 38°C (100.4°F) should be evaluated promptly.' },
    { icon: 'ti-baby-carriage', text: 'Signs of dehydration in children (no tears, dry mouth) require urgent care.' },
  ],
  senior: [
    { icon: 'ti-wheelchair', text: 'In adults over 65, confusion or sudden weakness can signal serious conditions.' },
    { icon: 'ti-wheelchair', text: 'Sudden dizziness or new confusion in older adults warrants same-day evaluation.' },
  ],
  adult: [],
  teen:  [],
}

export const AGE_NOTES = {
  child:  'In children, symptoms often reflect the immune and respiratory systems due to frequent infections.',
  teen:   'Teens may experience musculoskeletal growth-related symptoms alongside common infections.',
  adult:  'Adults commonly present symptoms across a range of systems; lifestyle factors play a role.',
  senior: 'In older adults, symptoms may be less typical and can involve multiple systems simultaneously.',
}

export const DURATION_NOTES = {
  acute:    'Acute onset (under 24 hours) often suggests infection, injury, or a sudden physiological event.',
  short:    'Symptoms lasting 1–3 days are commonly associated with viral infections or mild inflammatory responses.',
  week:     'A week-long duration may indicate an ongoing infection or the body\'s recovery process.',
  extended: 'Symptoms persisting 1–4 weeks may warrant closer evaluation for sub-acute conditions.',
  chronic:  'Chronic symptoms lasting over a month may reflect longer-term systemic or structural changes.',
}

export function runSymptomCheck({ age, duration, selected }) {
  // Systems
  const sysScores = {}
  Object.entries(SYSTEMS).forEach(([key, sys]) => {
    const hits = sys.triggers.filter(t => selected.includes(t))
    if (hits.length > 0) sysScores[key] = hits.length
  })
  const systems = Object.entries(sysScores)
    .sort((a, b) => b[1] - a[1])
    .map(([key, count]) => ({ key, count, ...SYSTEMS[key] }))

  // Conditions
  const conditions = CONDITIONS.map(c => {
    const hits = c.triggers.filter(t => selected.includes(t))
    let score = hits.length
    if (c.ageBoost?.includes(age)) score += 0.5
    const durationMatch = !c.durations || c.durations.includes(duration)
    return { ...c, score, durationMatch }
  })
    .filter(c => c.score >= c.minScore && c.durationMatch)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)

  // Urgent
  const urgent = URGENT_RULES.filter(r =>
    r.matchAll
      ? r.triggers.every(t => selected.includes(t))
      : r.triggers.some(t => selected.includes(t))
  )

  const ageAlerts = AGE_ALERTS[age] || []

  return { systems, conditions, urgent, ageAlerts }
}
