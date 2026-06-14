package com.example.JobApplication.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.JobApplication.model.InternshipModel;

public interface InternshipRepository extends JpaRepository<InternshipModel, Long> {
}
