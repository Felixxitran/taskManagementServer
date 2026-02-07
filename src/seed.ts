import bcrypt from 'bcryptjs';
import prisma from './lib/prisma';

const main = async () => {
  try {
    console.log('Starting database seed...');

    const hashedPassword = await bcrypt.hash('password123', 12);

    const demoUser = await prisma.user.upsert({
      where: { email: 'demo@staccio.app' },
      update: {},
      create: {
        email: 'demo@staccio.app',
        name: 'Demo User',
        password: hashedPassword,
      },
    });

    console.log(`Created/verified demo user: ${demoUser.email}`);

    const project1 = await prisma.project.create({
      data: {
        title: 'Website Redesign',
        description: 'Complete redesign of the company website with modern UI/UX',
        userId: demoUser.id,
      },
    });

    const project2 = await prisma.project.create({
      data: {
        title: 'Mobile App Development',
        description: 'Native iOS and Android mobile application',
        userId: demoUser.id,
      },
    });

    console.log(`Created projects: ${project1.title}, ${project2.title}`);

    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    await prisma.task.createMany({
      data: [
        {
          title: 'Design homepage mockups',
          description: 'Create high-fidelity mockups for the new homepage layout',
          status: 'done',
          priority: 'high',
          dueDate: tomorrow,
          projectId: project1.id,
        },
        {
          title: 'Implement responsive design',
          description: 'Ensure website works well on all device sizes',
          status: 'in_progress',
          priority: 'high',
          dueDate: nextWeek,
          projectId: project1.id,
        },
        {
          title: 'Set up database schema',
          description: 'Design and implement the database structure',
          status: 'done',
          priority: 'high',
          dueDate: tomorrow,
          projectId: project1.id,
        },
        {
          title: 'Conduct user testing',
          description: 'Test the new design with real users',
          status: 'todo',
          priority: 'medium',
          dueDate: nextWeek,
          projectId: project1.id,
        },
        {
          title: 'Set up development environment',
          description: 'Configure iOS and Android development tools',
          status: 'done',
          priority: 'high',
          dueDate: tomorrow,
          projectId: project2.id,
        },
        {
          title: 'Create authentication system',
          description: 'Implement user login and registration',
          status: 'in_progress',
          priority: 'high',
          dueDate: nextWeek,
          projectId: project2.id,
        },
        {
          title: 'Design app UI components',
          description: 'Create reusable UI component library',
          status: 'in_progress',
          priority: 'medium',
          dueDate: nextWeek,
          projectId: project2.id,
        },
        {
          title: 'Beta testing and bug fixes',
          description: 'Conduct beta testing and fix identified issues',
          status: 'todo',
          priority: 'medium',
          projectId: project2.id,
        },
      ],
    });

    console.log('Created 8 tasks across 2 projects');
    console.log('Database seed completed successfully!');
  } catch (error) {
    console.error('Error during database seed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

main();
