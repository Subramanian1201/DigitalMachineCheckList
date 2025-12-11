package subramanian.project.Digital_Machine_Checklist_Portal.util;

import org.springframework.stereotype.Component;
import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.exceptions.JWTVerificationException;
import org.springframework.stereotype.Component;
import java.util.Date;

@Component
public class JwtUtil {

    // CHANGE THIS SECRET IN PRODUCTION
    private final String SECRET_KEY = "SUPER_SECRET_KEY_CHANGE_THIS";

    // 24 hours expiry
    private final long EXPIRATION_MS = 1000 * 60 * 60 * 24;

    private final Algorithm algorithm = Algorithm.HMAC256(SECRET_KEY);

    /**
     * Generate JWT token based on username
     */
    public String generateToken(String username) {
        return JWT.create()
                .withSubject(username)
                .withIssuedAt(new Date())
                .withExpiresAt(new Date(System.currentTimeMillis() + EXPIRATION_MS))
                .sign(algorithm);
    }

    /**
     * Validate token and return username, or null if invalid
     */
    public String validateAndGetUsername(String token) {
        try {
            DecodedJWT decoded = JWT.require(algorithm).build().verify(token);
            return decoded.getSubject();
        } catch (JWTVerificationException e) {
            return null;
        }
    }

    /**
     * Check whether token is expired
     */
    public boolean isTokenExpired(String token) {
        try {
            DecodedJWT decoded = JWT.require(algorithm).build().verify(token);
            return decoded.getExpiresAt().before(new Date());
        } catch (Exception e) {
            return true;
        }
    }

    /**
     * Validate token (structure + signature)
     */
    public boolean isTokenValid(String token, String username) {
        String user = validateAndGetUsername(token);
        return user != null && user.equals(username) && !isTokenExpired(token);
    }
}
