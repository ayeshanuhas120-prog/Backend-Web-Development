const express = require('express');

const postRoutes = require('./routes/postRoutes');
const { resetData } = require('./data/postStore');
const controller = require('./controllers/postController');

function createApp() {
  const app = express();

  app.use(express.json());

  app.use('/posts', postRoutes);

  app.get('/explode', controller.explode);

  app.use((err, req, res, next) => {
    console.error(err);

    const statusCode = err.statusCode || 500;

    if (statusCode >= 500) {
      return res.status(500).json({
        error: 'Internal server error'
      });
    }

    return res.status(statusCode).json({
      error: err.message || 'Request failed'
    });
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  const port = Number(process.env.PORT) || 3000;

  app.listen(port, () => {
    console.log(`Starter API listening on port ${port}`);
  });
}

module.exports = {
  createApp,
  resetData
};