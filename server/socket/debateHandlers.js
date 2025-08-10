const { logger } = require('../utils/logger');

function setupSocketHandlers(io, socket) {
  logger.info(`Setting up debate handlers for socket: ${socket.id}`);
  
  socket.on('join-debate', (data) => {
    logger.info(`User ${socket.id} joining debate: ${data.debateId}`);
    socket.join(`debate-${data.debateId}`);
    socket.emit('debate-joined', { debateId: data.debateId });
  });
  
  socket.on('submit-argument', (data) => {
    logger.info(`Argument submitted in debate: ${data.debateId}`);
    io.to(`debate-${data.debateId}`).emit('argument-submitted', data);
  });
  
  socket.on('disconnect', () => {
    logger.info(`Socket disconnected: ${socket.id}`);
  });
}

module.exports = { setupSocketHandlers };
