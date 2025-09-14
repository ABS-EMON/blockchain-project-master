const Product = require('../models/BlockchainProductMySQL');
const barcodeGenerator = require('../utils/barcodeGenerator');
const { v4: uuidv4 } = require('uuid');

const createProduct = async (req, res, next) => {
    try {
        const {
            productName, description, category, brand, price, weight,
            origin, manufacturingDate, expirationDate, productImg
        } = req.body;

        let serialNumber;
        if (req.body.serialNumber) {
            serialNumber = req.body.serialNumber;
        } else {
            let id = uuidv4();
            let arr = id.split('-');
            serialNumber = arr[arr.length - 1];
        }

        const barcodeImageBuffer = barcodeGenerator(serialNumber);

        const newProduct = await Product.create({
            productName, 
            description, 
            category, 
            brand,
            price, 
            weight, 
            productImg, 
            origin,
            barcode: barcodeImageBuffer.toString('base64'),
            serialNumber,
            manufacturingDate,
            expirationDate
            // Note: vendorDetails and complianceInfo are not included in this version
            // but can be added if needed
        });

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product: newProduct
        });
    } catch (err) {
        next(err);
    }
}

const updateProduct = async (req, res, next) => {
    const id = req.params.id;

    try {
        const [updated] = await Product.update(
            { sellStatus: 'sold' },
            { where: { serialNumber: id } }
        );
        
        if (updated) {
            res.status(200).json({
                success: true,
                message: "Product updated successfully"
            });
        } else {
            res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
    } catch (err) {
        next(err);
    }
}

const undoProduct = async (req, res, next) => {
    const id = req.params.id;

    try {
        const [updated] = await Product.update(
            { sellStatus: 'available' },
            { where: { serialNumber: id } }
        );
        
        if (updated) {
            res.status(200).json({
                success: true,
                message: "Product updated successfully"
            });
        } else {
            res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
    } catch (err) {
        next(err);
    }
}

const deleteProduct = async (req, res, next) => {
    const id = req.params.id;

    try {
        const deleted = await Product.destroy({
            where: { serialNumber: id }
        });
        
        if (deleted) {
            res.status(200).json({
                success: true,
                message: "Product has been deleted!"
            });
        } else {
            res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
    } catch (err) {
        next(err);
    }
}

const getSingleProduct = async (req, res, next) => {
    try {
        const id = req.params.id;
        const product = await Product.findOne({
            where: { serialNumber: id }
        });

        if (product) {
            res.status(200).json({
                success: true,
                product
            });
        } else {
            res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
    } catch (err) {
        next(err);
    }
}

const getAllProduct = async (req, res, next) => {
    try {
        const products = await Product.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.status(200).json({
            success: true,
            products
        });
    } catch (err) {
        next(err);
    }
}


module.exports = {
    createProduct,
    deleteProduct,
    updateProduct,
    undoProduct,
    getAllProduct,
    getSingleProduct
}
