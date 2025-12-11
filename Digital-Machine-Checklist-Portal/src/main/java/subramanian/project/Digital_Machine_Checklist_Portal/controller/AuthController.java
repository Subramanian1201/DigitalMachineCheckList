package subramanian.project.Digital_Machine_Checklist_Portal.controller;

import lombok.extern.log4j.Log4j2;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import subramanian.project.Digital_Machine_Checklist_Portal.dto.AuthRequest;
import subramanian.project.Digital_Machine_Checklist_Portal.util.JwtUtil;

@Log4j2
@RestController
@RequestMapping("/auth")
public class AuthController {
    private final JwtUtil jwtUtil;
    public AuthController(JwtUtil jwtUtil){ this.jwtUtil = jwtUtil; }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest req){
        // demo hardcoded user
        if("tduser".equals(req.getUsername()) && "tdpass123".equals(req.getPassword())){
            String token = jwtUtil.generateToken(req.getUsername());
            log.info(token);
            return ResponseEntity.ok(java.util.Map.of("token", token));
        }
        return ResponseEntity.status(401).body(java.util.Map.of("error","Invalid credentials"));
    }
}