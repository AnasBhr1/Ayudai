const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo agent user
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const agent = await prisma.user.upsert({
    where: { email: 'agent@ayudai.com' },
    update: {},
    create: {
      email: 'agent@ayudai.com',
      password: hashedPassword,
      name: 'Demo Agent',
      role: 'agent'
    }
  });

  console.log('✅ Created demo agent:', agent.email);

  // Create sample requests
  const sampleRequests = [
    {
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+1 (555) 123-4567',
      deviceType: 'TV',
      issueDescription: 'TV turns on but no picture appears. Sound works fine.',
      priority: 'high',
      status: 'pending'
    },
    {
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.j@email.com',
      customerPhone: '+1 (555) 987-6543',
      deviceType: 'Washing Machine',
      issueDescription: 'Machine makes loud noise during spin cycle.',
      priority: 'medium',
      status: 'in_progress'
    },
    {
      customerName: 'Mike Davis',
      customerEmail: 'mike.davis@email.com',
      customerPhone: '+1 (555) 456-7890',
      deviceType: 'Refrigerator',
      issueDescription: 'Fridge is not cooling properly. Temperature seems inconsistent.',
      priority: 'high',
      status: 'pending'
    },
    {
      customerName: 'Emily Brown',
      customerEmail: 'emily.brown@email.com',
      customerPhone: '+1 (555) 321-0987',
      deviceType: 'Microwave',
      issueDescription: 'Microwave stopped heating food but still runs.',
      priority: 'medium',
      status: 'resolved'
    }
  ];

  for (const requestData of sampleRequests) {
    const request = await prisma.request.create({
      data: requestData
    });
    console.log('✅ Created sample request:', request.id);
  }

  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });