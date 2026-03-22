import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const imageMap: Record<string, string> = {
  'Ibuprofen 400mg': '/uploads/medicines/Ibuprofen.jpg',
  'Metformin 500mg': '/uploads/medicines/Metformin.jpg',
  'Montelukast 10mg': '/uploads/medicines/Montelukast.jpg',
  'Multivitamin Tablets': '/uploads/medicines/Multivitamin.jpg',
  'Omeprazole 20mg': '/uploads/medicines/Omeprazole.jpg',
  'Pantoprazole 40mg': '/uploads/medicines/Pantoprazole.jpg',
  'Paracetamol 500mg': '/uploads/medicines/Paracetamol.jpg',
  'Vitamin D3 60000 IU': '/uploads/medicines/Vitamin D3.jpg',
  'Amoxicillin 500mg': '/uploads/medicines/Amoxicillin.jpg',
  'Cetirizine 10mg': '/uploads/medicines/Cetirizine.jpg',
  'Aspirin 75mg': '/uploads/medicines/Aspirin.jpg',
  'Azithromycin 500mg': '/uploads/medicines/Azithromycin.jpg'
};

async function main() {
  const medicines = await prisma.medicine.findMany();
  for (const m of medicines) {
    if (imageMap[m.name]) {
      await prisma.medicine.update({
        where: { id: m.id },
        data: { imageUrl: imageMap[m.name] }
      });
      console.log(`Updated ${m.name} to point to local uploaded image.`);
    }
  }
}

main().catch(console.error).finally(() => prisma.$disconnect());
