import jwt, { Secret,JwtPayload } from "jsonwebtoken";
import { JWT_SECRET,JWT_REFRESH_SECRET  } from "./env";
import { string } from "zod";

interface TokenPayload extends JwtPayload {
    email: string
}

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables");
}

export const signToken = (payload: string): string => {

    return jwt.sign({email:payload}, JWT_SECRET as Secret, { expiresIn:"1h" });
};

export const signRefreshToken=(payload:string)=>{
    return jwt.sign({email:payload}, JWT_REFRESH_SECRET as string, {expiresIn:"7d"});
};

export const verifyToken = (token: string) => {
    return jwt.verify(token, JWT_SECRET as Secret);
};

export const verifyRefreshToken=(token:string)=>{
    return jwt.verify(token,JWT_REFRESH_SECRET as Secret) as TokenPayload;
}
