package com.example.JobApplication.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.example.JobApplication.Exception.ResourceNotFoundException;
import com.example.JobApplication.model.StudentModel;
import com.example.JobApplication.repository.StudentRepository;

@Service
//@RestController
//@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentService {

	@Autowired
	private StudentRepository repo;

	// UPDATE USER PROFILE
	public StudentModel updateProfile(Long id, StudentModel updatedData) {

		StudentModel student = repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Student not found"));

		student.setName(updatedData.getName());
		student.setPhoneNumber(updatedData.getPhoneNumber());
		student.setSkills(updatedData.getSkills());
		student.setEducation(updatedData.getEducation());
		student.setResumeLink(updatedData.getResumeLink());

		return repo.save(student);
	}

	public StudentModel addStudent(StudentModel student) {
		return repo.save(student);
	}

	public StudentModel getStudentById(Long id) {
		return repo.findById(id).orElse(null);
	}
}
