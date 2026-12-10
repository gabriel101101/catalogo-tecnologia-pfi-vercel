
import { generateToken } from "../utils/token-generator.js";

// Usuario de prueba del proyecto
const default_user = {
    id: 1,
    email: "admin@gmail.com",
    password: "123456"
};

// POST: iniciar sesión
export async function login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "El email y la contraseña son obligatorios"
        });
    }

    if (
        email === default_user.email &&
        password === default_user.password
    ) {
        const user = {
            id: default_user.id,
            email: default_user.email
        };

        const token = generateToken(user);

        return res.status(200).json({
            message: "Autenticación exitosa",
            token: token
        });
    }

    return res.status(401).json({
        message: "Email o contraseña incorrectos"
    });
}
