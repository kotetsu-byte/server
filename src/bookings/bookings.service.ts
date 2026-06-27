import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { LessThan, MoreThan, Not, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingRepository: Repository<Booking>,
  ) {}

  async create(createBookingDto: CreateBookingDto) {
    const conflict = await this.bookingRepository.findOne({
      where: {
        resourceId: createBookingDto.resourceId,
        start: LessThan(new Date(createBookingDto.end)),
        end: MoreThan(new Date(createBookingDto.start)),
      },
    });

    if(conflict){
      throw new BadRequestException(
        'Ресурс уже забронирован на выбранное время'
      )
    }

    const booking = this.bookingRepository.create(createBookingDto);
    return await this.bookingRepository.save(booking);
  }

  async findAll() {
    return await this.bookingRepository.find();
  }

  async findById(id: number) {
    const booking = await this.bookingRepository.findOne({where: {id}});
    if(!booking) {
      throw new NotFoundException(`Бронирование ${id} не найдено`)
    }

    return booking;
  }

  async findAllByUserId(userId: number) {
    const bookings = await this.bookingRepository.find({where: {userId}});
    if(!bookings) {
      throw new NotFoundException(`Бронирования пользователя ${userId} не найдены`);
    }

    return bookings;
  }

  async update(id: number, updateBookingDto: UpdateBookingDto) {
    const booking = await this.findById(id);

    const start = new Date(updateBookingDto.start ?? booking.start);
    const end = new Date(updateBookingDto.end ?? booking.end);

    const resourceId = updateBookingDto.resourceId ?? booking.resourceId;

    const conflict = await this.bookingRepository.findOne({
      where: {
        id: Not(id), // исключаем текущее бронирование
        resourceId: resourceId,
        start: LessThan(end),
        end: MoreThan(start),
      },
    });

    if (conflict) {
      throw new BadRequestException(
        'Ресурс уже забронирован на выбранное время',
      );
    }


    Object.assign(
      booking,
      updateBookingDto
    );

    return await this.bookingRepository.save(booking);
  }

  async remove(id: number) {
    const booking = await this.findById(id);

    await this.bookingRepository.remove(booking);

    return {
      message: 'Бронирование успешно удалено'
    }
  }
}
