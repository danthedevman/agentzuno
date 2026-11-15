import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createHelpdeskRolesController } from '../../controllers/identity/helpdeskRolesController.js';
export function installHelpdeskMemberRoutes(app, store) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:helpdesk-roles', { limit: 3000 }),
  );
  const controller = createHelpdeskRolesController(store);
  app.get('/api/helpdesk/access', routeLimit, controller.getAccess);
  app.get('/api/helpdesk/workspaces', routeLimit, controller.getWorkspaces);
  app.get('/api/helpdesk/members', routeLimit, controller.getMembers);
  app.delete('/api/helpdesk/members/:id', routeLimit, controller.deleteMembersId);
  app.post('/api/helpdesk/members', routeLimit, controller.postMembers);
  app.put('/api/helpdesk/members/:id', routeLimit, controller.putMembersId);
}
