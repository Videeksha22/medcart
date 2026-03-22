import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const imageMap: Record<string, string> = {
  'Ibuprofen 400mg': 'https://images.unsplash.com/photo-1584308666744-24d5e16541f4?auto=format&fit=crop&q=80&w=500',
  'Metformin 500mg': 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&q=80&w=500',
  'Montelukast 10mg': 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&q=80&w=500',
  'Multivitamin Tablets': 'https://images.unsplash.com/photo-1550572017-edb7ee78393e?auto=format&fit=crop&q=80&w=500',
  'Omeprazole 20mg': 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=500',
  'Pantoprazole 40mg': 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=500',
  'Paracetamol 500mg': 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=500',
  'Vitamin D3 60000 IU': 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=500',
  'Amoxicillin 500mg': 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=500',
  'Cetirizine 10mg': 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=500',
  'Aspirin 75mg': 'https://images.unsplash.com/photo-1583946099379-f9c9cb8bc030?auto=format&fit=crop&q=80&w=500',
  'Azithromycin 500mg': 'https://images.unsplash.com/photo-1624445851455-88d447f2023a?auto=format&fit=crop&q=80&w=500'
};

async function main() {
  const medicines = await prisma.medicine.findMany();
  for (const m of medicines) {
    if (imageMap[m.name]) {
      await prisma.medicine.update({
        where: { id: m.id },
        data: { imageUrl: imageMap[m.name] }
      });
      console.log(`Updated ${m.name} with image.`);
    }
  }
}

main().catch(console.error).finally(() => prisma.$disconnect());
