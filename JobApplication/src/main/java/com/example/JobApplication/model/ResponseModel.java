package com.example.JobApplication.model;

import java.time.LocalDateTime;

public class ResponseModel<T> {

	private boolean success;
	private String message;
	private T data;

	public class ErrorResponse {

		private String message;
		private int status;
		private LocalDateTime time;

		public ErrorResponse(String message, int status) {
			this.setMessage(message);
			this.setStatus(status);
			this.setTime(LocalDateTime.now());
		}

		public int getStatus() {
			return status;
		}

		public void setStatus(int status) {
			this.status = status;
		}

		public String getMessage() {
			return message;
		}

		public void setMessage(String message) {
			this.message = message;
		}

		public LocalDateTime getTime() {
			return time;
		}

		public void setTime(LocalDateTime time) {
			this.time = time;
		}

		// getters
	}

	public ResponseModel() {
	}

	public ResponseModel(boolean success, String message, T data) {
		this.success = success;
		this.message = message;
		this.data = data;
	}

	// getters & setters
	public boolean isSuccess() {
		return success;
	}

	public void setSuccess(boolean success) {
		this.success = success;
	}

	public String getMessage() {
		return message;
	}

	public void setMessage(String message) {
		this.message = message;
	}

	public T getData() {
		return data;
	}

	public void setData(T data) {
		this.data = data;
	}
}
