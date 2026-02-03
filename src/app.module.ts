import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodosModule } from './todos/todos.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'postgres',
      port: 5432,
      username: 'postgres',
      password: 'fiki1234',
      database: 'test',
      autoLoadEntities: true,
      synchronize: true, // dev only
    }),
    TodosModule,
  ],
})
export class AppModule {}
