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

  async registerUser(registerUserDto: RegisterDto) {
    const saltRounds = 10;

    const hash = await bcrypt.hash(registerUserDto.password, saltRounds);

    console.log('👉 DTO ROLE:', registerUserDto.role);

    const user = await this.userService.createUser({
      fname: registerUserDto.fname,
      lname: registerUserDto.lname,
      email: registerUserDto.email,
      password: hash,
      role: registerUserDto.role || Role.Student,
    });

    console.log('👉 SAVED USER ROLE:', user.role);

    const payload = { sub: user.id, role: user.role };

    console.log('👉 JWT PAYLOAD:', payload);

    const token = await this.jwtService.signAsync(payload);

    return { access_token: token };
  }

  // ✅ LOGIN METHOD
  async login(loginDto: LoginDto) {

    const user = await this.userService.getUserByEmail(loginDto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(loginDto.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, role: user.role };

    const token = await this.jwtService.signAsync(payload);

    return { access_token: token };
  }
}