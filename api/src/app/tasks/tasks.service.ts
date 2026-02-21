import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { ForbiddenException, NotFoundException } from '@nestjs/common';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async create(taskData: Partial<Task>) {
    const task = this.tasksRepository.create(taskData);
    return this.tasksRepository.save(task);
  }

  async findAll(user: any) {
    // OWNER or ADMIN → organization hierarchy access
    if (user.role === 'Owner' || user.role === 'Admin') {
      // Parent org = 1 (Company)
      if (user.organizationId === 1) {
        // parent sees child org tasks also
        return this.tasksRepository.find({
          where: [{ organizationId: 1 }, { organizationId: 2 }],
        });
      }

      // other org users see only their org
      return this.tasksRepository.find({
        where: { organizationId: user.organizationId },
      });
    }

    // Viewer sees only own tasks
    return this.tasksRepository.find({
      where: { ownerId: user.sub },
    });
  }

  async update(id: number, updateData: any, user: any) {
    const task = await this.tasksRepository.findOne({ where: { id } });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // OWNER can update anything
    if (user.role === 'Owner') {
      Object.assign(task, updateData);
      return this.tasksRepository.save(task);
    }

    // ADMIN can update org tasks
    if (user.role === 'Admin' && task.organizationId === user.organizationId) {
      Object.assign(task, updateData);
      return this.tasksRepository.save(task);
    }

    // VIEWER can update only own task
    if (user.role === 'Viewer' && task.ownerId === user.sub) {
      Object.assign(task, updateData);
      return this.tasksRepository.save(task);
    }

    throw new ForbiddenException('Forbidden');
  }

  async delete(id: number, user: any) {
    const task = await this.tasksRepository.findOne({ where: { id } });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    if (user.role !== 'Owner') {
      throw new ForbiddenException('Only Owner can delete tasks');
    }

    return this.tasksRepository.delete(id);
  }
}
