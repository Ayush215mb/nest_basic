//can use this for better validation
// import { IsBoolean, IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  name: string;
  email: string;
  role: 'INTERN' | 'ADMIN' | 'ENGINEER';
}
