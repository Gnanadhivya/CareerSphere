package com.example.JobApplication.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.JobApplication.model.InternshipModel;
import com.example.JobApplication.model.UserModel.Role;
import com.example.JobApplication.service.InternshipService;

@RestController
@RequestMapping("/api/internships")
public class InternshipController {

	@Autowired
	private InternshipService service;

	// COMPANY ONLY
	@PostMapping
	public InternshipModel postInternship(@RequestBody InternshipModel internship, @RequestParam Role role) {

		if (role != Role.COMPANY) {
			throw new RuntimeException("Only COMPANY can post internships");
		}
		return service.addInternship(internship);
	}

	// STUDENT + COMPANY
	@GetMapping
	public List<InternshipModel> getInternships() {
		return service.getAllInternships();
	}

	// COMPANY ONLY
	@PutMapping("/{id}")
	public InternshipModel updateInternship(@PathVariable Long id, @RequestBody InternshipModel internship,
			@RequestParam Role role) {

		if (role != Role.COMPANY) {
			throw new RuntimeException("Only COMPANY can update internships");
		}
		return service.updateInternship(id, internship);
	}

	// COMPANY ONLY
	@DeleteMapping("/{id}")
	public String deleteInternship(@PathVariable Long id, @RequestParam Role role) {

		if (role != Role.COMPANY) {
			throw new RuntimeException("Only COMPANY can delete internships");
		}
		return service.deleteInternship(id);
	}
}
