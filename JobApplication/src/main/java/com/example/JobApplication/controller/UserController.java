package com.example.JobApplication.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.JobApplication.model.UserModel;
import com.example.JobApplication.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

	@Autowired
	private UserService userService;

	@PostMapping("/signup")
	public ResponseEntity<String> signup(@RequestBody UserModel user) {
		String result = userService.signup(user);
		return ResponseEntity.ok(result);
	}

	@PostMapping("/login")
	public ResponseEntity<String> login(@RequestBody UserModel user) {
		String result = userService.login(user.getEmail(), user.getPassword());
		return ResponseEntity.ok(result);
	}

	@GetMapping("/all")
	public ResponseEntity<List<UserModel>> getUsers() {
		return ResponseEntity.ok(userService.getAllUsers());
	}

	@DeleteMapping("/deleteuser/{id}")
	public ResponseEntity<String> deleteUser(@PathVariable int id) {
		String result = userService.deleteUserById(id);
		return ResponseEntity.ok(result);
	}

	@PutMapping("/{id}")
	public ResponseEntity<UserModel> updateUser(@PathVariable int id, @RequestBody UserModel user) {

		UserModel updatedUser = userService.updateUser(id, user);

		if (updatedUser != null) {
			return ResponseEntity.ok(updatedUser);
		} else {
			return ResponseEntity.notFound().build();
		}
	}
}
