
import jwt from "jsonwebtoken";
import "dotenv/config";

const secret_key = process.env.JWT_SECRET_KEY;

export const authentication = (req, res, next) => {
    const token = req.headers["authorization"]?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Token no proporcionado"
        });
    }

    jwt.verify(token, secret_key, (error) => {
        if (error) {
            return res.status(403).json({
                message: "Token inválido o expirado"
            });
        }

        next();
    });
};
