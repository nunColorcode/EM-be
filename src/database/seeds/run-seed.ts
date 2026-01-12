import dataSource from '../data-source';
import { UserSeeder } from './user.seeder';

const runSeed = async () => {
    await dataSource.initialize();

    console.log('Seeding started...');

    const userSeeder = new UserSeeder();
    await userSeeder.run(dataSource);

    console.log('Seeding completed!');

    await dataSource.destroy();
};

runSeed().catch((error) => {
    console.error('Seeding failed:', error);
    process.exit(1);
});
