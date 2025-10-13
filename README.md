In this project, let's build **Nxt Watch** by applying the concepts we have learned till now.

### Refer to the videos below:

**Success View** <br/>

<div style="text-align: center;">
     <video style="max-width:80%;box-shadow:0 2.8px 2.2px rgba(0, 0, 0, 0.12);outline:none;" loop="true" autoplay="autoplay" controls="controls" muted>
    <source src="https://assets.ccbp.in/frontend/content/react-js/nxt-watch-output-v0.mp4" type="video/mp4">
  </video>
</div>
<br/>

**Failure View** <br/>

<div style="text-align: center;">
    <video style="max-width:80%;box-shadow:0 2.8px 2.2px rgba(0, 0, 0, 0.12);outline:none;" loop="true" autoplay="autoplay" controls="controls" muted>
    <source src="https://assets.ccbp.in/frontend/content/react-js/nxt-watch-failure-output-v0.mp4" type="video/mp4">
  </video>
</div>
<br/>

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
```
🧠 Application Overview

The Nxt Watch app provides a video browsing experience with authentication, theme switching, and video saving capabilities.

Users can:

Login using valid credentials

Browse videos from multiple categories (Home, Trending, Gaming)

View individual video details with player

Like, Dislike, and Save videos

Switch between Light and Dark themes

Logout securely


````markdown
# 🎬 Nxt Watch App

A React.js application that mimics the functionality of a YouTube-like video streaming platform — **Nxt Watch**.  
The app provides multiple routes for video exploration such as Home, Trending, Gaming, Saved Videos, and Video Details.  
It also supports **light/dark themes**, **JWT authentication**, and **state management with Context API**.

---

## 🚀 Set Up Instructions

### 1. Clone the repository
```bash
git clone [https://github.com/](https://github.com/)<your-username>/nxt-watch.git
cd nxt-watch
````

### 2\. Install dependencies

```bash
npm install
```

### 3\. Run the app

```bash
npm start
```

The app runs by default at `http://localhost:3000/`

-----

## 🧠 Application Overview

The Nxt Watch app provides a video browsing experience with authentication, theme switching, and video saving capabilities.

Users can:

  * Login using valid credentials
  * Browse videos from multiple categories (Home, Trending, Gaming)
  * View individual video details with player
  * Like, Dislike, and Save videos
  * Switch between Light and Dark themes
  * Logout securely

### 🔐 User Credentials (for testing)

| Username | Password |
| :--- | :--- |
| `rahul` | `rahul@2021` |

### 🧭 Routes

| Path | Description |
| :--- | :--- |
| `/login` | Login page |
| `/` | Home page with all videos |
| `/trending` | Trending videos list |
| `/gaming` | Gaming videos list |
| `/saved-videos` | User-saved videos list |
| `/videos/:id` | Video item details page |
| `/not-found` | Fallback route for invalid URLs |

-----

## 🧩 Functionality Breakdown

### 🔑 Login Route

  * Validates user credentials via `POST https://apis.ccbp.in/login`.
  * Displays error message for invalid credentials.
  * Stores **JWT token** on success and redirects to Home.
  * "Show Password" checkbox toggles password visibility.
  * Redirects authenticated users away from `/login` to Home.

### 🏠 Home Route

  * Fetches all videos via `GET https://apis.ccbp.in/videos/all?search=`.
  * Displays **Loader** while fetching.
  * Handles **Failure View** and **Retry** functionality.
  * Search bar allows video filtering.
  * Displays **"No Videos Found"** when list is empty.
  * Video click redirects to `/videos/:id`.
  * Contains Sidebar for navigation.

### 🔥 Trending & 🎮 Gaming Routes

  * Fetch respective videos via `GET https://apis.ccbp.in/videos/trending` and `GET https://apis.ccbp.in/videos/gaming`.
  * Display **Loader** and handle **Failure View**.
  * Retry button triggers refetch.

### 🎥 Video Item Details Route

  * Fetches video details via `GET https://apis.ccbp.in/videos/:id`.
  * Displays video via **`react-player`**.
  * Handles Loader, Failure View, and Retry.
  * **Like, Dislike, Save** functionality with state management:
      * **Active button color:** `#2563eb`
      * **Inactive button color:** `#64748b`
  * Saved videos persist in the Saved Videos list.

### 💾 Saved Videos Route

  * Displays all user-saved videos.
  * If no videos are saved, shows **"No Saved Videos Found"**.
  * Clicking a video navigates to details page.

### 🧭 Navigation & Header

  * Clicking the Nxt Watch logo redirects to Home.
  * **Theme toggle button** (`data-testid="theme"`) switches between Light and Dark themes.
  * **Logout button** triggers confirmation popup.
  * "Cancel" closes popup, "Confirm" clears JWT and redirects to `/login`.

-----

## 🎨 Theme Specifications

| Element | Light Theme | Dark Theme |
| :--- | :--- | :--- |
| **Home Background** | `#f9f9f9` | `#181818` |
| **Trending Background** | `#f9f9f9` | `#0f0f0f` |
| **Gaming Background** | `#f9f9f9` | `#0f0f0f` |
| **Saved Videos Background** | `#f9f9f9` | `#0f0f0f` |
| **Video Details Background** | `#f9f9f9` | `#0f0f0f` |

-----

## ⚙️ APIs Used

| API | Method | Description |
| :--- | :--- | :--- |
| `https://apis.ccbp.in/login` | `POST` | Authenticate user and get JWT |
| `https://apis.ccbp.in/videos/all?search=` | `GET` | Get all videos list |
| `https://apis.ccbp.in/videos/trending` | `GET` | Get trending videos |
| `https://apis.ccbp.in/videos/gaming` | `GET` | Get gaming videos |
| `https://apis.ccbp.in/videos/:id` | `GET` | Get video details |

-----

## 🧰 Libraries & Packages

  * `react-router-dom` – routing
  * `styled-components` – component-level styling
  * `reactjs-popup` – logout popup
  * `react-loader-spinner` – loader component
  * `react-player` – video playback
  * `date-fns` – date formatting using `formatDistanceToNow`
  * `js-cookie` – handle JWT tokens

-----

## 🧪 Testing Requirements

Ensure the following `data-testid` attributes and `alt` text values are used for automated testing:

| Component/Element | `data-testid` Attribute |
| :--- | :--- |
| Loader Container | `loader` |
| Home Search Icon Button | `searchButton` |
| Theme Toggle Button | `theme` |
| Home Route Container | `home` |
| Trending Route Container | `trending` |
| Gaming Route Container | `gaming` |
| Saved Videos Container | `savedVideos` |
| Video Details Container | `videoItemDetails` |
| Home Banner | `banner` |
| Banner Close Button | `close` |

| Asset | `alt` Text |
| :--- | :--- |
| Website Logos | `website logo` |
| Nxt Watch Logo (Banner) | `nxt watch logo` |
| Video Thumbnails | `video thumbnail` |
| Channel Logos (Home) | `channel logo` |
| Failure View Images | `failure view` |

### 💡 Tips

**Loader Implementation:**

```jsx
<div className="loader-container" data-testid="loader">
  <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
</div>
```

**Date Formatting:**

```javascript
import {formatDistanceToNow} from 'date-fns'
// Use the function on a Date object derived from publishedAt
formatDistanceToNow(new Date(publishedAt)) 
```

-----

## 🧱 Folder Structure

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

```
```

