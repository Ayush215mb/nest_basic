import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';

//  /users
// decorators are predefined functions with prefix @
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * all the routes we are going to create here
    GET  /users
    GET  /users/:id
    POST /users
    PATCH  /users/:id
    DELETE /users/:id
    */

  // GET  /users or /users/?role=value
  @Get()
  findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    return this.usersService.findAll(role);
  }

  // /users/interns
  //just an example, not going to create any provider for it
  @Get('interns')
  findAllInterns() {
    return [];
  }
  // GET  /users/:id
  @Get(':id')
  // we need the id as a parameter so we use @param
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }
  /**
   the order how we define the routes are important
   if we define the /user/interns route after the /users/:id route then the word "intern" will be considered as an id 
   so we should put all the static routes in the begining
   */

  //Post /users
  @Post()
  //we need the data from the body so we @body
  create(
    @Body()
    user: {
      name: string;
      email: string;
      role: 'INTERN' | 'ENGINEER' | 'ADMIN';
    },
  ) {
    return this.usersService.create(user);
  }

  //Patch /users/:id
  @Patch(':id')
  //we will take id as a parameter and the info which we have to update from the body
  Update(
    @Param('id') id: string,
    @Body()
    userUpdate: {
      name?: string;
      email?: string;
      role?: 'INTERN' | 'ENGINEER' | 'ADMIN';
    },
  ) {
    return this.usersService.update(+id, userUpdate);
  }

  @Delete(':id')
  Delete(@Param('id') id: string) {
    return this.usersService.delete(+id);
  }
}
