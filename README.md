Here’s a clean, comprehensive README you can use for your **Nxt Watch** GitHub project:

````markdown
# 🎬 Nxt Watch

**Nxt Watch** is a React.js-based video streaming platform inspired by YouTube.  
It supports features like **video browsing, trending videos, gaming videos, video details view, saved videos, JWT authentication, and light/dark themes**.

---

## 📽️ Demo

**Success View**

![Success View](https://assets.ccbp.in/frontend/content/react-js/nxt-watch-output-v0.mp4)

**Failure View**

![Failure View](https://assets.ccbp.in/frontend/content/react-js/nxt-watch-failure-output-v0.mp4)

---

## 🖥️ Features

- **Authentication**
  - Login with username and password
  - JWT-based authentication
  - Show/hide password toggle
  - Redirects based on authentication status

- **Home Route**
  - Search videos
  - View video list with thumbnails and channel info
  - Handles no videos and failure scenarios
  - Navigate to Video Details, Trending, Gaming, and Saved Videos routes

- **Trending & Gaming Routes**
  - Display trending/gaming videos
  - Handles loading, failure, and empty scenarios
  - Navigate to other routes

- **Video Item Details**
  - Watch videos with `react-player`
  - Like, Dislike, and Save functionalities
  - Save videos to Saved Videos route
  - Active/inactive button states

- **Saved Videos**
  - Display saved videos
  - Handle empty saved videos scenario
  - Navigate to Video Details

- **Responsive Design**
  - Supports mobile, tablet, and desktop layouts
  - Light and Dark theme support

- **Not Found & Logout Popup**
  - Handles invalid routes
  - Logout confirmation popup

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Styled Components
- **Video Player:** react-player
- **Date Formatting:** date-fns
- **Authentication:** JWT, Cookies
- **API Integration:** REST APIs

---

## 🔗 API Endpoints

- **Login:** `POST https://apis.ccbp.in/login`
- **Home Videos:** `GET https://apis.ccbp.in/videos/all?search=`
- **Trending Videos:** `GET https://apis.ccbp.in/videos/trending`
- **Gaming Videos:** `GET https://apis.ccbp.in/videos/gaming`
- **Video Details:** `GET https://apis.ccbp.in/videos/:id`

---

## 🚀 Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/nxt-watch.git
````

2. Navigate to the project folder:

```bash
cd nxt-watch
```

3. Install dependencies:

```bash
npm install
```

4. Start the application:

```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 👤 Credentials

```text
Username: rahul
Password: rahul@2021
```

---

## 🎨 Design Assets

* Nxt Watch Logo (Light): ![Logo](https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png)
* Nxt Watch Logo (Dark): ![Logo](https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png)
* Profile Image: ![Profile](https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png)
* Failure View Light: ![Failure Light](https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png)
* Failure View Dark: ![Failure Dark](https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png)

> Full list of design assets and videos can be found in the project documentation.

---

## 📝 Notes

* All routes are protected and redirect unauthenticated users to the login page.
* Light theme is applied by default.
* Saved videos are maintained in local state.

---

## 📂 Folder Structure

```
nxt-watch/
├── public/
├── src/
│   ├── components/
│   ├── routes/
│   ├── utils/
│   ├── App.js
│   ├── index.js
│   └── ...
├── package.json
└── README.md
```

---

## ⚡ License

This project is **MIT Licensed**.

---

## 🔗 References

* [React Popup Documentation](https://learning.ccbp.in/frontend-development/course?c_id=2f4192f7-7495-49ca-a6ce-6b74005e25f1&s_id=b01fca1c-aa5c-4d79-b81e-0220e7649bd0&t_id=416f0cab-8425-413b-9157-c7b4d4ae4467)
* [React Video Player Documentation](https://learning.ccbp.in/frontend-development/course?c_id=2f4192f7-7495-49ca-a6ce-6b74005e25f1&s_id=b6392b63-25f6-4215-be09-9f23ad91d789&t_id=416f0cab-8425-413b-9157-c7b4d4ae4467)

```

---

If you want, I can also make a **more compact version with badges, live demo link, and setup instructions for GitHub** that looks super professional for your repo front page. Do you want me to do that?
```
