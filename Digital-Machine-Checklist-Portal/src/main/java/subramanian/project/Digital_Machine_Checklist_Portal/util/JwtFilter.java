//package subramanian.project.Digital_Machine_Checklist_Portal.util;
//
//import org.springframework.security.core.context.SecurityContextHolder;
//import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
//import org.springframework.web.filter.OncePerRequestFilter;
//import javax.servlet.FilterChain;
//import javax.servlet.http.HttpServletRequest;
//import javax.servlet.http.HttpServletResponse;
//import java.io.IOException;
//
//public class JwtFilter extends OncePerRequestFilter {
//
//    private final JwtUtil jwtUtil;
//
//    public JwtFilter(JwtUtil jwtUtil) {
//        this.jwtUtil = jwtUtil;
//    }
//
//    @Override
//    protected void doFilterInternal(HttpServletRequest request,
//                                    HttpServletResponse response,
//                                    FilterChain chain) throws IOException, javax.servlet.ServletException {
//        String authHeader = request.getHeader("Authorization");
//        String token = null;
//
//        if (authHeader != null && authHeader.startsWith("Bearer ")) {
//            token = authHeader.substring(7);
//            try {
//                String username = jwtUtil.extractUsername(token);
//
//                if (jwtUtil.isTokenExpired(token)) {
//                    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
//                    response.setContentType("application/json");
//                    response.getWriter().write("{\"error\":\"Token expired\"}");
//                    return; // stop filter chain
//                }
//
//                // ✅ If valid, continue request
//                SecurityContextHolder.getContext().setAuthentication(
//                        new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
//                                username, null, java.util.Collections.emptyList()
//                        )
//                );
//
//            } catch (JwtException e) {
//                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
//                response.setContentType("application/json");
//                response.getWriter().write("{\"error\":\"Invalid token\"}");
//                return;
//            }
//        }
//        chain.doFilter(request, response);
//    }
//}
