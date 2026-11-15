import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createProfilePicturesController } from '../../controllers/identity/profilePicturesController.js';
export function installProfilePictureRoutes(app, store) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:profile-pictures', { limit: 3000 }),
  );
  const controller = createProfilePicturesController(store);
  app.put('/api/helpdesk/profile-picture', routeLimit, controller.putProfilePicture);
  app.delete('/api/helpdesk/profile-picture', routeLimit, controller.deleteProfilePicture);
  app.get('/api/helpdesk/profile-pictures/:id', routeLimit, controller.getProfilePicturesId);
}
