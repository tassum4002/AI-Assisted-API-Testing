# DummyJSON Users API Tests

Postman collection for testing the users endpoints at [DummyJSON](https://dummyjson.com/docs/users).

## Setup

1. Import `API Testing.postman_collection.json` into Postman.
2. Create an environment named `API Environment`.
3. Add `baseUrl` with the value `https://dummyjson.com`.
4. Select `API Environment` before running the collection.

The environment export is excluded by `.gitignore` because Postman environments can contain local or sensitive values. Create it using the steps above, or use the local `API Environment.postman_environment.json` file if available.

## Requests and checks

| Request | Checks |
| --- | --- |
| `GET /users` | HTTP 200, response under 2000 ms, and `users` field exists |
| `GET /users/1` | HTTP 200, ID is 1, and `email` field exists |
| `POST /users/add` | HTTP 201, first name is Tasfia, and returned ID is saved as `newUserId` |
| `PUT /users/1` | HTTP 200 and updated age is 30 |

The POST and PUT requests use JSON bodies. The POST test saves the returned user ID to the selected environment.

## Run with Newman

After creating or importing `API Environment`, run:

```powershell
newman run "API Testing.postman_collection.json" --environment "API Environment.postman_environment.json"
```

Latest verified run: 4 requests, 11 assertions, 0 failures.

## Task 7 email assertion

The `GET Single User` post-response test checks for the presence of the email property without asserting its value:

```javascript
pm.expect(user).to.have.property('email');
```

The assertion source is also available in `Task 7 - Email Assertion.js`.
