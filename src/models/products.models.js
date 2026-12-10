
import {
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    deleteDoc,
    query,
    where
} from "firebase/firestore";

import { db } from "../data/data.js";

// Obtener todos los productos
export const obtenerProductos = async () => {
    try {
        const consulta = await getDocs(collection(db, "products"));

        return consulta.docs.map(documento => ({
            id: documento.id,
            ...documento.data()
        }));

    } catch (error) {
        console.error("Error obteniendo productos:", error);
        throw error;
    }
};

// Obtener un producto por ID
export const obtenerPorId = async (id) => {
    try {
        const referencia = doc(db, "products", id);
        const documento = await getDoc(referencia);

        if (documento.exists()) {
            return {
                id: documento.id,
                ...documento.data()
            };
        }

        return null;

    } catch (error) {
        console.error("Error obteniendo producto:", error);
        throw error;
    }
};

// Crear un producto
export const crearProducto = async (nuevoProducto) => {
    try {
        const referencia = await addDoc(
            collection(db, "products"),
            nuevoProducto
        );

        return {
            id: referencia.id,
            ...nuevoProducto
        };

    } catch (error) {
        console.error("Error creando producto:", error);
        throw error;
    }
};

// Eliminar un producto
export const eliminarProducto = async (id) => {
    try {
        const referencia = doc(db, "products", id);
        const documento = await getDoc(referencia);

        if (!documento.exists()) {
            return null;
        }

        await deleteDoc(referencia);
        return id;

    } catch (error) {
        console.error("Error eliminando producto:", error);
        throw error;
    }
};

// Buscar productos por categoría
export const buscarPorConsulta = async (categoria) => {
    try {
        const consulta = query(
            collection(db, "products"),
            where("categoria", "==", categoria)
        );

        const resultado = await getDocs(consulta);

        return resultado.docs.map(documento => ({
            id: documento.id,
            ...documento.data()
        }));

    } catch (error) {
        console.error("Error buscando productos:", error);
        throw error;
    }
};
