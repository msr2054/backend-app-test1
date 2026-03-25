import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import { LoginDto } from './dto/login.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Role } from 'src/user/user.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async registerUser(registerUserDto: RegisterDto, correlationId?: string) {
    const saltRounds = 10;

    const hash = await bcrypt.hash(registerUserDto.password, saltRounds);

    console.log(`[${correlationId}] 👉 DTO ROLE:`, registerUserDto.role);

    const user = await this.userService.createUser({
      fname: registerUserDto.fname,
      lname: registerUserDto.lname,
      email: registerUserDto.email,
      password: hash,
      role: registerUserDto.role || Role.Student,
    });

    console.log(`[${correlationId}] 👉 SAVED USER ROLE:`, user.role);

    const payload = { sub: user.id, role: user.role };

    console.log(`[${correlationId}] 👉 JWT PAYLOAD:`, payload);

    const token = await this.jwtService.signAsync(payload);

    return { access_token: token };
  }

  // ✅ LOGIN METHOD
  async login(loginDto: LoginDto, correlationId?: string) {

    console.log(`[${correlationId}] Login started`);

    const user = await this.userService.getUserByEmail(loginDto.email);

    if (!user) {
      console.log(`[${correlationId}] User not found`);
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(loginDto.password, user.password);

    if (!isMatch) {
      console.log(`[${correlationId}] Password mismatch`);
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, role: user.role };

    console.log(`[${correlationId}] Token generating`);

    const token = await this.jwtService.signAsync(payload);

    return { access_token: token };
  }
}