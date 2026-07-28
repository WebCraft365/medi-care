/* ============================================================
   Medi-Care Family Clinic — Patient Management System
   Shared data + helpers
   ============================================================ */

/* ---------------- DUMMY DATA: PATIENTS ---------------- */
const patients = [
  {
    id: "GFC-0001", name: "Tendai Moyo", dob: "1985-03-14", gender: "Male",
    phone: "0771234567", address: "23 Mbare Ave, Harare",
    nextOfKin: "Grace Moyo · 0779876543", status: "Active",
    notes: "Prefers morning appointments", registered: "2024-01-15",
    allergies: [], conditions: ["Hypertension"],
    medications: ["Amlodipine 5mg daily"], surgicalHistory: "Appendectomy 2010",
    familyHistory: "Father — hypertension, diabetes",
    immunisations: [
      { vaccine: "Influenza", date: "2024-03-01" },
      { vaccine: "COVID-19 Booster", date: "2023-11-15" }
    ],
    vitals: {
      bp: [
        { date: "2024-06-10", systolic: 128, diastolic: 82, status: "Elevated" },
        { date: "2024-09-22", systolic: 134, diastolic: 88, status: "Elevated" },
        { date: "2025-01-15", systolic: 122, diastolic: 78, status: "Normal" }
      ],
      glucose: [
        { date: "2024-06-10", value: 5.2, unit: "mmol/L", status: "Normal" },
        { date: "2024-09-22", value: 5.8, unit: "mmol/L", status: "Normal" },
        { date: "2025-01-15", value: 6.1, unit: "mmol/L", status: "Pre-diabetic" }
      ],
      heartRate: [
        { date: "2024-06-10", value: 72, unit: "BPM", status: "Normal" },
        { date: "2024-09-22", value: 78, unit: "BPM", status: "Normal" },
        { date: "2025-01-15", value: 74, unit: "BPM", status: "Normal" }
      ],
      cholesterol: [
        { date: "2024-06-10", total: 5.1, hdl: 1.2, ldl: 3.4, unit: "mmol/L", status: "Borderline" },
        { date: "2024-09-22", total: 4.9, hdl: 1.3, ldl: 3.1, unit: "mmol/L", status: "Normal" },
        { date: "2025-01-15", total: 4.8, hdl: 1.4, ldl: 3.0, unit: "mmol/L", status: "Normal" }
      ],
      weight: [
        { date: "2024-06-10", kg: 78, bmi: 24.2, status: "Normal" },
        { date: "2024-09-22", kg: 80, bmi: 24.8, status: "Normal" },
        { date: "2025-01-15", kg: 79, bmi: 24.5, status: "Normal" }
      ],
      temperature: [
        { date: "2024-06-10", value: 36.6, unit: "°C", status: "Normal" },
        { date: "2024-09-22", value: 37.1, unit: "°C", status: "Normal" },
        { date: "2025-01-15", value: 36.8, unit: "°C", status: "Normal" }
      ],
      spo2: [
        { date: "2024-06-10", value: 98, unit: "%", status: "Normal" },
        { date: "2024-09-22", value: 97, unit: "%", status: "Normal" },
        { date: "2025-01-15", value: 98, unit: "%", status: "Normal" }
      ]
    },
    visits: [
      { date: "2024-06-10", reason: "General checkup", doctor: "Dr. Sarah Moyo", notes: "BP slightly elevated, monitoring", prescribed: ["Amlodipine 5mg daily (continued)"] },
      { date: "2024-09-22", reason: "Flu symptoms", doctor: "Dr. Sarah Moyo", notes: "Prescribed amoxicillin 500mg", prescribed: ["Amoxicillin 500mg three times daily — 5 days"] },
      { date: "2025-01-15", reason: "Hypertension review", doctor: "Dr. Sarah Moyo", notes: "BP improving, continue medication", prescribed: ["Amlodipine 5mg daily (continued)"] }
    ],
    documents: [
      { name: "Blood Test Results — Jan 2025", date: "2025-01-15", type: "Lab Report" },
      { name: "ECG Report — Sep 2024", date: "2024-09-22", type: "Cardiac Report" }
    ]
  },
  {
    id: "GFC-0002", name: "Rudo Chikwanda", dob: "1992-07-28", gender: "Female",
    phone: "0782345678", address: "45 Greendale, Harare",
    nextOfKin: "Peter Chikwanda · 0773456789", status: "Active",
    notes: "Diabetic — monitor blood sugar closely", registered: "2024-02-03",
    allergies: ["Penicillin", "Sulfa drugs"],
    conditions: ["Type 2 Diabetes", "Hypertension"],
    medications: ["Metformin 500mg twice daily", "Losartan 50mg daily", "Aspirin 75mg daily"],
    surgicalHistory: "None", familyHistory: "Mother — diabetes. Father — stroke",
    immunisations: [
      { vaccine: "Influenza", date: "2024-03-01" },
      { vaccine: "Hepatitis B", date: "2023-06-10" }
    ],
    vitals: {
      bp: [
        { date: "2024-03-01", systolic: 142, diastolic: 92, status: "High" },
        { date: "2024-07-15", systolic: 136, diastolic: 88, status: "Elevated" },
        { date: "2024-11-20", systolic: 130, diastolic: 84, status: "Elevated" }
      ],
      glucose: [
        { date: "2024-03-01", value: 9.4, unit: "mmol/L", status: "High" },
        { date: "2024-07-15", value: 8.1, unit: "mmol/L", status: "High" },
        { date: "2024-11-20", value: 7.2, unit: "mmol/L", status: "Elevated" }
      ],
      heartRate: [
        { date: "2024-03-01", value: 84, unit: "BPM", status: "Normal" },
        { date: "2024-07-15", value: 80, unit: "BPM", status: "Normal" },
        { date: "2024-11-20", value: 76, unit: "BPM", status: "Normal" }
      ],
      cholesterol: [
        { date: "2024-03-01", total: 6.2, hdl: 1.0, ldl: 4.5, unit: "mmol/L", status: "High" },
        { date: "2024-07-15", total: 5.8, hdl: 1.1, ldl: 4.0, unit: "mmol/L", status: "Borderline" },
        { date: "2024-11-20", total: 5.4, hdl: 1.2, ldl: 3.7, unit: "mmol/L", status: "Borderline" }
      ],
      weight: [
        { date: "2024-03-01", kg: 86, bmi: 29.1, status: "Overweight" },
        { date: "2024-07-15", kg: 84, bmi: 28.4, status: "Overweight" },
        { date: "2024-11-20", kg: 82, bmi: 27.8, status: "Overweight" }
      ],
      temperature: [
        { date: "2024-03-01", value: 36.9, unit: "°C", status: "Normal" },
        { date: "2024-07-15", value: 36.7, unit: "°C", status: "Normal" },
        { date: "2024-11-20", value: 36.8, unit: "°C", status: "Normal" }
      ],
      spo2: [
        { date: "2024-03-01", value: 97, unit: "%", status: "Normal" },
        { date: "2024-07-15", value: 97, unit: "%", status: "Normal" },
        { date: "2024-11-20", value: 98, unit: "%", status: "Normal" }
      ]
    },
    visits: [
      { date: "2024-03-01", reason: "Diabetes review", doctor: "Dr. Sarah Moyo", notes: "HbA1c elevated, adjusted Metformin", prescribed: ["Metformin 500mg twice daily (dose reviewed)", "Losartan 50mg daily"] },
      { date: "2024-07-15", reason: "BP and sugar check", doctor: "Dr. Sarah Moyo", notes: "Improving, dietary counselling given", prescribed: ["Metformin 500mg twice daily (continued)"] },
      { date: "2024-11-20", reason: "Routine checkup", doctor: "Dr. Sarah Moyo", notes: "Good progress, continue current meds", prescribed: ["Metformin 500mg twice daily", "Losartan 50mg daily", "Aspirin 75mg daily"] }
    ],
    documents: [
      { name: "HbA1c Results — Nov 2024", date: "2024-11-20", type: "Lab Report" },
      { name: "Lipid Profile — Mar 2024", date: "2024-03-01", type: "Lab Report" }
    ]
  },
  {
    id: "GFC-0003", name: "Farai Ndlovu", dob: "1978-11-05", gender: "Male",
    phone: "0773456789", address: "12 Borrowdale, Harare",
    nextOfKin: "Chipo Ndlovu · 0774567890", status: "Active",
    notes: "", registered: "2024-03-20",
    allergies: ["Aspirin"], conditions: ["Hypertension"],
    medications: ["Enalapril 10mg daily"], surgicalHistory: "None",
    familyHistory: "Father — heart disease",
    immunisations: [{ vaccine: "Influenza", date: "2024-04-01" }],
    vitals: {
      bp: [
        { date: "2024-04-10", systolic: 148, diastolic: 94, status: "High" },
        { date: "2024-08-20", systolic: 138, diastolic: 90, status: "Elevated" },
        { date: "2025-01-10", systolic: 132, diastolic: 86, status: "Elevated" }
      ],
      glucose: [
        { date: "2024-04-10", value: 5.0, unit: "mmol/L", status: "Normal" },
        { date: "2024-08-20", value: 5.3, unit: "mmol/L", status: "Normal" },
        { date: "2025-01-10", value: 5.1, unit: "mmol/L", status: "Normal" }
      ],
      heartRate: [
        { date: "2024-04-10", value: 82, unit: "BPM", status: "Normal" },
        { date: "2024-08-20", value: 79, unit: "BPM", status: "Normal" },
        { date: "2025-01-10", value: 76, unit: "BPM", status: "Normal" }
      ],
      cholesterol: [
        { date: "2024-04-10", total: 5.6, hdl: 1.1, ldl: 3.9, unit: "mmol/L", status: "Borderline" },
        { date: "2024-08-20", total: 5.3, hdl: 1.2, ldl: 3.6, unit: "mmol/L", status: "Borderline" },
        { date: "2025-01-10", total: 5.0, hdl: 1.3, ldl: 3.3, unit: "mmol/L", status: "Normal" }
      ],
      weight: [
        { date: "2024-04-10", kg: 92, bmi: 28.8, status: "Overweight" },
        { date: "2024-08-20", kg: 90, bmi: 28.2, status: "Overweight" },
        { date: "2025-01-10", kg: 89, bmi: 27.9, status: "Overweight" }
      ],
      temperature: [
        { date: "2024-04-10", value: 36.5, unit: "°C", status: "Normal" },
        { date: "2024-08-20", value: 36.7, unit: "°C", status: "Normal" },
        { date: "2025-01-10", value: 36.6, unit: "°C", status: "Normal" }
      ],
      spo2: [
        { date: "2024-04-10", value: 98, unit: "%", status: "Normal" },
        { date: "2024-08-20", value: 97, unit: "%", status: "Normal" },
        { date: "2025-01-10", value: 98, unit: "%", status: "Normal" }
      ]
    },
    visits: [
      { date: "2024-04-10", reason: "Hypertension follow-up", doctor: "Dr. Sarah Moyo", notes: "BP still high, increased Enalapril", prescribed: ["Enalapril 10mg → 20mg daily (increased)"] },
      { date: "2024-08-20", reason: "BP check", doctor: "Dr. Sarah Moyo", notes: "Improving trend, continue medication", prescribed: ["Enalapril 20mg daily (continued)"] },
      { date: "2025-01-10", reason: "Routine review", doctor: "Dr. Sarah Moyo", notes: "Good control, reduce salt intake advised", prescribed: ["Enalapril 20mg daily (continued)"] }
    ],
    documents: [{ name: "Cardiac Screening — Jan 2025", date: "2025-01-10", type: "Cardiac Report" }]
  },
  {
    id: "GFC-0004", name: "Chipo Sithole", dob: "2015-05-20", gender: "Female",
    phone: "0775678901", address: "8 Hatfield, Harare",
    nextOfKin: "Mary Sithole · 0776789012", status: "Active",
    notes: "Child patient — mother always accompanies", registered: "2024-04-05",
    allergies: ["Amoxicillin"], conditions: ["Recurrent tonsillitis"],
    medications: [], surgicalHistory: "None", familyHistory: "No significant history",
    immunisations: [
      { vaccine: "MMR", date: "2016-06-01" },
      { vaccine: "DPT Booster", date: "2018-05-20" },
      { vaccine: "COVID-19", date: "2023-08-10" },
      { vaccine: "Influenza", date: "2024-04-05" }
    ],
    vitals: {
      bp: [
        { date: "2024-04-05", systolic: 100, diastolic: 65, status: "Normal" },
        { date: "2024-08-12", systolic: 102, diastolic: 66, status: "Normal" },
        { date: "2025-01-20", systolic: 104, diastolic: 68, status: "Normal" }
      ],
      glucose: [
        { date: "2024-04-05", value: 4.8, unit: "mmol/L", status: "Normal" },
        { date: "2024-08-12", value: 5.0, unit: "mmol/L", status: "Normal" },
        { date: "2025-01-20", value: 4.9, unit: "mmol/L", status: "Normal" }
      ],
      heartRate: [
        { date: "2024-04-05", value: 90, unit: "BPM", status: "Normal" },
        { date: "2024-08-12", value: 108, unit: "BPM", status: "Elevated" },
        { date: "2025-01-20", value: 88, unit: "BPM", status: "Normal" }
      ],
      cholesterol: [
        { date: "2024-04-05", total: 3.8, hdl: 1.4, ldl: 2.1, unit: "mmol/L", status: "Normal" },
        { date: "2024-08-12", total: 3.9, hdl: 1.4, ldl: 2.2, unit: "mmol/L", status: "Normal" },
        { date: "2025-01-20", total: 3.7, hdl: 1.5, ldl: 2.0, unit: "mmol/L", status: "Normal" }
      ],
      weight: [
        { date: "2024-04-05", kg: 22, bmi: 16.8, status: "Normal" },
        { date: "2024-08-12", kg: 23, bmi: 17.2, status: "Normal" },
        { date: "2025-01-20", kg: 24, bmi: 17.5, status: "Normal" }
      ],
      temperature: [
        { date: "2024-04-05", value: 36.8, unit: "°C", status: "Normal" },
        { date: "2024-08-12", value: 38.6, unit: "°C", status: "Fever" },
        { date: "2025-01-20", value: 36.7, unit: "°C", status: "Normal" }
      ],
      spo2: [
        { date: "2024-04-05", value: 99, unit: "%", status: "Normal" },
        { date: "2024-08-12", value: 97, unit: "%", status: "Normal" },
        { date: "2025-01-20", value: 99, unit: "%", status: "Normal" }
      ]
    },
    visits: [
      { date: "2024-04-05", reason: "Immunisation", doctor: "Dr. James Chikwanda", notes: "All vaccinations up to date", prescribed: [] },
      { date: "2024-08-12", reason: "Fever and sore throat", doctor: "Dr. James Chikwanda", notes: "Tonsillitis — prescribed Erythromycin", prescribed: ["Erythromycin 250mg four times daily — 7 days", "Paracetamol 250mg as needed for fever"] },
      { date: "2025-01-20", reason: "Growth review", doctor: "Dr. James Chikwanda", notes: "Healthy development, no concerns", prescribed: [] }
    ],
    documents: [{ name: "Immunisation Record", date: "2024-04-05", type: "Vaccination Card" }]
  },
  {
    id: "GFC-0005", name: "Wellington Dube", dob: "1965-09-30", gender: "Male",
    phone: "0777890123", address: "34 Avondale, Harare",
    nextOfKin: "Esther Dube · 0778901234", status: "Inactive",
    notes: "Relocated to Bulawayo", registered: "2023-11-10",
    allergies: [], conditions: ["Gout", "Obesity"],
    medications: ["Allopurinol 300mg daily"], surgicalHistory: "Knee surgery 2015",
    familyHistory: "Mother — arthritis", immunisations: [],
    vitals: {
      bp: [
        { date: "2023-11-10", systolic: 126, diastolic: 80, status: "Normal" },
        { date: "2024-02-14", systolic: 128, diastolic: 82, status: "Normal" },
        { date: "2024-05-20", systolic: 130, diastolic: 84, status: "Elevated" }
      ],
      glucose: [
        { date: "2023-11-10", value: 5.5, unit: "mmol/L", status: "Normal" },
        { date: "2024-02-14", value: 5.7, unit: "mmol/L", status: "Normal" },
        { date: "2024-05-20", value: 5.9, unit: "mmol/L", status: "Normal" }
      ],
      heartRate: [
        { date: "2023-11-10", value: 76, unit: "BPM", status: "Normal" },
        { date: "2024-02-14", value: 74, unit: "BPM", status: "Normal" },
        { date: "2024-05-20", value: 78, unit: "BPM", status: "Normal" }
      ],
      cholesterol: [
        { date: "2023-11-10", total: 5.8, hdl: 1.0, ldl: 4.1, unit: "mmol/L", status: "Borderline" },
        { date: "2024-02-14", total: 5.6, hdl: 1.1, ldl: 3.9, unit: "mmol/L", status: "Borderline" },
        { date: "2024-05-20", total: 5.5, hdl: 1.1, ldl: 3.8, unit: "mmol/L", status: "Borderline" }
      ],
      weight: [
        { date: "2023-11-10", kg: 105, bmi: 32.4, status: "Obese" },
        { date: "2024-02-14", kg: 103, bmi: 31.8, status: "Obese" },
        { date: "2024-05-20", kg: 102, bmi: 31.5, status: "Obese" }
      ],
      temperature: [
        { date: "2023-11-10", value: 36.6, unit: "°C", status: "Normal" },
        { date: "2024-02-14", value: 36.5, unit: "°C", status: "Normal" },
        { date: "2024-05-20", value: 36.7, unit: "°C", status: "Normal" }
      ],
      spo2: [
        { date: "2023-11-10", value: 96, unit: "%", status: "Normal" },
        { date: "2024-02-14", value: 96, unit: "%", status: "Normal" },
        { date: "2024-05-20", value: 95, unit: "%", status: "Normal" }
      ]
    },
    visits: [
      { date: "2023-11-10", reason: "General checkup", doctor: "Dr. Sarah Moyo", notes: "Weight management counselling given", prescribed: ["Allopurinol 300mg daily (continued)"] },
      { date: "2024-02-14", reason: "Gout flare-up", doctor: "Dr. Sarah Moyo", notes: "Increased Allopurinol temporarily", prescribed: ["Allopurinol 300mg → 400mg daily (temporary)", "Diclofenac 50mg twice daily — 5 days"] },
      { date: "2024-05-20", reason: "Final visit — relocating", doctor: "Dr. Sarah Moyo", notes: "Referral letter issued for Bulawayo clinic", prescribed: ["Allopurinol 300mg daily (continued)"] }
    ],
    documents: [{ name: "Referral Letter — Bulawayo", date: "2024-05-20", type: "Referral" }]
  },
  {
    id: "GFC-0006", name: "Nyasha Kambarami", dob: "1990-02-14", gender: "Female",
    phone: "0779012345", address: "56 Glen Lorne, Harare",
    nextOfKin: "Tafara Kambarami · 0770123456", status: "Active",
    notes: "Currently pregnant — 24 weeks", registered: "2024-05-18",
    allergies: [], conditions: ["Pregnancy — G2P1"],
    medications: ["Folic acid 5mg daily", "Ferrous sulphate 200mg daily"],
    surgicalHistory: "C-section 2021", familyHistory: "No significant history",
    maternity: {
      lmp: "2025-01-20", edd: "2025-10-27", gravida: 2, para: 1,
      ancVisits: [
        { date: "2025-02-14", notes: "First ANC — all normal" },
        { date: "2025-04-10", notes: "Growth scan — normal" }
      ]
    },
    immunisations: [
      { vaccine: "Tetanus Toxoid", date: "2025-02-14" },
      { vaccine: "Influenza", date: "2024-05-18" }
    ],
    vitals: {
      bp: [
        { date: "2024-05-18", systolic: 112, diastolic: 72, status: "Normal" },
        { date: "2024-10-03", systolic: 110, diastolic: 70, status: "Normal" },
        { date: "2025-02-14", systolic: 116, diastolic: 74, status: "Normal" }
      ],
      glucose: [
        { date: "2024-05-18", value: 4.6, unit: "mmol/L", status: "Normal" },
        { date: "2024-10-03", value: 4.8, unit: "mmol/L", status: "Normal" },
        { date: "2025-02-14", value: 5.0, unit: "mmol/L", status: "Normal" }
      ],
      heartRate: [
        { date: "2024-05-18", value: 74, unit: "BPM", status: "Normal" },
        { date: "2024-10-03", value: 76, unit: "BPM", status: "Normal" },
        { date: "2025-02-14", value: 80, unit: "BPM", status: "Normal" }
      ],
      cholesterol: [
        { date: "2024-05-18", total: 4.2, hdl: 1.5, ldl: 2.4, unit: "mmol/L", status: "Normal" },
        { date: "2024-10-03", total: 4.4, hdl: 1.5, ldl: 2.6, unit: "mmol/L", status: "Normal" },
        { date: "2025-02-14", total: 4.6, hdl: 1.4, ldl: 2.8, unit: "mmol/L", status: "Normal" }
      ],
      weight: [
        { date: "2024-05-18", kg: 62, bmi: 22.1, status: "Normal" },
        { date: "2024-10-03", kg: 63, bmi: 22.5, status: "Normal" },
        { date: "2025-02-14", kg: 68, bmi: 24.3, status: "Normal" }
      ],
      temperature: [
        { date: "2024-05-18", value: 36.7, unit: "°C", status: "Normal" },
        { date: "2024-10-03", value: 36.6, unit: "°C", status: "Normal" },
        { date: "2025-02-14", value: 36.8, unit: "°C", status: "Normal" }
      ],
      spo2: [
        { date: "2024-05-18", value: 99, unit: "%", status: "Normal" },
        { date: "2024-10-03", value: 98, unit: "%", status: "Normal" },
        { date: "2025-02-14", value: 98, unit: "%", status: "Normal" }
      ]
    },
    visits: [
      { date: "2024-05-18", reason: "Women's health consultation", doctor: "Dr. Ruth Ndlovu", notes: "Family planning counselling provided", prescribed: [] },
      { date: "2024-10-03", reason: "Follow-up", doctor: "Dr. Ruth Ndlovu", notes: "All clear, next visit in 6 months", prescribed: [] },
      { date: "2025-02-14", reason: "ANC booking visit", doctor: "Dr. Ruth Ndlovu", notes: "Pregnancy confirmed, EDD 27 Oct 2025", prescribed: ["Folic acid 5mg daily", "Ferrous sulphate 200mg daily"] }
    ],
    documents: [
      { name: "Antenatal Booking Card", date: "2025-02-14", type: "ANC Record" },
      { name: "Growth Scan Report — Apr 2025", date: "2025-04-10", type: "Ultrasound" }
    ]
  },
  {
    id: "GFC-0007", name: "Brian Mutasa", dob: "1988-12-01", gender: "Male",
    phone: "0771234890", address: "19 Msasa, Harare",
    nextOfKin: "Linda Mutasa · 0772345901", status: "New",
    notes: "First visit — referred by Dr. Chikwanda", registered: "2025-01-08",
    allergies: [], conditions: [], medications: [],
    surgicalHistory: "None", familyHistory: "Unknown", immunisations: [],
    vitals: {
      bp: [{ date: "2025-01-08", systolic: 118, diastolic: 76, status: "Normal" }],
      glucose: [{ date: "2025-01-08", value: 5.1, unit: "mmol/L", status: "Normal" }],
      heartRate: [{ date: "2025-01-08", value: 70, unit: "BPM", status: "Normal" }],
      cholesterol: [{ date: "2025-01-08", total: 4.5, hdl: 1.3, ldl: 2.9, unit: "mmol/L", status: "Normal" }],
      weight: [{ date: "2025-01-08", kg: 75, bmi: 23.1, status: "Normal" }],
      temperature: [{ date: "2025-01-08", value: 36.6, unit: "°C", status: "Normal" }],
      spo2: [{ date: "2025-01-08", value: 99, unit: "%", status: "Normal" }]
    },
    visits: [
      { date: "2025-01-08", reason: "First consultation — general", doctor: "Dr. Sarah Moyo", notes: "Baseline bloods requested", prescribed: [] }
    ],
    documents: []
  },
  {
    id: "GFC-0008", name: "Simbai Mhuru", dob: "2010-06-15", gender: "Male",
    phone: "0773456012", address: "7 Waterfalls, Harare",
    nextOfKin: "Patience Mhuru · 0774567123", status: "Active",
    notes: "Asthma patient — carries Ventolin inhaler", registered: "2024-06-22",
    allergies: ["Aspirin", "NSAIDs"], conditions: ["Asthma — moderate persistent"],
    medications: ["Salbutamol inhaler (PRN)", "Fluticasone inhaler 100mcg daily"],
    surgicalHistory: "None", familyHistory: "Mother — asthma",
    immunisations: [
      { vaccine: "Influenza", date: "2024-06-22" },
      { vaccine: "Pneumococcal", date: "2023-06-15" }
    ],
    vitals: {
      bp: [
        { date: "2024-06-22", systolic: 104, diastolic: 66, status: "Normal" },
        { date: "2024-09-14", systolic: 106, diastolic: 68, status: "Normal" },
        { date: "2025-01-18", systolic: 108, diastolic: 70, status: "Normal" }
      ],
      glucose: [
        { date: "2024-06-22", value: 4.7, unit: "mmol/L", status: "Normal" },
        { date: "2024-09-14", value: 4.9, unit: "mmol/L", status: "Normal" },
        { date: "2025-01-18", value: 4.8, unit: "mmol/L", status: "Normal" }
      ],
      heartRate: [
        { date: "2024-06-22", value: 88, unit: "BPM", status: "Normal" },
        { date: "2024-09-14", value: 96, unit: "BPM", status: "Elevated" },
        { date: "2025-01-18", value: 86, unit: "BPM", status: "Normal" }
      ],
      cholesterol: [
        { date: "2024-06-22", total: 3.6, hdl: 1.4, ldl: 1.9, unit: "mmol/L", status: "Normal" },
        { date: "2024-09-14", total: 3.7, hdl: 1.4, ldl: 2.0, unit: "mmol/L", status: "Normal" },
        { date: "2025-01-18", total: 3.8, hdl: 1.5, ldl: 2.0, unit: "mmol/L", status: "Normal" }
      ],
      weight: [
        { date: "2024-06-22", kg: 35, bmi: 17.2, status: "Normal" },
        { date: "2024-09-14", kg: 36, bmi: 17.6, status: "Normal" },
        { date: "2025-01-18", kg: 38, bmi: 18.3, status: "Normal" }
      ],
      temperature: [
        { date: "2024-06-22", value: 36.8, unit: "°C", status: "Normal" },
        { date: "2024-09-14", value: 37.4, unit: "°C", status: "Normal" },
        { date: "2025-01-18", value: 36.6, unit: "°C", status: "Normal" }
      ],
      spo2: [
        { date: "2024-06-22", value: 97, unit: "%", status: "Normal" },
        { date: "2024-09-14", value: 93, unit: "%", status: "Low" },
        { date: "2025-01-18", value: 97, unit: "%", status: "Normal" }
      ]
    },
    visits: [
      { date: "2024-06-22", reason: "Asthma review", doctor: "Dr. James Chikwanda", notes: "Commenced inhaled corticosteroid", prescribed: ["Fluticasone inhaler 100mcg twice daily", "Salbutamol inhaler as needed"] },
      { date: "2024-09-14", reason: "Respiratory check", doctor: "Dr. James Chikwanda", notes: "Mild exacerbation — nebulised in clinic", prescribed: ["Salbutamol nebuliser (in clinic)", "Prednisolone 30mg daily — 3 days"] },
      { date: "2025-01-18", reason: "Routine review", doctor: "Dr. James Chikwanda", notes: "Well controlled, continue current regime", prescribed: ["Fluticasone inhaler 100mcg twice daily (continued)", "Salbutamol inhaler as needed"] }
    ],
    documents: [{ name: "Spirometry Results — Jan 2025", date: "2025-01-18", type: "Respiratory Report" }]
  },
  {
    id: "GFC-0009", name: "Tatenda Zvobgo", dob: "1975-04-08", gender: "Female",
    phone: "0775678234", address: "33 Eastlea, Harare",
    nextOfKin: "Joshua Zvobgo · 0776789345", status: "Active",
    notes: "", registered: "2024-07-30",
    allergies: [], conditions: [], medications: [],
    surgicalHistory: "Hysterectomy 2018", familyHistory: "Sister — breast cancer",
    immunisations: [{ vaccine: "Influenza", date: "2024-07-30" }],
    vitals: {
      bp: [
        { date: "2024-07-30", systolic: 118, diastolic: 76, status: "Normal" },
        { date: "2024-11-15", systolic: 120, diastolic: 78, status: "Normal" },
        { date: "2025-02-20", systolic: 122, diastolic: 80, status: "Normal" }
      ],
      glucose: [
        { date: "2024-07-30", value: 5.0, unit: "mmol/L", status: "Normal" },
        { date: "2024-11-15", value: 5.2, unit: "mmol/L", status: "Normal" },
        { date: "2025-02-20", value: 5.1, unit: "mmol/L", status: "Normal" }
      ],
      heartRate: [
        { date: "2024-07-30", value: 72, unit: "BPM", status: "Normal" },
        { date: "2024-11-15", value: 70, unit: "BPM", status: "Normal" },
        { date: "2025-02-20", value: 74, unit: "BPM", status: "Normal" }
      ],
      cholesterol: [
        { date: "2024-07-30", total: 5.0, hdl: 1.4, ldl: 3.2, unit: "mmol/L", status: "Normal" },
        { date: "2024-11-15", total: 4.9, hdl: 1.5, ldl: 3.0, unit: "mmol/L", status: "Normal" },
        { date: "2025-02-20", total: 4.8, hdl: 1.5, ldl: 2.9, unit: "mmol/L", status: "Normal" }
      ],
      weight: [
        { date: "2024-07-30", kg: 68, bmi: 23.8, status: "Normal" },
        { date: "2024-11-15", kg: 67, bmi: 23.5, status: "Normal" },
        { date: "2025-02-20", kg: 68, bmi: 23.8, status: "Normal" }
      ],
      temperature: [
        { date: "2024-07-30", value: 36.5, unit: "°C", status: "Normal" },
        { date: "2024-11-15", value: 36.6, unit: "°C", status: "Normal" },
        { date: "2025-02-20", value: 36.7, unit: "°C", status: "Normal" }
      ],
      spo2: [
        { date: "2024-07-30", value: 98, unit: "%", status: "Normal" },
        { date: "2024-11-15", value: 99, unit: "%", status: "Normal" },
        { date: "2025-02-20", value: 98, unit: "%", status: "Normal" }
      ]
    },
    visits: [
      { date: "2024-07-30", reason: "Health screening", doctor: "Dr. Ruth Ndlovu", notes: "Full screening done, all normal", prescribed: [] },
      { date: "2024-11-15", reason: "Follow-up screening", doctor: "Dr. Ruth Ndlovu", notes: "Mammogram recommended given family history", prescribed: [] },
      { date: "2025-02-20", reason: "Results review", doctor: "Dr. Ruth Ndlovu", notes: "Mammogram clear, annual screening advised", prescribed: [] }
    ],
    documents: [
      { name: "Mammogram Report — Feb 2025", date: "2025-02-20", type: "Radiology" },
      { name: "Full Blood Count — Jul 2024", date: "2024-07-30", type: "Lab Report" }
    ]
  },
  {
    id: "GFC-0010", name: "Prosper Chikomba", dob: "1995-08-22", gender: "Male",
    phone: "0777890456", address: "11 Mabelreign, Harare",
    nextOfKin: "Faith Chikomba · 0778901567", status: "Active",
    notes: "Call don't WhatsApp", registered: "2024-08-14",
    allergies: ["Codeine"], conditions: ["Anxiety disorder"],
    medications: ["Sertraline 50mg daily"], surgicalHistory: "None",
    familyHistory: "Father — depression",
    immunisations: [
      { vaccine: "COVID-19", date: "2023-01-20" },
      { vaccine: "Influenza", date: "2024-08-14" }
    ],
    vitals: {
      bp: [
        { date: "2024-08-14", systolic: 124, diastolic: 80, status: "Normal" },
        { date: "2024-12-01", systolic: 122, diastolic: 78, status: "Normal" },
        { date: "2025-03-10", systolic: 120, diastolic: 76, status: "Normal" }
      ],
      glucose: [
        { date: "2024-08-14", value: 5.3, unit: "mmol/L", status: "Normal" },
        { date: "2024-12-01", value: 5.1, unit: "mmol/L", status: "Normal" },
        { date: "2025-03-10", value: 5.2, unit: "mmol/L", status: "Normal" }
      ],
      heartRate: [
        { date: "2024-08-14", value: 86, unit: "BPM", status: "Normal" },
        { date: "2024-12-01", value: 80, unit: "BPM", status: "Normal" },
        { date: "2025-03-10", value: 76, unit: "BPM", status: "Normal" }
      ],
      cholesterol: [
        { date: "2024-08-14", total: 4.6, hdl: 1.3, ldl: 3.0, unit: "mmol/L", status: "Normal" },
        { date: "2024-12-01", total: 4.5, hdl: 1.3, ldl: 2.9, unit: "mmol/L", status: "Normal" },
        { date: "2025-03-10", total: 4.4, hdl: 1.4, ldl: 2.7, unit: "mmol/L", status: "Normal" }
      ],
      weight: [
        { date: "2024-08-14", kg: 70, bmi: 22.0, status: "Normal" },
        { date: "2024-12-01", kg: 71, bmi: 22.3, status: "Normal" },
        { date: "2025-03-10", kg: 72, bmi: 22.6, status: "Normal" }
      ],
      temperature: [
        { date: "2024-08-14", value: 36.7, unit: "°C", status: "Normal" },
        { date: "2024-12-01", value: 36.6, unit: "°C", status: "Normal" },
        { date: "2025-03-10", value: 36.8, unit: "°C", status: "Normal" }
      ],
      spo2: [
        { date: "2024-08-14", value: 98, unit: "%", status: "Normal" },
        { date: "2024-12-01", value: 99, unit: "%", status: "Normal" },
        { date: "2025-03-10", value: 98, unit: "%", status: "Normal" }
      ]
    },
    visits: [
      { date: "2024-08-14", reason: "Wound dressing", doctor: "Dr. Sarah Moyo", notes: "Deep laceration dressed, tetanus given", prescribed: ["Tetanus toxoid (administered)", "Flucloxacillin 500mg four times daily — 5 days", "Paracetamol 1g as needed"] },
      { date: "2024-12-01", reason: "Mental health review", doctor: "Dr. Sarah Moyo", notes: "Anxiety improving on Sertraline", prescribed: ["Sertraline 50mg daily (continued)"] },
      { date: "2025-03-10", reason: "Follow-up", doctor: "Dr. Sarah Moyo", notes: "Doing well, continue medication 6 months", prescribed: ["Sertraline 50mg daily (continued)"] }
    ],
    documents: [{ name: "Mental Health Assessment — Aug 2024", date: "2024-08-14", type: "Psychiatric Report" }]
  }
];

/* ---------------- DUMMY DATA: APPOINTMENTS ---------------- */
const TODAY = "2026-07-15"; // reference "today" for the demo
const appointments = [
  { id: "APT-101", patientId: "GFC-0001", patient: "Tendai Moyo",    date: "2026-07-15", time: "08:30", reason: "Hypertension review",   doctor: "Dr. Sarah Moyo",     status: "Confirmed" },
  { id: "APT-102", patientId: "GFC-0002", patient: "Rudo Chikwanda", date: "2026-07-15", time: "09:15", reason: "Diabetes check",        doctor: "Dr. Sarah Moyo",     status: "Confirmed" },
  { id: "APT-103", patientId: "GFC-0004", patient: "Chipo Sithole",  date: "2026-07-15", time: "10:00", reason: "Child immunisation",    doctor: "Dr. James Chikwanda", status: "Pending" },
  { id: "APT-104", patientId: "GFC-0006", patient: "Nyasha Kambarami",date: "2026-07-16", time: "11:00", reason: "ANC visit",             doctor: "Dr. Ruth Ndlovu",    status: "Confirmed" },
  { id: "APT-105", patientId: "GFC-0008", patient: "Simbai Mhuru",   date: "2026-07-16", time: "14:30", reason: "Asthma review",         doctor: "Dr. James Chikwanda", status: "Pending" },
  { id: "APT-106", patientId: "GFC-0003", patient: "Farai Ndlovu",   date: "2026-07-17", time: "08:45", reason: "BP follow-up",          doctor: "Dr. Sarah Moyo",     status: "Confirmed" },
  { id: "APT-107", patientId: "GFC-0010", patient: "Prosper Chikomba",date:"2026-07-17", time: "10:30", reason: "Mental health review",  doctor: "Dr. Sarah Moyo",     status: "Confirmed" },
  { id: "APT-108", patientId: "GFC-0009", patient: "Tatenda Zvobgo", date: "2026-07-18", time: "09:00", reason: "Screening results",     doctor: "Dr. Ruth Ndlovu",    status: "Pending" },
  { id: "APT-109", patientId: "GFC-0007", patient: "Brian Mutasa",   date: "2026-07-19", time: "13:00", reason: "Bloods follow-up",      doctor: "Dr. Sarah Moyo",     status: "Confirmed" },
  { id: "APT-110", patientId: "GFC-0001", patient: "Tendai Moyo",    date: "2026-07-21", time: "08:30", reason: "Repeat prescription",   doctor: "Dr. Sarah Moyo",     status: "Pending" },
  { id: "APT-111", patientId: "GFC-0002", patient: "Rudo Chikwanda", date: "2026-07-22", time: "15:00", reason: "Lipid profile",         doctor: "Dr. Sarah Moyo",     status: "Confirmed" }
];

/* ============================================================
   AUTH
   ============================================================ */
function requireAuth() {
  if (sessionStorage.getItem('gfc_auth') !== 'true') {
    location.href = 'login.html';
  }
}
function logout() {
  sessionStorage.removeItem('gfc_auth');
  sessionStorage.removeItem('gfc_user');
  location.href = 'login.html';
}

/* ============================================================
   PATIENT STORE (merges dummy + session-added patients)
   ============================================================ */
function getAddedPatients() {
  try { return JSON.parse(sessionStorage.getItem('gfc_added') || '[]'); }
  catch { return []; }
}
// Edits are stored as per-id override patches so both dummy and added
// patients can be updated without mutating the base data.
function getEdits() {
  try { return JSON.parse(sessionStorage.getItem('gfc_edits') || '{}'); }
  catch { return {}; }
}
function saveEdit(id, patch) {
  const edits = getEdits();
  edits[id] = { ...(edits[id] || {}), ...patch };
  sessionStorage.setItem('gfc_edits', JSON.stringify(edits));
}
function getAllPatients() {
  const edits = getEdits();
  return [...patients, ...getAddedPatients()].map(p =>
    edits[p.id] ? { ...p, ...edits[p.id] } : p);
}
function findPatient(id) {
  return getAllPatients().find(p => p.id === id);
}
function nextPatientId() {
  const all = getAllPatients();
  const max = all.reduce((m, p) => {
    const n = parseInt((p.id || '').replace('GFC-', ''), 10);
    return isNaN(n) ? m : Math.max(m, n);
  }, 0);
  return 'GFC-' + String(max + 1).padStart(4, '0');
}

/* ============================================================
   HELPERS
   ============================================================ */
function calcAge(dob) {
  const b = new Date(dob), t = new Date(TODAY);
  let age = t.getFullYear() - b.getFullYear();
  const m = t.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && t.getDate() < b.getDate())) age--;
  return age;
}
function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}
function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
function fmtShort(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Map any status text to a colour token
function statusClass(status) {
  const s = (status || '').toLowerCase();
  if (['normal', 'given', 'active'].includes(s)) return 'ok';
  if (['elevated', 'borderline', 'pre-diabetic', 'overweight', 'pending', 'due', 'new'].includes(s)) return 'warn';
  if (['high', 'low', 'fever', 'obese', 'critical', 'hypothermia', 'underweight', 'inactive'].includes(s)) return 'bad';
  if (['confirmed'].includes(s)) return 'info';
  return 'muted';
}

/* ============================================================
   AUTO-STATUS CALCULATION FROM RAW VALUES
   (never trust hardcoded status — recompute)
   ============================================================ */
function bpStatus(sys, dia) {
  if (sys >= 140 || dia >= 90) return 'High';
  if (sys >= 130 || dia >= 80) return 'High';       // Stage 1
  if (sys >= 120) return 'Elevated';
  return 'Normal';
}
function glucoseStatus(v) {
  if (v >= 7.0) return 'High';
  if (v >= 5.6) return 'Pre-diabetic';
  if (v < 3.9) return 'Low';
  return 'Normal';
}
function hrStatus(v) {
  if (v > 100) return 'Elevated';
  if (v < 60) return 'Low';
  return 'Normal';
}
function cholStatus(total) {
  if (total > 6.2) return 'High';
  if (total >= 5.0) return 'Borderline';
  return 'Normal';
}
function bmiStatus(bmi) {
  if (bmi >= 30) return 'Obese';
  if (bmi >= 25) return 'Overweight';
  if (bmi < 18.5) return 'Underweight';
  return 'Normal';
}
function tempStatus(v) {
  if (v > 37.3) return 'Fever';
  if (v < 36.1) return 'Low';
  return 'Normal';
}
function spo2Status(v) {
  if (v < 90) return 'Critical';
  if (v < 95) return 'Low';
  return 'Normal';
}

/* ============================================================
   TOAST
   ============================================================ */
function toast(msg, type = 'success') {
  let wrap = document.getElementById('toast-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'toast-wrap';
    wrap.className = 'toast-wrap';
    document.body.appendChild(wrap);
  }
  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>'
  };
  const t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.innerHTML = `<span class="toast-ico">${icons[type] || icons.success}</span><span>${esc(msg)}</span>`;
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 300);
  }, 3200);
}

/* ============================================================
   SIDEBAR
   ============================================================ */
function renderSidebar(active) {
  const user = sessionStorage.getItem('gfc_user') || 'Dr. Admin';
  const items = [
    { id: 'dashboard',    label: 'Dashboard',   href: 'dashboard.html',    icon: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>' },
    { id: 'patients',     label: 'Patients',     href: 'patients.html',     icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    { id: 'appointments', label: 'Appointments', href: 'appointments.html', icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>' },
    { id: 'add-patient',  label: 'Add Patient',  href: 'add-patient.html',  icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>' },
    { id: 'settings',     label: 'Settings',     href: '#',                 icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>' }
  ];
  const nav = items.map(i => `
    <a href="${i.href}" class="side-link${i.id === active ? ' active' : ''}"${i.id === 'settings' ? ' data-settings="1"' : ''}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${i.icon}</svg>
      <span>${i.label}</span>
    </a>`).join('');

  return `
  <button class="side-toggle" id="side-toggle" aria-label="Menu">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
  </button>
  <div class="side-overlay" id="side-overlay"></div>
  <aside class="sidebar" id="sidebar">
    <div class="side-brand">
      <span class="side-logo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2z"/></svg></span>
      <div><b>Medi-Care <span class="demo-pill">DEMO</span></b><small>Admin Panel</small></div>
    </div>
    <nav class="side-nav">${nav}</nav>
    <div class="side-foot">
      <div class="side-user">
        <span class="side-av">DA</span>
        <div><b>${esc(user)}</b><small>Administrator</small></div>
      </div>
      <button class="side-logout" id="logout-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>
        Log out
      </button>
    </div>
  </aside>`;
}

function initShell(active) {
  requireAuth();
  const mount = document.getElementById('shell');
  if (mount) mount.innerHTML = renderSidebar(active);

  // Dismissible demo banner at the top of the main content
  if (sessionStorage.getItem('demo_dismissed') !== 'true') {
    const main = document.querySelector('.main');
    if (main) {
      const bar = document.createElement('div');
      bar.className = 'demo-bar-inline';
      bar.innerHTML = `<span>👋 <b>Demo</b> — a sample of the Medi-Care clinic management system. All patient data is fictional.</span>` +
        `<button class="demo-close" aria-label="Dismiss demo banner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>`;
      main.prepend(bar);
      bar.querySelector('.demo-close').addEventListener('click', () => {
        bar.remove();
        try { sessionStorage.setItem('demo_dismissed', 'true'); } catch (e) {}
      });
    }
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);

  const toggle = document.getElementById('side-toggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('side-overlay');
  const close = () => { sidebar.classList.remove('open'); overlay.classList.remove('show'); };
  if (toggle) toggle.addEventListener('click', () => { sidebar.classList.toggle('open'); overlay.classList.toggle('show'); });
  if (overlay) overlay.addEventListener('click', close);

  document.querySelectorAll('[data-settings]').forEach(a =>
    a.addEventListener('click', e => { e.preventDefault(); toast('Settings — coming soon', 'info'); }));
}

/* Format today's date for headers */
function todayLong() {
  return new Date(TODAY).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
