import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createInvitationsController } from '../../controllers/identity/invitationsController.js';
export function installInvitationRoutes(app, store) {
  const routeLimit = rateLimit(createRateLimitOptions(app, 'routes:invitations', { limit: 3000 }));
  const controller = createInvitationsController(store);
  app.post('/api/helpdesk/invitations', routeLimit, controller.postInvitations);
  app.get('/api/helpdesk/invitations', routeLimit, controller.getInvitations);
  app.post('/api/helpdesk/invitations/:id/resend', routeLimit, controller.postInvitationResend);
  app.delete('/api/helpdesk/invitations/:id', routeLimit, controller.deleteInvitation);
  app.post('/api/helpdesk/invitations/accept', routeLimit, controller.postInvitationsAccept);
}
