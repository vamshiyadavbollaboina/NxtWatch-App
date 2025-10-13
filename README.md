Got it! Here's your **Jobby App README** rewritten in the same structured format as your **Nxt Watch example**, with tables, icons, and sections for clarity:

````markdown
# 💼 Jobby App

A React.js application for browsing, filtering, and viewing job listings — **Jobby App**. The app supports multiple routes such as Home, Jobs, Job Details, and Not Found. It also includes **JWT authentication**, **API integration**, **responsive design**, and dynamic filtering by employment type, salary range, and search keyword.

---

## 🎥 Demo

- **Success View:** [Watch Demo](https://assets.ccbp.in/frontend/content/react-js/jobby-app-success-output-v0.mp4)  
- **Failure View:** [Watch Demo](https://assets.ccbp.in/frontend/content/react-js/jobby-app-failure-output-v1.mp4)  

---

## 🚀 Set Up Instructions

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/jobby-app.git
cd jobby-app
````

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npm start
```

The app runs by default at
👉 `http://localhost:3000/`

---

## 🔐 User Credentials (for testing)

| Username | Password   |
| -------- | ---------- |
| rahul    | rahul@2021 |

---

## 🧭 Routes

| Path         | Description                          |
| ------------ | ------------------------------------ |
| `/login`     | Login page                           |
| `/`          | Home page with Find Jobs button      |
| `/jobs`      | Job listings with filters and search |
| `/jobs/:id`  | Job Item Details page                |
| `/not-found` | Fallback route for invalid URLs      |

---

## 🧩 Functionality Breakdown

### 🔑 **Login Route**

* Validates user credentials via POST request to `https://apis.ccbp.in/login`
* Displays error messages for invalid credentials.
* Stores JWT token in cookies on success and redirects to Home.
* Redirects authenticated users from `/login` to Home.
* Unauthenticated users accessing `/`, `/jobs`, or `/jobs/:id` are redirected to login.

---

### 🏠 **Home Route**

* Accessible only to authenticated users.
* Clicking **Find Jobs** navigates to `/jobs`.

---

### 💼 **Jobs Route**

* Fetches profile data (`https://apis.ccbp.in/profile`) and job listings (`https://apis.ccbp.in/jobs`) via GET requests.
* Filters jobs by:

  * **Employment Type**
  * **Salary Range**
  * **Search keyword**
* Displays loader while fetching data.
* Handles failure responses with Retry buttons.
* Shows "No Jobs Found" when job list is empty.
* Clicking a job navigates to `/jobs/:id`.

---

### 📄 **Job Item Details Route**

* Fetches detailed job information via `https://apis.ccbp.in/jobs/:id`.
* Displays loader during fetching.
* Shows **similar jobs**.
* Clicking **Visit** opens company website in a new tab.
* Handles failure with Retry button.

---

### ❌ **Not Found Route**

* Displays when an invalid URL is entered.

---

## 🧭 **Navigation & Header**

* Clicking the **Jobby App logo** redirects to Home.
* **Home** and **Jobs** links navigate to respective pages.
* **Logout** button clears JWT token and redirects to `/login`.

---

## ⚙️ **APIs Used**

| API                             | Method | Description                                   |
| ------------------------------- | ------ | --------------------------------------------- |
| `https://apis.ccbp.in/login`    | POST   | Authenticate user and get JWT                 |
| `https://apis.ccbp.in/profile`  | GET    | Get user profile details                      |
| `https://apis.ccbp.in/jobs`     | GET    | Get list of jobs with optional filters        |
| `https://apis.ccbp.in/jobs/:id` | GET    | Get detailed job information and similar jobs |

---

## 🧰 **Libraries & Packages**

* **React Router DOM** – Routing
* **Axios / Fetch** – API calls
* **react-loader-spinner** – Loader display
* **js-cookie** – JWT token handling
* **Styled Components / CSS** – Styling
* **date-fns** – For date formatting

---

## 📸 **UI Features**

* Responsive design for multiple screen sizes
* Loader during API requests
* Failure and No Jobs views
* Dynamic job filtering (employment type, salary range, search)
* Display of profile info and similar jobs
* Interactive header with logo, navigation, and logout

---

## 🎨 **Colors & Fonts**

| Color Hex | Usage              |
| --------- | ------------------ |
| #64748b   | Text / Secondary   |
| #4f46e5   | Buttons / Primary  |
| #f8fafc   | Background         |
| #272727   | Dark text / Header |
| #ffffff   | White / Cards      |
| #b6c5ff   | Highlight elements |
| #6366f1   | Buttons / Links    |
| #2c364c   | Footer / Panels    |
| #000000   | Text               |
| #fbbf24   | Badge / Accent     |

**Font-family:** Roboto

---

## 📌 Notes

* All components are in `src/components`.
* Folder names and pre-filled code should not be changed.
* Use proper `alt` attributes for images and `data-testid` for tests.
* Employment types and salary ranges are provided as lists in the app.

---

```

If you want, I can **also add a “Tables for Job Filters” section and “Sample API Responses” tables** to make it look even more professional like a full GitHub README.  

Do you want me to do that?
```
