const couchbase = require('couchbase');

let cluster;
let bucket;
let collection;

async function connectDB() {
  try {

    cluster = await couchbase.connect(
      process.env.COUCHBASE_CONNSTR,
      {
        username: process.env.COUCHBASE_USERNAME,
        password: process.env.COUCHBASE_PASSWORD
      }
    );

    bucket = cluster.bucket(process.env.BUCKET_NAME);

    collection = bucket.defaultCollection();

    console.log('Couchbase Connected');
  }
  catch (err) {
    console.error('DB Connection Error:', err);
  }
}

module.exports = {
  connectDB,
  getCollection: () => collection,
  getCluster: () => cluster
};