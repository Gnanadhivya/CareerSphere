package com.example.JobApplication.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.JobApplication.Exception.AccessDeniedException;
import com.example.JobApplication.Exception.ResourceNotFoundException;
import com.example.JobApplication.model.ApplicationModel;
import com.example.JobApplication.model.JobModel;
import com.example.JobApplication.model.UserModel;
import com.example.JobApplication.repository.ApplicationRepository;
import com.example.JobApplication.repository.JobRepository;
import com.example.JobApplication.repository.UserRepository;

@Service
@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationService {

	@Autowired
	private ApplicationRepository appRepo;

	@Autowired
	private UserRepository userRepo;

	@Autowired
	private JobRepository jobRepo;

	// 🔹 APPLY JOB (Only STUDENT)
	public String applyJob(int studentId, ApplicationModel app) {

		UserModel student = userRepo.findById(studentId).orElse(null);

		if (student == null) {
			return "Student not found";
		}

		if (!student.getRole().equals("STUDENT")) {
			return "Only STUDENT can apply for jobs";
		}

		app.setStudentId(studentId);
		app.setStatus("APPLIED");

		appRepo.save(app);
		return " Applied Successfully";
	}

	// 🔹 VIEW APPLICATIONS (Only COMPANY)
	public Object getApplications(int companyId) {

		UserModel company = userRepo.findById(companyId).orElse(null);

		if (company == null) {
			return "Company not found";
		}

		if (!company.getRole().equals("COMPANY")) {
			return "Only COMPANY can view applications";
		}

		return appRepo.findAll();
	}

	// 🔹 UPDATE STATUS (COMPANY)
	// 🔹 UPDATE STATUS (COMPANY ONLY)
	public ApplicationModel updateStatus(int applicationId, String status, int companyId) {

		ApplicationModel app = appRepo.findById(applicationId)
				.orElseThrow(() -> new ResourceNotFoundException("Application not found"));

		// verify company owns the job
		JobModel job = jobRepo.findById(app.getJobId())
				.orElseThrow(() -> new ResourceNotFoundException("Job not found"));

		if (job.getCompanyId() != companyId) {
			throw new AccessDeniedException("You can only update applications for your own jobs");
		}

		// status validation
		if (!status.equals("SELECTED") && !status.equals("REJECTED")) {
			throw new IllegalArgumentException("Invalid status. Allowed: SELECTED, REJECTED");
		}

		app.setStatus(status);
		return appRepo.save(app);
	}

}
