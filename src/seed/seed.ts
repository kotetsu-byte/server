import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';

async function seedUsers() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const dataSource = app.get(DataSource)
    const repo = dataSource.getRepository(User);

    await repo.save(
        [
            {
                name: 'Иван',
                username: 'Ivan',
                password: await bcrypt.hash('ivan123', 10),
                role: 'admin',
            },
            {
                name: 'Диана',
                username: 'Diana',
                password: await bcrypt.hash('diana123', 10),
                role: 'admin',
            }
        ]
    );
}

seedUsers();