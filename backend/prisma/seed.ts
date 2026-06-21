import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('[seed]: Starting database seeding...');

  // Librarian configuration
  const email = 'librarian@library.com';
  const name = 'Default Librarian';
  const defaultPassword = 'Librarian123!';

  // Check if librarian already exists
  const existingLibrarian = await prisma.user.findUnique({
    where: { email }
  });

  if (existingLibrarian) {
    console.log(`[seed]: Librarian user with email ${email} already exists. Skipping.`);
  } else {
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(defaultPassword, salt);

    // Create librarian
    const librarian = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: 'librarian'
      }
    });

    console.log(`[seed]: Seeding complete. Pre-seeded Librarian:`);
    console.log(`  - Name: ${librarian.name}`);
    console.log(`  - Email: ${librarian.email}`);
    console.log(`  - Role: ${librarian.role}`);
    console.log(`  - Default Password: ${defaultPassword}`);
  }
}

main()
  .catch((e) => {
    console.error('[seed]: Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
