import { Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
// /auth
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // /auth/signup with post request
  @Post('signup')
  signup() {
    return this.authService.signup();
  }

  //  /auth/signin with post request
  @Post('signin')
  signin() {
    return this.authService.signin();
  }
}
