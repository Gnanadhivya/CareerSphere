package com.example.JobApplication.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.JobApplication.model.ApplicationModel;

@Repository
public interface ApplicationRepository extends JpaRepository<ApplicationModel, Integer> {

}
