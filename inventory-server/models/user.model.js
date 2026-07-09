const { getCluster } = require('../config/couchbase');

exports.registerUser = async (username, password, designation) => {

  const cluster = getCluster();
  const bucket = cluster.bucket(process.env.BUCKET_NAME);
  const collection = bucket.defaultCollection();

  const year = new Date().getFullYear().toString().substring(2, 4);
  const counterKey = `counter::user::${year}`;

  const counterResult = await collection.binary().increment(counterKey, 1, {
    initial: 1
  });

  const docId = `userId::${year}::${counterResult.value}`;

  const doc = {
    type: 'user',
    user_id: docId,
    username,
    user_password: password,
    designation,
    createdAt: new Date().toISOString()
  };

  await collection.upsert(docId, doc);

  return { id: docId, ...doc };
};

exports.getUsers = async () => {

  const cluster = getCluster();

  const query = `
    SELECT META().id, username, designation, createdAt
    FROM \`${process.env.BUCKET_NAME}\`
    WHERE type='user'
    ORDER BY createdAt DESC
  `;

  const result = await cluster.query(query);

  return result.rows;
};
