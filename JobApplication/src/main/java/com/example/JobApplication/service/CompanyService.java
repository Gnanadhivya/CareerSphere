package com.example.JobApplication.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.JobApplication.model.CompanyModel;
import com.example.JobApplication.repository.CompanyRepository;

@Service
public class CompanyService {

	@Autowired
	private CompanyRepository repo;

	// CREATE COMPANY
	public CompanyModel addCompany(CompanyModel company) {
		return repo.save(company);
	}

	// UPDATE COMPANY
	public CompanyModel updateProfile(int id, CompanyModel updatedCompany) {

		CompanyModel company = repo.findById(id).orElse(null);

		if (company == null) {
			throw new RuntimeException("Company not found");
		}

		company.setName(updatedCompany.getName());
		company.setIndustry(updatedCompany.getIndustry());
		company.setWebsite(updatedCompany.getWebsite());

		return repo.save(company);
	}

	public CompanyModel getCompanyById(int id) {
		return repo.findById(id).orElse(null);
	}
}