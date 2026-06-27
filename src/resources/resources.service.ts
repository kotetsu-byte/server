import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateResourceDto } from './dto/create-resource.dto';
import { UpdateResourceDto } from './dto/update-resource.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Resource } from './entities/resource.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ResourcesService {
  constructor(
    @InjectRepository(Resource)
    private resourceRepository: Repository<Resource>
  ) {}

  async create(createResourceDto: CreateResourceDto) {
    const resource = this.resourceRepository.create(createResourceDto);
    return await this.resourceRepository.save(resource);
  }

  async findAll() {
    return await this.resourceRepository.find();
  }

  async findById(id: number) {
    const resource = await this.resourceRepository.findOne({where: {id}});
    if(!resource) {
      throw new NotFoundException(`Ресурс ${id} не найден`);
    }

    return resource;
  }

  async findAllByUserId(userId: number){
    const resources = await this.resourceRepository.find({where: {managerId: userId}});
    if(!resources) {
      throw new NotFoundException(`Ресурсы пользователя ${userId} не найдены`)
    }

    return resources;
  }
 
  async update(id: number, updateResourceDto: UpdateResourceDto) {
    const resource = await this.findById(id);

    Object.assign(
      resource,
      updateResourceDto
    );

    return await this.resourceRepository.save(resource);
  }

  async remove(id: number) {
    const resource = await this.findById(id);

    await this.resourceRepository.remove(resource);

    return {
      message: 'Ресурс успешно удалён'
    }
  }
}
