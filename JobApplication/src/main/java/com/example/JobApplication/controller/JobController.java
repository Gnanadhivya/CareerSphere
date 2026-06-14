package com.example.JobApplication.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.JobApplication.model.JobModel;
import com.example.JobApplication.service.JobService;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

	@Autowired
	private JobService jobService;

	// 🔹 POST JOB (Company posts job)
	@PostMapping("/post")
	public ResponseEntity<String> save(@RequestParam int companyId, @RequestBody JobModel job) {
		String result = jobService.addJob(companyId, job); // ✅ FIXED
		return ResponseEntity.ok(result);
	}

	// 🔹 GET ALL JOBS
	@GetMapping("/all")
	public ResponseEntity<List<JobModel>> getJobs() {
		return ResponseEntity.ok(jobService.getJobs());
	}

	// 🔹 UPDATE JOB
	@PutMapping("/update/{jobId}")
	public ResponseEntity<JobModel> updateJob(@PathVariable int jobId, @RequestBody JobModel job) {

		JobModel updatedJob = jobService.updateJob(jobId, job);
		return ResponseEntity.ok(updatedJob);
	}

	// 🔹 DELETE JOB
	@DeleteMapping("/delete/{jobId}")
	public ResponseEntity<String> deleteJob(@PathVariable int jobId) {
		String message = jobService.deleteJobById(jobId);
		return ResponseEntity.ok(message);
	}

	// 🔹 APPLY JOB (Job Seeker)
	@PostMapping("/apply")
	public ResponseEntity<String> applyJob(@RequestBody Map<String, String> data) {
		return ResponseEntity.ok("Applied Successfully for job: " + data.get("jobId"));
	}
}
