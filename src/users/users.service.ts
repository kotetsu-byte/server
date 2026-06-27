import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto/login.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService
  ) {}

  async register(userDto: CreateUserDto) {
    const hash = await bcrypt.hash(userDto.password, 10);

    const user = this.userRepository.create({
      ...userDto,
      password: hash
    });

    return this.userRepository.save(user);
  }

  async login(loginDto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: {username: loginDto.username}
    });

    if(!user) {
      throw new UnauthorizedException('Пользователь не найден');
    }

    const isMatch = await bcrypt.compare(loginDto.password, user.password);

    if(!isMatch) {
      throw new UnauthorizedException('Неверный пароль');
    }

    return {
      access_token: this.jwtService.sign({
        sub: user.id,
        username: user.username,
        role: user.role
      }),
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role
      }
    }
  }

  async findAll() {
    return await this.userRepository.find();
  }

  async findById(id: number) {
    const user = await this.userRepository.findOne({where: {id}});
    if(!user) {
      throw new NotFoundException(`Пользователь ${id} не найден`);
    }

    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findById(id);

    Object.assign(
      user,
      updateUserDto
    );

    return await this.userRepository.save(user);
  }

  async remove(id: number) {
    const user = await this.findById(id);

    await this.userRepository.remove(user);

    return {
      message: 'Пользователь успешно удалён'
    };
  }
}
