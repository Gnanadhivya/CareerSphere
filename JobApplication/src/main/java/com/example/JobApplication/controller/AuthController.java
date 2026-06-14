package com.example.JobApplication.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.JobApplication.model.UserModel;
import com.example.JobApplication.repository.UserRepository;
import com.example.JobApplication.utility.JwtUtil;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	@Autowired
	private UserRepository userRepo;

	private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

	@Autowired
	private JwtUtil jwtUtil;

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody LoginRequest req) {

		UserModel user = userRepo.findByEmail(req.getEmail());
		if (user == null) {
			return ResponseEntity.status(404).body(Map.of("message", "User not found"));
		}
		if (!encoder.matches(req.getPassword(), user.getPassword())) {
			return ResponseEntity.status(401).body(Map.of("message", "Invalid password"));
		}

		String token = jwtUtil.generateToken(user);

		return ResponseEntity.ok(Map.of("token", token, "role", user.getRole(), "userId", user.getId()));
	}
}
