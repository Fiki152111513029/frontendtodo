import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Todo } from './entity/todos.entity';
import { CreateTodoDto } from './dto/create-todos.dto';
import { UpdateTodoDto } from './dto/update-todos.dto';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepo: Repository<Todo>,
  ) {}

  findAll(search?: string) {
    return this.todoRepo.find({
      where: search ? { title: ILike(`%${search}%`) } : {},
      order: { created_at: 'DESC' },
    });
  }

  create(dto: CreateTodoDto) {
    const todo = this.todoRepo.create(dto);
    return this.todoRepo.save(todo);
  }

  async update(id: number, dto: UpdateTodoDto) {
    const todo = await this.todoRepo.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    todo.status = dto.status;

    if (dto.status === 'problem') {
      todo.problem_desc = dto.problem_desc ?? null;
    } else {
      todo.problem_desc = null;
    }

    return this.todoRepo.save(todo);
  }
}
