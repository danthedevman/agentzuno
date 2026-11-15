import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createChatAttachmentsController } from '../../controllers/chat/chatAttachmentsController.js';
export function installChatAttachmentRoutes(app, store) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:chat-attachments', { limit: 3000 }),
  );
  const controller = createChatAttachmentsController(store);
  app.post('/api/helpdesk/chat-attachments', routeLimit, controller.postChatAttachments);
}
