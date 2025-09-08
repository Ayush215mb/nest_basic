import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create.user';
import { UpdateUserDto } from './dto/update.user';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'ayush Yadav',
      email: 'ayush1@gmail.com',
      role: 'INTERN',
    },
    {
      id: 2,
      name: 'ayush Yadav 2',
      email: 'ayush2@gmail.com',
      role: 'INTERN',
    },
    {
      id: 3,
      name: 'ayush Yadav 3',
      email: 'ayush3@gmail.com',
      role: 'ADMIN',
    },
    {
      id: 4,
      name: 'ayush Yadav 4',
      email: 'ayush4@gmail.com',
      role: 'ADMIN',
    },
    {
      id: 5,
      name: 'ayush Yadav 5',
      email: 'ayush5@gmail.com',
      role: 'INTERN',
    },
  ];
  constructor(private readonly db: DatabaseService) {}

  findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    if (role) {
      const rolesArray = this.users.filter((user) => user.role === role);
      if (rolesArray.length === 0)
        throw new NotFoundException('User role not found');
      return rolesArray;
    }

    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async create(user: CreateUserDto) {
    const userByHighestId = [...this.users].sort((a, b) => b.id - a.id);

    const newUser = {
      id: userByHighestId[0].id + 1,
      ...user,
    };

    await this.db.prisma.employee.create({ data: user });
    return newUser;
  }

  update(id: number, updatedUser: UpdateUserDto) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updatedUser };
      }
      return user;
    });

    return this.findOne(id);
  }

  delete(id: number) {
    const removedUser = this.findOne(id);

    this.users = this.users.filter((user) => user.id !== id);

    return removedUser;
  }
}
