import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createArticleDesignerController } from '../../controllers/knowledge/articleDesignerController.js';
export function installArticleDesignerRoutes(app, store, content, chats, saveArticle) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:article-designer', { limit: 3000 }),
  );
  const controller = createArticleDesignerController(store, content, chats, saveArticle);
  app.get('/api/helpdesk/article-conversations', routeLimit, controller.getArticleConversations);
  app.post('/api/helpdesk/article-conversations', routeLimit, controller.postArticleConversations);
  app.get(
    '/api/helpdesk/article-conversations/:id',
    routeLimit,
    controller.getArticleConversationsId,
  );
  app.post(
    '/api/helpdesk/article-conversations/:id/messages',
    routeLimit,
    controller.postArticleConversationsIdMessages,
  );
  app.post('/api/helpdesk/article-proposals', routeLimit, controller.postArticleProposals);
  app.get('/api/helpdesk/article-proposals/:id', routeLimit, controller.getArticleProposalsId);
  app.post(
    '/api/helpdesk/article-proposals/:id/approve',
    routeLimit,
    controller.postArticleProposalsIdApprove,
  );
}
