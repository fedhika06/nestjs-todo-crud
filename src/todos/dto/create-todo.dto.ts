import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsIn,
  IsDateString,
  MaxLength,
} from 'class-validator';
import { TodoPriority } from '../entities/todo.entity';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @MaxLength(100, { message: 'Title cannot exceed 100 characters' })
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  @IsIn(Object.values(TodoPriority), {
    message: 'Priority must be one of: low, medium, high',
  })
  priority?: TodoPriority;

  @IsDateString(
    {},
    { message: 'dueDate must be a valid date string (YYYY-MM-DD)' },
  )
  @IsOptional()
  dueDate?: string;
}
