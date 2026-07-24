const { getCluster } = require('../config/couchbase');

exports.getUserByUsername = async (username) => {

  const cluster = getCluster();

  const query = `
    SELECT META().id, username, user_password,designation
    FROM \`${process.env.BUCKET_NAME}\`
    WHERE type='user'
    AND username=$username
    LIMIT 1
  `;

  const result = await cluster.query(query, {
    parameters: { username }
  });

  return result.rows[0] || null;
};