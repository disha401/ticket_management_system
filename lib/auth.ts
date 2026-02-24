import jwt from "jsonwebtoken";

export function generateToken(user: any) {
    return jwt.sign(
        { id: user.id, role_id: user.role_id },
        process.env.JWT_SECRET as string,
        { expiresIn: "1d" }
    );
}

export function verifyToken(token: string) {
    try {
        return jwt.verify(token, process.env.JWT_SECRET as string);
    } catch {
        return null;
    }
}