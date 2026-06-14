package com.example.JobApplication.model;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
//import jakarta.persistence.Temporal;
//import jakarta.persistence.TemporalType;

@Entity
@Table(name = "applications")
public class ApplicationModel {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int applicationId;

	@Column(nullable = false)
	private int studentId;

	@Column(nullable = false)
	private int jobId;

	private String applicationType; // JOB / INTERNSHIP

	public String getApplicationType() {
		return applicationType;
	}

	public void setApplicationType(String applicationType) {
		this.applicationType = applicationType;
	}

	@Column(nullable = false)
	private String status; // APPLIED / SELECTED / REJECTED

	// @Temporal(TemporalType.TIMESTAMP)
	private Date applied;

	private String message;

	// 🔹 Constructor
	public ApplicationModel() {
		this.applied = new Date();
		this.status = "APPLIED";
	}

	// 🔹 Getters & Setters
	public int getApplicationId() {
		return applicationId;
	}

	public void setApplicationId(int applicationId) {
		this.applicationId = applicationId;
	}

	public int getStudentId() {
		return studentId;
	}

	public void setStudentId(int studentId) {
		this.studentId = studentId;
	}

	public int getJobId() {
		return jobId;
	}

	public void setJobId(int jobId) {
		this.jobId = jobId;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public Date getApplied() {
		return applied;
	}

	public void setApplied(Date applied) {
		this.applied = applied;
	}

	public String getMessage() {
		return message;
	}

	public void setMessage(String message) {
		this.message = message;
	}
}
