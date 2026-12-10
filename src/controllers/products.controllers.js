
import {
    getAllProductsService,
    getProductService,
    createProductService,
    deleteProductService
} from "../services/products.services.js";

// GET: obtener todos los productos
export async function getAllProducts(req, res) {
    const category = req.query.category;

    try {
        const products = await getAllProductsService(category);

        return res.status(200).json({
            message: "Productos encontrados",
            data: products
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Error interno al obtener productos"
        });
    }
}

// GET: obtener producto por ID
export async function getProduct(req, res) {
    const { id } = req.params;

    try {
        const product = await getProductService(id);

        if (!product) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        return res.status(200).json({
            message: "Producto encontrado",
            data: product
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Error interno al buscar el producto"
        });
    }
}

// POST: crear producto
export async function createProduct(req, res) {
    const product = req.body;

    if (
        !product ||
        typeof product !== "object" ||
        Array.isArray(product) ||
        !product.nombre ||
        typeof product.precio !== "number" ||
        !product.categoria ||
        !product.descripcion
    ) {
        return res.status(400).json({
            message: "Los datos del producto son incorrectos o incompletos"
        });
    }

    try {
        const newProduct = await createProductService(product);

        return res.status(201).json({
            message: "Producto creado correctamente",
            data: newProduct
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Error interno al crear el producto"
        });
    }
}

// DELETE: eliminar producto
export async function deleteProduct(req, res) {
    const { id } = req.params;

    try {
        const deletedId = await deleteProductService(id);

        if (!deletedId) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        return res.status(200).json({
            message: "Producto eliminado correctamente",
            data: deletedId
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Error interno al eliminar el producto"
        });
    }
}
