package com.example.JobApplication.controller;

import java.nio.file.Files;
import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.JobApplication.model.ApplicationModel;
import com.example.JobApplication.model.ResponseModel;
import com.example.JobApplication.service.ApplicationService;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

	@Autowired
	private ApplicationService applicationService;

	// 🔹 APPLY JOB (STUDENT)
	@PostMapping("/apply/{jobId}")
	public String applyJob(@PathVariable int jobId, @RequestParam("file") MultipartFile file,
			@RequestParam int studentId, @RequestParam String applicationType) throws Exception {

		// Ensure uploads directory exists
		java.io.File uploadDir = new java.io.File("uploads");
		if (!uploadDir.exists()) {
			uploadDir.mkdirs();
		}

		String path = "uploads/" + System.currentTimeMillis() + "_" + file.getOriginalFilename();
		Files.copy(file.getInputStream(), Paths.get(path), java.nio.file.StandardCopyOption.REPLACE_EXISTING);

		ApplicationModel app = new ApplicationModel();
		app.setJobId(jobId);
		app.setStudentId(studentId);
		app.setApplicationType(applicationType);
		app.setStatus("APPLIED");
		app.setMessage(path); // Save resume file path in message field

		return applicationService.applyJob(studentId, app);
	}

	// 🔹 VIEW APPLICATIONS (COMPANY)
	@GetMapping("/all")
	public Object getApplications(@RequestParam int companyId) {
		return applicationService.getApplications(companyId);
	}

	// 🔹 UPDATE APPLICATION STATUS
	// 🔹 UPDATE APPLICATION STATUS (COMPANY ONLY)
	@PutMapping("/status/{applicationId}")
	public ResponseModel<ApplicationModel> updateApplicationStatus(@PathVariable int applicationId,
			@RequestParam String status, @RequestParam int companyId) {

		// call service
		ApplicationModel updatedApp = applicationService.updateStatus(applicationId, status, companyId);

		return new ResponseModel<>(true, "Application status updated successfully", updatedApp);
	}

}
