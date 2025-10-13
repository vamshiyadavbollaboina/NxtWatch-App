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
Sure — here’s the **entire README** formatted inside a single Markdown code block for direct copy-paste into your GitHub repository 👇

````markdown
# 🎬 Nxt Watch App

A React.js application that mimics the functionality of a YouTube-like video streaming platform — **Nxt Watch**.  
The app provides multiple routes for video exploration such as Home, Trending, Gaming, Saved Videos, and Video Details.  
It also supports **light/dark themes**, **JWT authentication**, and **state management with Context API**.

---

## 🚀 Set Up Instructions

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/nxt-watch.git
cd nxt-watch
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

## 🧠 Application Overview

The Nxt Watch app provides a video browsing experience with authentication, theme switching, and video saving capabilities.

Users can:

* Login using valid credentials.
* Browse videos from multiple categories (Home, Trending, Gaming).
* View individual video details with player.
* Like, Dislike, and Save videos.
* Switch between Light and Dark themes.
* Logout securely.

---

## 🔐 User Credentials (for testing)

| Username | Password   |
| -------- | ---------- |
| rahul    | rahul@2021 |

---

## 🧭 Routes

| Path            | Description                     |
| --------------- | ------------------------------- |
| `/login`        | Login page                      |
| `/`             | Home page with all videos       |
| `/trending`     | Trending videos list            |
| `/gaming`       | Gaming videos list              |
| `/saved-videos` | User-saved videos list          |
| `/videos/:id`   | Video item details page         |
| `/not-found`    | Fallback route for invalid URLs |

---

## 🧩 Functionality Breakdown

### 🔑 **Login Route**

* Validates user credentials via POST request to `https://apis.ccbp.in/login`
* Displays error message for invalid credentials.
* On success, stores JWT token in cookies and redirects to Home.
* “Show Password” checkbox toggles password visibility.
* Redirects authenticated users away from `/login` to Home.

---

### 🏠 **Home Route**

* Fetches all videos via `GET https://apis.ccbp.in/videos/all?search=`
* Displays Loader while fetching.
* Handles Failure View and Retry functionality.
* Search bar allows video filtering.
* Displays "No Videos Found" when list is empty.
* Each video click redirects to `/videos/:id`.
* Contains Sidebar for navigation.

---

### 🔥 **Trending Route**

* Fetches trending videos via `GET https://apis.ccbp.in/videos/trending`
* Displays Loader and Failure View handling.
* Retry button triggers refetch.
* Sidebar links navigate between routes.

---

### 🎮 **Gaming Route**

* Fetches gaming videos via `GET https://apis.ccbp.in/videos/gaming`
* Displays Loader and handles failure.
* Retry button triggers refetch.

---

### 🎥 **Video Item Details Route**

* Fetches video details via `GET https://apis.ccbp.in/videos/:id`
* Displays video via `react-player`.
* Handles Loader, Failure View, and Retry.
* Allows **Like**, **Dislike**, and **Save** functionality.
* Saved videos persist in Saved Videos list.
* Active button color: `#2563eb`
* Inactive button color: `#64748b`

---

### 💾 **Saved Videos Route**

* Displays all user-saved videos.
* If no videos are saved, shows “No Saved Videos Found”.
* Clicking a video navigates to its details page.

---

### ❌ **Not Found Route**

* Displays when an invalid URL is entered.

---

## 🧭 **Navigation & Header**

* Clicking the Nxt Watch logo redirects to Home.
* Theme toggle button (`data-testid="theme"`) switches between Light and Dark themes.
* Logout button triggers popup confirmation using `reactjs-popup`.
* Popup “Cancel” closes it; “Confirm” logs out and redirects to Login.

---

## 🎨 **Theme Specifications**

| Element                  | Light Theme | Dark Theme |
| ------------------------ | ----------- | ---------- |
| Home Background          | `#f9f9f9`   | `#181818`  |
| Trending Background      | `#f9f9f9`   | `#0f0f0f`  |
| Gaming Background        | `#f9f9f9`   | `#0f0f0f`  |
| Saved Videos Background  | `#f9f9f9`   | `#0f0f0f`  |
| Video Details Background | `#f9f9f9`   | `#0f0f0f`  |

---

## ⚙️ **APIs Used**

| API                                       | Method | Description                   |
| ----------------------------------------- | ------ | ----------------------------- |
| `https://apis.ccbp.in/login`              | POST   | Authenticate user and get JWT |
| `https://apis.ccbp.in/videos/all?search=` | GET    | Get all videos list           |
| `https://apis.ccbp.in/videos/trending`    | GET    | Get trending videos           |
| `https://apis.ccbp.in/videos/gaming`      | GET    | Get gaming videos             |
| `https://apis.ccbp.in/videos/:id`         | GET    | Get video details             |

---

## 🧰 **Libraries & Packages**

* **React Router DOM** – for routing
* **Styled Components** – for component-level styling
* **reactjs-popup** – for logout confirmation popup
* **react-loader-spinner** – for loader component
* **react-player** – for video playback
* **date-fns** – for date formatting using `formatDistanceToNow`
* **js-cookie** – for handling JWT tokens

---

## 🧪 **Testing Requirements**

Ensure the following test attributes and behaviors are implemented for test success:

* `data-testid="loader"` on loader container
* `data-testid="searchButton"` on search icon button
* `data-testid="theme"` on theme toggle
* Route container `data-testid`:

  * `home`
  * `trending`
  * `gaming`
  * `savedVideos`
  * `videoItemDetails`
* Banner `data-testid="banner"` and close button `data-testid="close"`
* Proper alt text:

  * `"website logo"`
  * `"nxt watch logo"`
  * `"video thumbnail"`
  * `"channel logo"`
  * `"failure view"`

---

## 🧱 **Folder Structure**

```
nxt-watch/
│
├── src/
│   ├── components/
│   │   ├── Login/
│   │   ├── Home/
│   │   ├── Trending/
│   │   ├── Gaming/
│   │   ├── SavedVideos/
│   │   ├── VideoItemDetails/
│   │   ├── Header/
│   │   ├── Sidebar/
│   │   ├── FailureView/
│   │   └── Loader/
│   ├── context/
│   │   └── ThemeContext.js
│   ├── App.js
│   ├── index.js
│   └── styledComponents.js
│
├── package.json
└── README.md
```

---

## 📸 **UI Features**

* Responsive design
* Dynamic light/dark theme
* Interactive sidebar navigation
* Popup-based logout confirmation
* Real-time video search
* Saved videos persistence
* React Player integration for smooth playback

---

## 💡 **Tips**

* Wrap Loader with:

  ```html
  <div className="loader-container" data-testid="loader">
    <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
  </div>
  ```
* Use `formatDistanceToNow(new Date(publishedAt))` for "time ago" formatting.

---

## 🧾 **License**

This project is licensed under the **MIT License**.

```

---

✅ Copy the above block exactly into your `README.md` file in your GitHub repository — it will render perfectly with Markdown styling.
```
