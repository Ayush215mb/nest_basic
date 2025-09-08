import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ParseIntPipe, // this transforms numeric string to type number
  ValidationPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create.user';
import { UpdateUserDto } from './dto/update.user';
//  /users
// decorators are predefined functions with prefix @
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
    all the routes we are going to create here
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
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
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
    @Body(ValidationPipe)
    user: CreateUserDto,
  ) {
    return this.usersService.create(user);
  }

  //Patch /users/:id
  @Patch(':id')
  //we will take id as a parameter and the info which we have to update from the body
  Update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe)
    userUpdate: UpdateUserDto,
  ) {
    return this.usersService.update(id, userUpdate);
  }

  @Delete(':id')
  Delete(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.delete(id);
  }
}
