import { AUTH_TIMER } from "../libs/config";
import Errors, { HttpCode, Message } from "../libs/Errors";
import { Member } from "../libs/types/member";
import jwt from "jsonwebtoken";

class AuthService {
  private readonly secretToken;

  constructor() {
    this.secretToken = process.env.SECRET_TOKEN as string;
  }

  public createToken(payload: Member) {
    return new Promise((resolve, reject) => {
      const duration = `${AUTH_TIMER}h`;

      jwt.sign(
        payload,
        process.env.SECRET_TOKEN as string,
        {
          expiresIn: duration,
        },
        (err, token) => {
          if (err) {
            console.error("JWT SIGN ERROR:", err.message);

            reject(
              new Errors(
                HttpCode.UNAUTHORIZED,
                Message.TOKEN_CREATION_FAILED
              )
            );
          } else {
            resolve(token as string);
          }
        }
      );
    });
  }

  public async checkAuth(token: string): Promise<Member> {
    const result = jwt.verify(
      token,
      process.env.SECRET_TOKEN as string
    ) as Member;

    console.log(`--- [AUTH] memberNick: ${result.memberNick} ---`);

    return result;
  }
}

export default AuthService;