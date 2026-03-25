import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @Post('register')
  async register(@Body() registerUserDto: RegisterDto, @Request() req) {
    const correlationId = req.correlationId;

    console.log(`[${correlationId}] Register API hit`);

    return await this.authService.registerUser(
      registerUserDto,
      correlationId,
    );
  }

  // ✅ LOGIN API
  @Post('login')
  async login(@Body() loginDto: LoginDto, @Request() req) {
    const correlationId = req.correlationId;

    console.log(`[${correlationId}] Login API hit`);

    return await this.authService.login(loginDto, correlationId);
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  async getProfile(@Request() req) {
    const correlationId = req.correlationId;

    console.log(`[${correlationId}] Profile API hit`);

    const userId = req.user.sub;

    const user = await this.userService.getUserById(Number(userId));

    return {
      id: user?.id,
      fname: user?.fname,
      lname: user?.lname,
      email: user?.email,
    };
  }
}