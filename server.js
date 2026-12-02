const { PeerServer } = require('peer');
PeerServer({
  port: process.env.PORT || 9000,
  path: '/',
  proxied: true,
  corsOptions: { origin: true }
});
