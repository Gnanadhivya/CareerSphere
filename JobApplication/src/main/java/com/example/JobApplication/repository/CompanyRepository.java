package com.example.JobApplication.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.JobApplication.model.CompanyModel;

public interface CompanyRepository extends JpaRepository<CompanyModel, Integer> {

}