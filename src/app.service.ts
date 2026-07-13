import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Todo API is running. Try GET /api/v1/todos';
  }
}
