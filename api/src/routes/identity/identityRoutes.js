import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions, createRateLimiter } from '../../middleware/rateLimits.js';

import { createIdentityController } from '../../controllers/identity/identityController.js';
export function installIdentityRoutes(app, store, auth) {
  const routeLimit = rateLimit(createRateLimitOptions(app, 'routes:identity', { limit: 3000 }));
  const controller = createIdentityController(store, auth);
  app.use(
    '/api/auth/oidc',
    createRateLimiter(app, 'identityRoutes', {
      windowMs: 60000,
      limit: 30,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      message: { error: 'Too many attempts. Try again in a minute.' },
    }),
  );
  app.get('/api/identity-providers', routeLimit, controller.getIdentityProviders);
  app.get(
    '/api/settings/identity',
    routeLimit,
    controller.requireUser,
    controller.getSettingsIdentity,
  );
  app.post(
    '/api/settings/identity',
    routeLimit,
    controller.requireUser,
    controller.postSettingsIdentity,
  );
  app.get('/api/auth/oidc/provider', routeLimit, controller.getAuthOidcProvider);
  app.get('/api/auth/oidc/start', routeLimit, controller.getAuthOidcStart);
  app.get('/api/auth/oidc/callback', routeLimit, controller.getAuthOidcCallback);
}
