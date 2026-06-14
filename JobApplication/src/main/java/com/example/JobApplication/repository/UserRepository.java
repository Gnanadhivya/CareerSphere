package com.example.JobApplication.repository;

import org.apache.catalina.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.JobApplication.model.UserModel;

@Repository
public interface UserRepository extends JpaRepository<UserModel, Integer> {
	// UserModel save(UserModel usermodel);
	UserModel findByEmail(String email);

	void save(User user);

}

//import com.example.learn.Model.usermodel;
//import com.example.projec.Model.UserModel;
