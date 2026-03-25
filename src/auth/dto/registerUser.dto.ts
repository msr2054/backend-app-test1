import { IsEmail, IsString, MinLength, IsOptional, IsIn } from 'class-validator';
import { Role } from 'src/user/user.types';

export class RegisterDto {

  @IsString()
  fname: string;

  @IsString()
  lname: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsIn([Role.Student, Role.Admin]) // ✅ only allow valid roles
  role?: string;
}