package com.example.JobApplication.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.JobApplication.model.StudentModel;
import com.example.JobApplication.service.StudentService;

@RestController
@RequestMapping("/api/students")
public class StudentController {

	@Autowired
	private StudentService service;

	@PostMapping("/add")
	public StudentModel addStudent(@RequestBody StudentModel student) {
		return service.addStudent(student);
	}

	// STUDENT ONLY
	@PutMapping("/{id}/profile")
	public StudentModel updateProfile(@PathVariable Long id, @RequestBody StudentModel student,
			@RequestParam String role) {

		if (!role.equalsIgnoreCase("STUDENT")) {
			throw new RuntimeException("Only students can update profile");
		}

		return service.updateProfile(id, student);
	}

	@GetMapping("/{id}")
	public StudentModel getStudent(@PathVariable Long id) {
		return service.getStudentById(id);
	}
}
