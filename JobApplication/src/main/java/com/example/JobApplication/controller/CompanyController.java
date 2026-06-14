package com.example.JobApplication.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.JobApplication.model.CompanyModel;
import com.example.JobApplication.service.CompanyService;

@RestController
@RequestMapping("/api/company")
@CrossOrigin(origins = "http://localhost:5173")
public class CompanyController {

	@Autowired
	private CompanyService service;

	// CREATE COMPANY PROFILE
	@PostMapping("/add")
	public CompanyModel addCompany(@RequestBody CompanyModel company) {
		return service.addCompany(company);
	}

	// UPDATE COMPANY PROFILE
	@PutMapping("/{id}/profile")
	public CompanyModel updateProfile(@PathVariable int id, @RequestBody CompanyModel company,
			@RequestParam String role) {

		if (!role.equalsIgnoreCase("COMPANY")) {
			throw new RuntimeException("Only COMPANY can update profile");
		}

		return service.updateProfile(id, company);
	}

	@GetMapping("/{id}")
	public CompanyModel getCompany(@PathVariable int id) {
		return service.getCompanyById(id);
	}
}