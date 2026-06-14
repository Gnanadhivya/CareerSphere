package com.example.JobApplication.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.JobApplication.model.StudentModel;

public interface StudentRepository extends JpaRepository<StudentModel, Long> {
}
