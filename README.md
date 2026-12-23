# Assignment 2: Personal Portfolio Management System

**Student:** Saduakasov Darkhan  
**Group:** SE-2508  
**University:** Astana IT University

## Objective

Build a small backend API with Node.js and Express. The project demonstrates MVC architecture, modular routes, validation middleware, and JSON error responses. It has no frontend or database.

## Setup and run

Install Node.js, then open a terminal in this `portfolio-api` folder:

```bash
npm install
npm start
```

The server runs at `http://localhost:3000`. I originally created the project with `npm init -y` and installed Express with `npm install express`. The sample profile is loaded each time the server starts. All changes are stored in memory and disappear when the server stops.

## Implementation steps and MVC structure

This is MVC because the model manages data, the controller handles requests, and the routes define API paths. Middleware checks input before the controller runs. There is no view because this assignment requires only a JSON API.

### 1. Project setup

Created `package.json` with `npm init -y` and installed Express.

![Project setup in VS Code](screenshots/01-setup.png)

### 2. Server

`app.js` creates the Express server, parses JSON with `express.json()`, mounts the profile router, and handles unknown routes and errors.

![Express server in app.js](screenshots/02-server-code.png)

![Server running on port 3000](screenshots/02-server.png)

### 3. Model

`models/profileModel.js` stores profiles in a JavaScript array. It contains the sample profile and functions to find, add, update, and remove profiles.

![Profile model in VS Code](screenshots/03-model.png)

### 4. Controller

`controllers/profileController.js` reads requests, calls the model, and sends HTTP status codes and JSON responses.

![Profile controller in VS Code](screenshots/04-controller.png)

### 5. Routes

`routes/profileRoutes.js` uses `express.Router()` to connect the five URLs to controller functions.

![Profile routes in VS Code](screenshots/05-routes.png)

### 6. Middleware

`middleware/validateProfile.js` checks required fields, email format, and the optional skills array before POST and PUT requests.

![Profile validation middleware in VS Code](screenshots/06-middleware.png)

### 7. Testing

Send valid and invalid requests in Postman and check both the status code and JSON body.

## Profile data

Every profile has an `id`, `name`, `email`, `title`, and `biography`. `skills` is an optional array of strings. The sample uses `darkhan@example.com`, which is a placeholder address. IDs are assigned automatically. On PUT, send all four required fields; omit `skills` to save an empty array.

## API endpoints

| Method | Endpoint | Purpose | Success |
| --- | --- | --- | --- |
| GET | `/api/profiles` | Get all profiles | 200, JSON array |
| GET | `/api/profiles/:id` | Get one profile | 200, JSON object |
| POST | `/api/profiles` | Create a profile | 201, created object |
| PUT | `/api/profiles/:id` | Replace a profile's fields | 200, updated object |
| DELETE | `/api/profiles/:id` | Delete a profile | 200, message and deleted object |

Invalid profile data and invalid IDs return 400. A missing profile or unknown URL returns 404. Invalid JSON returns 400. Unexpected server errors return 500. Errors use a JSON object such as `{ "error": "Profile not found." }`.

## Postman testing

Start the server with `npm start`. In Postman, create a request, choose the method, enter the full URL, and click **Send**. For POST and PUT, choose **Body → raw → JSON**; Postman will send `Content-Type: application/json`. Check the status shown above the response and the JSON in the response panel. Run these tests in order so the new profile has ID 2.

### 1. GET all profiles

Send `GET http://localhost:3000/api/profiles`. Expect **200** and a JSON array containing the sample profile with ID 1 and its skills.

![GET all profiles: 200 in Postman](screenshots/07-get-all.png)

### 2. GET one profile

Send `GET http://localhost:3000/api/profiles/1`. Expect **200** and the sample profile object. Then send `GET http://localhost:3000/api/profiles/999`. Expect **404** and `{ "error": "Profile not found." }`. Send `GET http://localhost:3000/api/profiles/abc` to check **400** for an invalid ID.

**Invalid result:**

![GET missing profile: 404 in Postman](screenshots/09-get-invalid.png)

### 3. POST a profile

Send `POST http://localhost:3000/api/profiles` with this raw JSON body:

```json
{
  "name": "Aida Example",
  "email": "aida@example.com",
  "title": "Junior Developer",
  "biography": "I enjoy building simple APIs.",
  "skills": ["JavaScript", "Express"]
}
```

Expect **201** and the created profile with ID 2. For an invalid request, send `{ "name": "Aida Example" }`. Expect **400** and `{ "error": "email is required." }`.

**Valid result:**

![POST profile: 201 in Postman](screenshots/10-post-valid.jpg)

**Invalid result (also demonstrates the validation middleware):**

![POST missing email: 400 in Postman](screenshots/11-post-invalid.jpg)

### 4. PUT a profile

Send `PUT http://localhost:3000/api/profiles/2` with this raw JSON body:

```json
{
  "name": "Aida Example",
  "email": "aida@example.com",
  "title": "Backend Developer",
  "biography": "I build APIs with Express.",
  "skills": ["JavaScript", "Express", "REST"]
}
```

Expect **200** and the updated title and skills. To test invalid skills, replace the array with `"skills": "Express"`; expect **400** and `{ "error": "skills must be an array of nonempty strings." }`. Use the valid body with ID 999 to check **404**.

**Valid result:**

![PUT profile: 200 in Postman](screenshots/12-put-valid.jpg)

**Invalid result:**

![PUT invalid skills: 400 in Postman](screenshots/13-put-invalid.jpg)

### 5. DELETE a profile

Send `DELETE http://localhost:3000/api/profiles/2`. Expect **200**, a `"Profile deleted."` message, and the deleted profile. Send it again; expect **404** and `{ "error": "Profile not found." }`.

**Valid result:**

![DELETE profile: 200 in Postman](screenshots/14-delete-valid.jpg)

**Invalid result:**

![DELETE missing profile: 404 in Postman](screenshots/15-delete-invalid.jpg)

### 6. Other errors

Send `GET http://localhost:3000/api/unknown`. Expect **404** and `{ "error": "Route not found." }`. To test malformed JSON, send `POST http://localhost:3000/api/profiles` with **Body → raw → JSON** containing only `{`. Expect **400** and `{ "error": "Invalid JSON body." }`.

**Unknown route:**

![Unknown route: 404 in Postman](screenshots/16-unknown-route.jpg)

**Malformed JSON:**

![Malformed JSON: 400 in Postman](screenshots/17-malformed-json.jpg)

## Reflection

I learned how Express routes, controllers, a model, and validation middleware work together. I also practiced checking success and error responses. The array keeps the project easy to understand, but the data resets whenever the server restarts.

## Submission

Create an empty **public GitHub repository**, then run these commands inside `portfolio-api` (replace the example URL with your repository URL):

```bash
git init
git add .
git commit -m "Complete portfolio API assignment"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio-api.git
git push -u origin main
```

Include `package.json`, `package-lock.json`, source files, this README, and your real screenshots. Do not upload `node_modules`; it is excluded by `.gitignore`. Submit the repository URL on LMS before the deadline shown there, and be ready to explain or modify the routes, controller, and middleware during the mandatory defense.
