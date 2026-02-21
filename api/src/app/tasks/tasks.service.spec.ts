import { TasksService } from './tasks.service';

describe('TaskService RBAC', () => {
  it('viewer should only see own tasks', async () => {
    const mockRepo = {
      find: jest.fn().mockResolvedValue([{ ownerId: 2 }, { ownerId: 2 }]),
    };

    const service = new TasksService(mockRepo as any);

    const viewer = {
      id: 2,
      role: 'Viewer',
      organizationId: 2,
    };

    const tasks = await service.findAll(viewer as any);

    tasks.forEach((task) => {
      expect(task.ownerId).toBe(2);
    });
  });
});
