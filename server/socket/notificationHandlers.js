const { logger } = require('../utils/logger');

function setupNotificationHandlers(io, socket) {
  logger.info(`Setting up notification handlers for socket: ${socket.id}`);
  
  socket.on('subscribe-notifications', (data) => {
    logger.info(`User ${socket.id} subscribing to notifications`);
    socket.join(`user-${data.userId}`);
  });
  
  socket.on('disconnect', () => {
    logger.info(`Notification socket disconnected: ${socket.id}`);
  });
}

module.exports = { setupNotificationHandlers };

