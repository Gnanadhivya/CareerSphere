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
@Table(name = "jobs")
public class JobModel {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;

	// Company who posted the job
	@Column(nullable = false)
//	@Id
//	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int companyId;

	@Column(nullable = false)
	private String companyName;

	@Column(nullable = false)
	private String title;

	@Column(length = 500)
	private String description;

	private String location;

	private float salary;

	// @Temporal(TemporalType.DATE)
	private Date deadline;

	// Constructors
	public JobModel() {
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public int getCompanyId() {
		return companyId;
	}

	public void setCompanyId(int companyId) {
		this.companyId = companyId;
	}

	public String getCompanyName() {
		return companyName;
	}

	public void setCompanyName(String companyName) {
		this.companyName = companyName;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getLocation() {
		return location;
	}

	public void setLocation(String location) {
		this.location = location;
	}

	public float getSalary() {
		return salary;
	}

	public void setSalary(float salary) {
		this.salary = salary;
	}

	public Date getDeadline() {
		return deadline;
	}

	public void setDeadline(Date deadline) {
		this.deadline = deadline;
	}
}
