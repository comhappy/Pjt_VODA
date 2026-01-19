package com.ssafy.be.global.error.exception;

public abstract class UnprocessableGroupException extends RuntimeException{
	public UnprocessableGroupException(String message) {
		super(message);
	}
}
