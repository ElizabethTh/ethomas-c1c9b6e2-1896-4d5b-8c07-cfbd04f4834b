import { AuthService } from './auth.service';

describe('AuthService', () => {
  it('should return token and role on login', async () => {
    const mockUsersRepo = {
      findOne: jest.fn(),
    };

    const mockJwtService = {
      sign: jest.fn().mockReturnValue('mock-token'),
    };

    const authService = new AuthService(
      mockUsersRepo as any,
      mockJwtService as any,
    );

    // mock validateUser to avoid DB logic
    jest.spyOn(authService, 'validateUser').mockResolvedValue({
      id: 1,
      email: 'owner@test.com',
      role: 'Owner',
      organizationId: 1,
    } as any);

    const result = await authService.login('owner@test.com', '123456');

    expect(result.access_token).toBe('mock-token');
    expect(result.role).toBe('Owner');
  });
});
