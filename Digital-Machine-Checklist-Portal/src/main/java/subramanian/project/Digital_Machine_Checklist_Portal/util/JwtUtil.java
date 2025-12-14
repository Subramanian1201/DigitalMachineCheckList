package subramanian.project.Digital_Machine_Checklist_Portal.util;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.exceptions.JWTVerificationException;
import org.springframework.stereotype.Component;
import java.util.Date;

@Component
public class JwtUtil {
    private final String secret = "tdconnex_change_this_secret";
    private final Algorithm algorithm = Algorithm.HMAC256(secret);
    private final long EXP_MS = 1000L * 60 * 60 * 24;

    public String generateToken(String username){
        return JWT.create()
                .withSubject(username)
                .withIssuedAt(new Date())
                .withExpiresAt(new Date(System.currentTimeMillis() + EXP_MS))
                .sign(algorithm);
    }

    public String validateTokenAndGetUsername(String token){
        try {
            DecodedJWT decoded = JWT.require(algorithm).build().verify(token);
            return decoded.getSubject();
        } catch (JWTVerificationException e){
            return null;
        }
    }
}
