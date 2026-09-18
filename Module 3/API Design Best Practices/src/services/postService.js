const store = require('../data/postStore');

const DEFAULT_LIMIT = 5;
const MAX_LIMIT = 10;

function listPosts(query = {}) {
  const allPosts = store.getAllPosts();

  let limit = parseInt(query.limit, 10);

  if (Number.isNaN(limit) || limit <= 0) {
    limit = DEFAULT_LIMIT;
  }

  limit = Math.min(limit, MAX_LIMIT);

  const total = allPosts.length;
  const posts = allPosts.slice(0, limit);

  return {
    data: posts,
    meta: {
      total,
      limit,
      hasMore: total > limit
    }
  };
}

function getPost(id) {
  return store.getPostById(id) || null;
}

function createPost(body = {}) {
  return store.createPost({
    title: body.title,
    author: body.author
  });
}

function likePost(id) {
  return store.incrementLikes(id) || null;
}

function explode() {
  const err = new Error('Internal server error');
  err.statusCode = 500;
  err.code = 'INTERNAL_ERROR';
  throw err;
}

module.exports = {
  listPosts,
  getPost,
  createPost,
  likePost,
  explode
};