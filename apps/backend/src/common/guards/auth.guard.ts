import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private config: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException('No authorization header provided');
    }

    const token = authHeader.replace('Bearer ', '');

    // Validate token with Supabase or Clerk
    // This is a stub that can be replaced with actual auth provider
    const user = await this.validateToken(token);

    if (!user) {
      throw new UnauthorizedException('Invalid token');
    }

    request.user = user;
    return true;
  }

  private async validateToken(token: string): Promise<{ id: string; email: string; authId?: string } | null> {
    // Stub: In production, this would validate against Supabase Auth or Clerk
    // For development, we return a mock user
    if (this.config.get('NODE_ENV') === 'development' && token === 'dev-token') {
      return {
        id: 'dev-user-id',
        email: 'dev@legacy.app',
        authId: 'dev-auth-id',
      };
    }

    // Real implementation would go here:
    // const supabase = createClient(...)
    // const { data: { user } } = await supabase.auth.getUser(token)
    // return user

    return null;
  }
}
