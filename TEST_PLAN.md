# Test Plan: Login and Registration

## 1. Scope
This plan covers functional validation for:
- New user registration
- Existing user login
- Basic field validations and duplicate-account prevention

## 2. Positive Test Scenarios
1. **Successful Registration**
   - User enters valid username, valid email, matching passwords, and password meeting length requirements.
   - Expected result: registration succeeds and success message is shown.
2. **Successful Login**
   - Registered user enters correct email and password.
   - Expected result: login succeeds and welcome message is shown.

## 3. Negative Test Scenarios
1. **Invalid Login Credentials**
   - User attempts login with unregistered email/password combination.
   - Expected result: login is rejected with an error message.
2. **Duplicate Registration**
   - User tries to register with an email that already exists.
   - Expected result: registration is rejected with duplicate-account message.
3. **Validation Failure: Empty Registration Fields**
   - User submits registration without entering required values.
   - Expected result: validation error message is shown.

## 4. Edge Cases
- Empty registration fields
- Empty login fields
- Invalid email format for registration
- Password below minimum length
- Password and confirmation mismatch
- Trimming/normalization behavior on email input (e.g., leading/trailing spaces, case-insensitive matching)

## 5. Assumptions
- Registration requires unique email.
- Password minimum length is 6 characters.
- Email is treated case-insensitively.
- UI provides deterministic success/error messages suitable for assertions.

## 6. Out of Scope
- API-layer testing (this suite validates UI behavior only)
- Security testing (SQL injection, XSS, brute-force controls, MFA)
- Performance and load testing
- Email verification and password reset workflows
- Cross-browser matrix beyond configured browser project