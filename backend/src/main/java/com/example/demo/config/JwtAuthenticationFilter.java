package com.example.demo.config;

import com.example.demo.service.JwtService;
import com.example.demo.service.TokenRevocationService;
import com.example.demo.service.UserCache;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(JwtAuthenticationFilter.class);

    @Autowired
    private JwtService jwtService;

    @Autowired
    private UserCache userCache;

    @Autowired
    private TokenRevocationService tokenRevocation;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        String jwt = authHeader.substring(7);
        String userEmail;
        String sessionId;
        try {
            userEmail = jwtService.extractUsername(jwt);
            // pre-auth tokens are only for the 2FA step, not for calling the API
            if (jwtService.isPreAuthToken(jwt)) {
                log.debug("Rejected pre-auth token used as a session token");
                filterChain.doFilter(request, response);
                return;
            }
            sessionId = jwtService.extractSessionId(jwt);
        } catch (JwtException | IllegalArgumentException e) {
            // bad / expired / forged token. Fall through unauthenticated, let the security chain return 401.
            log.debug("Rejected token: {}", e.getMessage());
            filterChain.doFilter(request, response);
            return;
        }

        if (sessionId != null && tokenRevocation.isRevoked(sessionId)) {
            log.debug("Rejected token for revoked session {}", sessionId);
            filterChain.doFilter(request, response);
            return;
        }

        if (userEmail != null && SecurityContextHolder.getContext().getAuthentication() == null
                && userCache.exists(userEmail)) {
            UserDetails userDetails = User.withUsername(userEmail).password("").authorities(List.of()).build();
            if (jwtService.isTokenValid(jwt, userDetails)) {
                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities());
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }
        filterChain.doFilter(request, response);
    }
}
