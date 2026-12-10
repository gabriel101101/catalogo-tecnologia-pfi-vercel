
import {
    buscarPorConsulta,
    crearProducto,
    eliminarProducto,
    obtenerPorId,
    obtenerProductos
} from "../models/products.models.js";

// Obtener todos los productos o filtrar por categoría
export const getAllProductsService = async (category) => {
    if (category) {
        return await buscarPorConsulta(category);
    }

    return await obtenerProductos();
};

// Obtener producto por ID
export const getProductService = async (id) => {
    return await obtenerPorId(id);
};

// Crear producto
export const createProductService = async (product) => {
    return await crearProducto(product);
};

// Eliminar producto
export const deleteProductService = async (id) => {
    return await eliminarProducto(id);
};
