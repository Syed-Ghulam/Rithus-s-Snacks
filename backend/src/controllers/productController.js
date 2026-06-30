const Product = require("../models/Product");

const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      order: [["productId", "ASC"]],
    });

    res.status(200).json(products);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch products",
    });
  }
};

module.exports = {
  getProducts,
};