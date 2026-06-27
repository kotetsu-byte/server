import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './entities/notification.entity';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private notificationRepository: Repository<Notification>,
    @InjectRepository(User)
    private userRepository: Repository<User>
  ) {}

  async create(createNotificationDto: CreateNotificationDto) {
    const admins = await this.userRepository.find({where: {role:'admin'}, select: {id: true}});
    admins.forEach(admin => {
      const notification = this.notificationRepository.create({
        managerId: admin.id,
        type: createNotificationDto.type,
        text: createNotificationDto.text,
        createdAt: createNotificationDto.createdAt
      });
      this.notificationRepository.save(notification);
    });
  }

  async findAllByManagerId(managerId: number) {
    return await this.notificationRepository.find({where: {managerId}});
  }

  async findById(id: number) {
    const notification = await this.notificationRepository.findOne({where: {id}});
    if(!notification) {
      throw new NotFoundException(`Notification ${id} not found`);
    }

    return notification;
  }

  async remove(id: number) {
    const notification = await this.findById(id);

    await this.notificationRepository.remove(notification);

    return {
      message: 'Notification deleted successfully'
    }
  }

  async clear(managerId: number) {
    const notifications = await this.notificationRepository.find({where: {managerId}});

    notifications.forEach(elem => {
      this.notificationRepository.remove(elem);
    });

    return {
      message: 'All notifications cleared'
    }
  }
}
