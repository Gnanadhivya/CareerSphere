package com.example.JobApplication.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.JobApplication.model.JobModel;

@Repository
public interface JobRepository extends JpaRepository<JobModel, Integer> {
}
