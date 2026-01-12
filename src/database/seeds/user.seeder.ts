import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Role } from '../../common/enums/role.enum';
import { User } from '../../modules/users/entities/user.entity';

export class UserSeeder {
  async run(dataSource: DataSource): Promise<void> {
    // Note: We are using raw query or repository here. 
    // Since we don't have the User entity file yet, we might need a generic approach 
    // or assume the entity exists. For now, since no entities are found, 
    // I will provide a boilerplate that would work once an entity is created.

    const userRepository = dataSource.getRepository(User);
    const adminUsername = 'admin';
    const adminExists = await userRepository.findOneBy({ username: adminUsername });

    if (!adminExists) {
      console.log('UserSeeder: Creating admin user...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const admin = userRepository.create({
        username: adminUsername,
        password: hashedPassword,
        roles: [Role.ADMIN],
      });
      await userRepository.save(admin);
      console.log('UserSeeder: Admin user created successfully.');
    } else {
      console.log('UserSeeder: Admin user already exists. Skipping.');
    }
  }
}
