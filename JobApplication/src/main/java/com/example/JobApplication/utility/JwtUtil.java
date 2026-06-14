package com.example.JobApplication.utility;

import java.util.Date;

import org.springframework.stereotype.Component;

import com.example.JobApplication.model.UserModel;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

	private final String SECRET = "mysecretkey123456mysecretkey123456";

	public String generateToken(UserModel user) {
		return Jwts.builder().setSubject(user.getEmail()).claim("role", user.getRole().name())
				.claim("userId", user.getId()).setIssuedAt(new Date())
				.setExpiration(new Date(System.currentTimeMillis() + 86400000))
				.signWith(Keys.hmacShaKeyFor(SECRET.getBytes()), SignatureAlgorithm.HS256).compact();
	}

	public Claims extractClaims(String token) {
		return Jwts.parserBuilder().setSigningKey(SECRET.getBytes()).build().parseClaimsJws(token).getBody();
	}

//	public int extractUserId(String token) {
//		return Integer.parseInt(extractClaims(token).get("userId").toString());
//	}

//	claims.put("userId", user.getId());
//	claims.put("role", user.getRole());

}
