function showDisclaimer() {
    alert("Disclaimer: This website is for helping purpose only. PLease consult a doctor before taking any medicine. Developer is not responsible for any harm caused by the use of this website.");
}

function showAbout() {
    alert("About Garib Health 2026: This website is dedicated to helping people find information about medicines and health-related topics.");
}
function showContact() {
    alert("Don't hesitate to contact us if you have any questions or feedback.");
}
function showFeedback() {
    alert("This is the feedback section. We provide a genuine and honest feedback.");
}
const diseaseData = {
  'diabetes': ['Metformin', 'Glibenclamide', 'Insulin', 'Pioglitazone', 'Linagliptin'],
  'hypertension': ['Amlodipine', 'Enalapril', 'Losartan', 'Metoprolol', 'Hydrochlorothiazide'],
  'cold-flu': ['Paracetamol', 'Ibuprofen', 'Aspirin', 'Cough Syrup', 'Cetirizine'],
  'fever': ['Paracetamol', 'Ibuprofen', 'Aspirin', 'Nimesulide', 'Diclofenac'],
  'vomiting': ['Ondansetron', 'Metoclopramide', 'Domperidone', 'Prochlorperazine', 'Ginger Supplement'],
  'leg-pain': ['Ibuprofen', 'Diclofenac', 'Naproxen', 'Muscle Relaxant (Cyclobenzaprine)', 'Paracetamol', 'Aspirin'],
  'headache': ['Ibuprofen', 'Paracetamol', 'Aspirin', 'Sumatriptan', 'Ergotamine'],
  'heartburn': ['Omeprazole', 'Ranitidine', 'Antacid (Calcium Carbonate)', 'Famotidine', 'Lansoprazole'],
  'arthritis': ['Ibuprofen', 'Naproxen', 'Diclofenac', 'Methotrexate', 'Prednisolone'],
  'insomnia': ['Melatonin', 'Alprazolam', 'Zolpidem', 'Amitriptyline', 'Valerian Root']
};

function updateMedicines() {
  const disease = document.getElementById('disease-select').value;
  const medicineList = document.getElementById('medicine-list');
  medicineList.innerHTML = '';
  
  if (disease && diseaseData[disease]) {
    diseaseData[disease].forEach(medicine => {
      const li = document.createElement('li');
      li.textContent = '💊 ' + medicine;
      li.style.padding = '5px';
      medicineList.appendChild(li);
    });
  } else {
    const li = document.createElement('li');
    li.textContent = 'Select a disease above to see available medicines';
    li.style.fontStyle = 'italic';
    medicineList.appendChild(li);
  }
}

function resetSelection() {
  // clear dropdown and medicine list
  const diseaseSelect = document.getElementById('disease-select');
  diseaseSelect.value = '';
  const medicineList = document.getElementById('medicine-list');
  medicineList.innerHTML = '';
  const li = document.createElement('li');
  li.textContent = 'Select a disease above to see available medicines';
  li.style.fontStyle = 'italic';
  medicineList.appendChild(li);
}

const carData = {
    'Toyota': ['Camry', 'Corolla', 'RAV4'],
    'Nissan': ['Altima', 'Sentra', 'Murano']
  };
  function updateModels() {
    const brand = document.getElementById('car-brand').value;
    const modelSelect = document.getElementById('car-model');
    modelSelect.innerHTML = '<option value="">Select Model</option>';
    if (brand && carData[brand]) {
      carData[brand].forEach(model => {
        const option = document.createElement('option');
        option.value = model.toLowerCase();
        option.textContent = model;
        modelSelect.appendChild(option);
      });
    }
  }
