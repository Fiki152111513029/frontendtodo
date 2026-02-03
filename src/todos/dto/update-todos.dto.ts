import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TodoStatus } from '../entity/todos.entity';

export class UpdateTodoDto {
  @IsEnum(TodoStatus)
  status: TodoStatus;

  @IsOptional()
  @IsString()
  problem_desc?: string;
}
