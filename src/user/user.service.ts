import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { Role } from './user.types';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async createUser(registerUserDto: RegisterDto & { password: string; role?: string }) {
    try {
      const user = this.userRepo.create({
        fname: registerUserDto.fname,
        lname: registerUserDto.lname,
        email: registerUserDto.email,
        password: registerUserDto.password,
        role: registerUserDto.role || Role.Student,
      });

      return await this.userRepo.save(user);

    } catch (err: any) {
      if (err.code === '23505') {
        throw new ConflictException('Email is already taken.');
      }
      throw err;
    }
  }

  // ✅ NEW METHOD (LOGIN KE LIYE)
  async getUserByEmail(email: string) {
    return await this.userRepo.findOne({
      where: { email },
    });
  }

  async getUserById(id: number) {
    return await this.userRepo.findOne({
      where: { id },
    });
  }
}