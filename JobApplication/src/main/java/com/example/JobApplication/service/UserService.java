package com.example.JobApplication.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.example.JobApplication.model.UserModel;
import com.example.JobApplication.repository.UserRepository;

@Service
//@RestController
//@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserService {

	@Autowired
	private UserRepository repo;

	private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

	// 🔹 SIGNUP
	public String signup(UserModel user) {

		// encrypt password
		user.setPassword(encoder.encode(user.getPassword()));

		repo.save(user);
		return "User Registered Successfully";
	}

	// 🔹 LOGIN
	public String login(String email, String password) {

		UserModel user = repo.findByEmail(email);

		if (user != null && encoder.matches(password, user.getPassword())) {
			return "Login Success as " + user.getRole();
		}
		return "Invalid Credentials";
	}

	// 🔹 GET ALL USERS
	public List<UserModel> getAllUsers() {
		return repo.findAll();
	}

	// 🔹 DELETE USER
	public String deleteUserById(int id) {

		if (repo.existsById(id)) {
			repo.deleteById(id);
			return "User with ID " + id + " deleted successfully";
		}
		return "User not found";
	}

	// 🔹 UPDATE USER PROFILE (name & email only)
	public UserModel updateUser(int id, UserModel updatedUser) {

		UserModel existingUser = repo.findById(id).orElse(null);

		if (existingUser != null) {
			existingUser.setName(updatedUser.getName());
			existingUser.setEmail(updatedUser.getEmail());
			return repo.save(existingUser);
		}
		return null;
	}

}
