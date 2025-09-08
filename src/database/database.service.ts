import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma';

@Injectable()
export class DatabaseService {
  public prisma: PrismaClient;
  constructor() {
    this.prisma = new PrismaClient();
  }
}
