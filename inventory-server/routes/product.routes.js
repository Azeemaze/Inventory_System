const router = require('express').Router();
const ProductController = require('../controllers/product.controller');

router.post('/registerproduct', ProductController.registerProduct);
router.get('/getproductcount', ProductController.getProductCount);
router.get('/getproducts', ProductController.getProducts);
router.post('/issueproduct', ProductController.issueProduct);
router.get('/getIssuedProducts', ProductController.getIssuedProducts);


module.exports = router;