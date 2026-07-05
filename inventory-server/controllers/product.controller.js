const ProductModel = require('../models/product.model');

exports.registerProduct = async (req, res) => {
console.log('Register Product Request Body:', req.body);
  try {

    const productData = req.body;

    if (!productData.name) {
      return res.status(400).json({
        success: false,
        message: 'Product name is required'
      });
    }

    const result =
      await ProductModel.registerProduct(productData);

    return res.status(201).json({
      success: true,
      message: 'Product registered successfully',
      data: result
    });

  } catch (error) {

    console.error('Register Product Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Internal Server Error'
    });
  }
};


exports.getProductCount = async (req, res) => {
  try {
    const count = await ProductModel.getProductCount();

    res.status(200).json({
      success: true,
      count: count
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await ProductModel.getProducts();

    res.status(200).json({
      success: true,
      data: products
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.issueProduct = async (req, res) => {

  try {

    const result = await ProductModel.issueProduct(req.body);

    if (!result.success) {
      return res.status(400).json(result);
    }

    return res.status(200).json({
      success: true,
      message: "Product issued successfully",
      data: result
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });

  }

};

exports.getIssuedProducts = async (req, res) => {
  try {
    const result = await ProductModel.getIssuedProducts();

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};