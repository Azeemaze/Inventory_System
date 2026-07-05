const { getCluster } = require('../config/couchbase');

class ProductModel {

  static async registerProduct(productData) {
  console.log('Register Product Data:', productData);

  const cluster = getCluster();
  const bucket = cluster.bucket(process.env.BUCKET_NAME);
  const collection = bucket.defaultCollection();

  try {
    // Get current year (last 2 digits)
    let year1 = new Date().getFullYear().toString().substring(2, 4);

    // Counter document key
    const counterKey = `counter::product::${year1}`;

    // Increment counter
    const counterResult = await collection.binary().increment(counterKey, 1, {
      initial: 1
    });

    const counterValue = counterResult.value;

    // Product ID format: productId::26::1
    const productId = `productId::${year1}::${counterValue}`;

    const document = {
      document_type: 'product',
      product_id: productId,
      product_type: productData.type,
      product_name: productData.name,
      product_quantity: productData.quantity,
      product_unit: productData.unit,
      product_price: productData.price,
      delete_bit: false,
      created_at: new Date().toISOString()
    };

    await collection.upsert(productId, document);

    return {
      success: true,
      product_id: productId
    };

  } catch (err) {
    throw err;
  }
}

static async getProductCount() {
  const cluster = getCluster();

  const query = `
    SELECT COUNT(*) AS count
    FROM \`${process.env.BUCKET_NAME}\`
    WHERE document_type = 'product'
      AND delete_bit = false
  `;

  const result = await cluster.query(query);

  return result.rows[0].count;
}

static async getProducts() {
  const cluster = getCluster();

  const query = `
    SELECT
      META().id AS id,
      product_name,
      product_type,
      product_quantity,
      product_price,
      product_unit,
      created_at
    FROM \`${process.env.BUCKET_NAME}\`
    WHERE document_type = 'product'
      AND delete_bit = false
    ORDER BY product_name
  `;

  const result = await cluster.query(query);

  return result.rows;
}

static async issueProduct(productData) {

  const cluster = getCluster();
  const bucket = cluster.bucket(process.env.BUCKET_NAME);
  const collection = bucket.defaultCollection();

  try {

    // Get Product
    const result = await collection.get(productData.product_id);
    const product = result.content;

    if (!product) {
      return {
        success: false,
        message: "Product not found"
      };
    }

    const availableQty = Number(product.product_quantity);
    const issueQty = Number(productData.issue_quantity);

    if (issueQty > availableQty) {
      return {
        success: false,
        message: "Insufficient stock"
      };
    }

    // Remaining Quantity
    const balanceQty = availableQty - issueQty;

    // Update Product Quantity
    product.product_quantity = balanceQty;
    product.updated_at = new Date().toISOString();

    await collection.upsert(product.product_id, product);

    // -------------------------
    // Generate Issue ID
    // -------------------------

    const year = new Date().getFullYear().toString().substring(2,4);

    const counterKey = `counter::issue::${year}`;

    const counterResult = await collection.binary().increment(counterKey, 1, {
      initial: 1
    });

    const issueId = `issueId::${year}::${counterResult.value}`;

    // -------------------------
    // Create Issue Document
    // -------------------------

    const issueDocument = {

      document_type: "product_issue",

      issue_id: issueId,

      product_id: product.product_id,

      product_name: product.product_name,

      product_type: product.product_type,

      product_unit: product.product_unit,

      issued_quantity: issueQty,

      available_before_issue: availableQty,

      balance_quantity: balanceQty,

      notes: productData.notes,

      issued_at: productData.issuedAt,

      created_at: new Date().toISOString()
    };

    await collection.upsert(issueId, issueDocument);

    return {
      success: true,
      issue_id: issueId
    };

  } catch (err) {
    throw err;
  }
}

static async getIssuedProducts() {

  const cluster = getCluster();
  const bucketName = process.env.BUCKET_NAME;

  try {

    const query = `
      SELECT META(p).id,
             p.issue_id,
             p.product_id,
             p.product_name,
             p.product_type,
             p.product_unit,
             p.issued_quantity,
             p.available_before_issue,
             p.balance_quantity,
             p.notes,
             p.issued_at,
             p.created_at
      FROM \`${bucketName}\` p
      WHERE p.document_type = "product_issue"
      ORDER BY p.created_at DESC
    `;

    const result = await cluster.query(query);

    return result.rows;

  } catch (err) {
    throw err;
  }
}

}

module.exports = ProductModel;