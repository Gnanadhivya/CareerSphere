package com.example.JobApplication.Exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import com.example.JobApplication.model.ResponseModel;

@ControllerAdvice
public class GlobalException {

	@ExceptionHandler(UsernotFoundException.class)
	public ResponseEntity<ResponseModel<Object>> handleUserNotFound(UsernotFoundException ex) {

		ResponseModel<Object> response = new ResponseModel<>(false, ex.getMessage(), null);

		return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
	}

	@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<ResponseModel<Object>> handleResourceNotFound(ResourceNotFoundException ex) {

		ResponseModel<Object> response = new ResponseModel<>(false, ex.getMessage(), null);

		return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
	}

	@ExceptionHandler(AccessDeniedException.class)
	public ResponseEntity<ResponseModel<Object>> handleAccessDenied(AccessDeniedException ex) {

		ResponseModel<Object> response = new ResponseModel<>(false, ex.getMessage(), null);

		return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<ResponseModel<Object>> handleGeneralException(Exception ex) {

		ResponseModel<Object> response = new ResponseModel<>(false, "Internal Server Error", null);

		return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
	}

}
