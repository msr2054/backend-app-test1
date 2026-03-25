import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from 'src/user/user.types';
import { ROLES_KEY } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const { user } = context.switchToHttp().getRequest();

    console.log('👉 REQUIRED ROLES:', requiredRoles);
    console.log('👉 USER FROM TOKEN:', user);

    if (!requiredRoles) {
      return true;
    }

    const result = requiredRoles.some((role) => user.role === role);

    console.log('👉 ROLE MATCH RESULT:', result);

    if (!result) {
      throw new ForbiddenException('Access denied ❌');
    }

    return true;
  }
}