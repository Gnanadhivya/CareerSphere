package com.example.JobApplication.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.example.JobApplication.model.JobModel;
import com.example.JobApplication.model.UserModel;
import com.example.JobApplication.repository.JobRepository;
import com.example.JobApplication.repository.UserRepository;

@Service
//@RestController
//@RequestMapping("/api/jobs")
@CrossOrigin
//(origins = "http://localhost:5173")
public class JobService {

	@Autowired
	private JobRepository jobRepo;

	@Autowired
	private UserRepository userRepo;

	// 🔹 POST JOB (Only COMPANY)
	public String addJob(int companyId, JobModel job) {

		System.out.println("Company ID = " + companyId);
		UserModel company = userRepo.findById(companyId).orElse(null);

		if (company == null) {
			return "Company not found";
		}

		if (company.getRole() != UserModel.Role.COMPANY) {
			return "Only COMPANY can post jobs";
		}

		job.setCompanyId(companyId);
//		job.setCompanyName(company.getName());

		jobRepo.save(job);
		return "Job Posted Successfully";
	}

	// 🔹 GET ALL JOBS
	public List<JobModel> getJobs() {
		return jobRepo.findAll();
	}

	// 🔹 UPDATE JOB
	public JobModel updateJob(int jobId, JobModel updatedJob) {

		JobModel existingJob = jobRepo.findById(jobId).orElse(null);

		if (existingJob != null) {
			existingJob.setTitle(updatedJob.getTitle());
			existingJob.setDescription(updatedJob.getDescription());
			existingJob.setLocation(updatedJob.getLocation());
			existingJob.setSalary(updatedJob.getSalary());
			existingJob.setDeadline(updatedJob.getDeadline());

			return jobRepo.save(existingJob);
		}
		return null;
	}

	// 🔹 DELETE JOB
	public String deleteJobById(int jobId) {

		if (jobRepo.existsById(jobId)) {
			jobRepo.deleteById(jobId);
			return "Job with ID " + jobId + " deleted successfully";
		}
		return "Job not found";
	}

}
