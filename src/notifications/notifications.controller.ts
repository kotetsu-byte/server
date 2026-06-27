import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post()
  create(@Body() createNotificationDto: CreateNotificationDto) {
    return this.notificationsService.create(createNotificationDto);
  }

  @Get('user/:managerId')
  findAll(@Param('managerId') managerId: string) {
    return this.notificationsService.findAllByManagerId(+managerId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.notificationsService.findById(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.notificationsService.remove(+id);
  }

  @Delete('all/:userId')
  clear(@Param('userId') userId: string) {
    return this.notificationsService.clear(+userId);
  }
}