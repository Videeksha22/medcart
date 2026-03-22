import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding the database with new medicines...');

  const medicines = [
    // Original 8
    {
      name: 'Ibuprofen 400mg',
      description: 'Anti-inflammatory painkiller for joint pain, arthritis, and menstrual cramps.',
      category: 'Pain Relief',
      price: 40.00,
      manufacturer: 'Cipla Ltd',
      requiresPrescription: false,
      stock: 150,
      dosage: 'As directed'
    },
    {
      name: 'Metformin 500mg',
      description: 'Oral diabetes medicine that helps control blood sugar levels in Type 2 diabetes.',
      category: 'Diabetes',
      price: 45.00,
      manufacturer: 'USV Ltd',
      requiresPrescription: true,
      stock: 100,
      dosage: '1 pill daily'
    },
    {
      name: 'Montelukast 10mg',
      description: 'Leukotriene receptor antagonist for asthma prevention and allergic rhinitis.',
      category: 'Respiratory',
      price: 75.00,
      manufacturer: 'Sun Pharma',
      requiresPrescription: true,
      stock: 120,
      dosage: '1 pill at night'
    },
    {
      name: 'Multivitamin Tablets',
      description: 'Complete daily multivitamin with essential minerals for overall health and energy.',
      category: 'Vitamins',
      price: 150.00,
      manufacturer: 'Abbott India',
      requiresPrescription: false,
      stock: 250,
      dosage: '1 tablet daily'
    },
    {
      name: 'Omeprazole 20mg',
      description: 'Proton pump inhibitor for acid reflux, heartburn, and stomach ulcers.',
      category: 'Digestive Health',
      price: 65.00,
      manufacturer: 'Lupin Ltd',
      requiresPrescription: false,
      stock: 180,
      dosage: '1 pill before breakfast'
    },
    {
      name: 'Pantoprazole 40mg',
      description: 'Reduces stomach acid production. Used for GERD and peptic ulcers.',
      category: 'Digestive Health',
      price: 55.00,
      manufacturer: 'Torrent Pharma',
      requiresPrescription: false,
      stock: 140,
      dosage: '1 pill daily'
    },
    {
      name: 'Paracetamol 500mg',
      description: 'Effective pain reliever and fever reducer. Suitable for headaches, muscle pain, and cold symptoms.',
      category: 'Pain Relief',
      price: 25.00,
      manufacturer: 'Cipla Ltd',
      requiresPrescription: false,
      stock: 300,
      dosage: 'As needed'
    },
    {
      name: 'Vitamin D3 60000 IU',
      description: 'Weekly supplement for Vitamin D deficiency. Supports bone health and immunity.',
      category: 'Vitamins',
      price: 30.00,
      manufacturer: 'Mankind Pharma',
      requiresPrescription: false,
      stock: 100,
      dosage: '1 capsule weekly'
    },
    // New 4 additional medicines
    {
      name: 'Amoxicillin 500mg',
      description: 'Penicillin antibiotic used to treat various bacterial infections.',
      category: 'Antibiotics',
      price: 85.00,
      manufacturer: 'GlaxoSmithKline',
      requiresPrescription: true,
      stock: 200,
      dosage: '1 pill every 8 hours'
    },
    {
      name: 'Cetirizine 10mg',
      description: 'Antihistamine used for allergy relief, sneezing, and runny nose.',
      category: 'Allergy',
      price: 20.00,
      manufacturer: 'Zydus Cadila',
      requiresPrescription: false,
      stock: 400,
      dosage: '1 pill daily'
    },
    {
      name: 'Aspirin 75mg',
      description: 'Low-dose aspirin used as a blood thinner to prevent heart attacks.',
      category: 'Cardiac Care',
      price: 15.00,
      manufacturer: 'Bayer',
      requiresPrescription: true,
      stock: 300,
      dosage: '1 pill daily'
    },
    {
      name: 'Azithromycin 500mg',
      description: 'Macrolide antibiotic used for respiratory and skin infections.',
      category: 'Antibiotics',
      price: 110.00,
      manufacturer: 'Pfizer',
      requiresPrescription: true,
      stock: 150,
      dosage: '1 pill daily for 3 days'
    }
  ];

  const existingMedicines = await prisma.medicine.findMany();
  const existingNames = new Set(existingMedicines.map(m => m.name));

  let count = 0;
  for (const medicine of medicines) {
    if (!existingNames.has(medicine.name)) {
      await prisma.medicine.create({
        data: medicine,
      });
      count++;
    }
  }
  
  console.log(`Successfully seeded ${count} new medicines!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
