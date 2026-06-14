package com.example.JobApplication.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.JobApplication.Exception.ResourceNotFoundException;
import com.example.JobApplication.model.InternshipModel;
import com.example.JobApplication.repository.InternshipRepository;

@Service
@RestController
@RequestMapping("/api/interships")
@CrossOrigin(origins = "http://localhost:5173")
public class InternshipService {

	@Autowired
	private InternshipRepository repo;

	public InternshipModel addInternship(InternshipModel internship) {
		internship.setStatus("OPEN");
		return repo.save(internship);
	}

	public List<InternshipModel> getAllInternships() {
		return repo.findAll();
	}

	public InternshipModel updateInternship(Long id, InternshipModel updated) {

		InternshipModel existing = repo.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Internship not found"));

		existing.setTitle(updated.getTitle());
		existing.setCategory(updated.getCategory());
		existing.setDuration(updated.getDuration());
		existing.setStipend(updated.getStipend());
		existing.setLocation(updated.getLocation());
		existing.setWorkMode(updated.getWorkMode());
		existing.setSkills(updated.getSkills());
		existing.setStatus(updated.getStatus());

		return repo.save(existing);
	}

	public String deleteInternship(Long id) {

		InternshipModel internship = repo.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Internship not found"));

		repo.delete(internship);
		return "Internship deleted successfully";
	}
}
