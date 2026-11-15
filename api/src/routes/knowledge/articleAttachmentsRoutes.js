import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions, createRateLimiter } from '../../middleware/rateLimits.js';

import { createArticleAttachmentsController } from '../../controllers/knowledge/articleAttachmentsController.js';
export function installArticleAttachmentRoutes(app, store) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:article-attachments', { limit: 3000 }),
  );
  const controller = createArticleAttachmentsController(store);
  app.use(
    [
      '/api/helpdesk/article-attachment-list/:id',
      '/api/helpdesk/article-attachments/:id',
      '/api/helpdesk/article-attachments',
    ],
    routeLimit,
    createRateLimiter(app, 'articleAttachmentsRoutes', {
      windowMs: 60000,
      limit: 120,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      message: { error: 'Too many attempts. Try again in a minute.' },
    }),
  );
  app.post('/api/helpdesk/article-attachments', routeLimit, controller.postArticleAttachments);
  app.get(
    '/api/helpdesk/article-attachment-list/:id',
    routeLimit,
    controller.getArticleAttachmentListId,
  );
  app.get('/api/helpdesk/article-attachments/:id', routeLimit, controller.getArticleAttachmentsId);
}
