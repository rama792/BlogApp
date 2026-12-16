# 📝 BlogNest – Modern Blogging Platform

BlogNest is a modern and responsive blogging platform built with **React.js and Appwrite**. It allows users to create an account, publish blog posts, manage their content, and explore articles through a clean and user-friendly interface.

## 🚀 Features

- **User Authentication:** Signup and login functionality using Appwrite.
- **Create Posts:** Authenticated users can create and publish blog posts.
- **Manage Posts:** Edit and delete your own blog posts.
- **Image Upload:** Upload featured images using Appwrite Storage.
- **Rich Text Editor:** Write and format blog content using TinyMCE.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Dark & Light Theme:** Switch between light and dark appearance modes.
- **Protected Routes:** Restrict access to authenticated users.
- **State Management:** Manage authentication state using Redux Toolkit.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| Tailwind CSS | Styling and responsive design |
| Appwrite | Authentication, database and storage |
| Redux Toolkit | State management |
| React Router | Client-side routing |
| React Hook Form | Form handling and validation |
| TinyMCE | Rich text editing |
| Lucide React | Icons |
| HTML5 & CSS3 | Web structure and styling |

## ⚙️ Installation & Setup

Follow these steps to run BlogNest locally.

### 1. Clone the Repository

```bash
git clone https://github.com/rama792/BlogApp.git
```

### 2. Navigate to the Project Folder

```bash
cd BlogApp
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add your configuration:

```env
VITE_APP_APPWRITE_URL=YOUR_APPWRITE_ENDPOINT
VITE_APP_APPWRITE_PROJECT_ID=YOUR_PROJECT_ID
VITE_APP_APPWRITE_DATABASE_ID=YOUR_DATABASE_ID
VITE_APP_APPWRITE_COLLECTION_ID=YOUR_COLLECTION_ID
VITE_APP_APPWRITE_BUCKET_ID=YOUR_BUCKET_ID

VITE_TINYMCE_API_KEY=YOUR_TINYMCE_API_KEY
```

Replace the placeholder values with your actual Appwrite and TinyMCE credentials.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 📁 Project Structure

```text
BlogNest/
├── public/
├── src/
│   ├── appwrite/
│   ├── assets/
│   ├── components/
│   ├── conf/
│   ├── pages/
│   ├── store/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## 🔐 Backend – Appwrite

BlogNest uses Appwrite as its Backend-as-a-Service (BaaS).

Appwrite handles:

- User authentication and sessions.
- Database operations for blog posts.
- Image uploads and file storage.

## 🎯 Future Improvements

- Like and comment functionality.
- Search and category-based filtering.
- User profile management.
- Bookmark and save articles.
- Pagination and improved content discovery.

## 👨‍💻 Developer

**Ankit Singh**

- GitHub: [rama792](https://github.com/rama792)
- LinkedIn: [Ankit Singh](https://www.linkedin.com/in/ankit-singh-b96201264/)

## ⭐ Support

If you like this project, consider giving it a star on GitHub!

---

**Built with ❤️ using React.js and Appwrite.**