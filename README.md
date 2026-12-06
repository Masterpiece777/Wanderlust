# 🏡 Wanderlust – Full Stack Accommodation Booking Platform

Wanderlust is a full-stack web application inspired by Airbnb that allows users to explore, create, manage, and review property listings. Users can register, log in, upload property images, view property locations on an interactive map, and share their experiences through ratings and reviews.

The application is built using the **MEN Stack (MongoDB, Express.js, and Node.js)** with EJS as the templating engine.

## 🚀 Features

- **User Authentication:** Secure user registration, login, and logout using Passport.js.
- **Property Listings:** Browse all available property listings.
- **Create Listings:** Authenticated users can create new property listings with descriptions, prices, locations, and images.
- **Edit & Delete Listings:** Listing owners can update or delete their own listings.
- **Image Upload:** Upload and manage property images using Cloudinary.
- **Interactive Maps:** Display property locations using Mapbox.
- **Reviews & Ratings:** Users can leave reviews and give ratings from 1 to 5 stars.
- **Authorization:** Only listing owners can edit or delete their listings, and only review authors can delete their reviews.
- **Input Validation:** Server-side validation using Joi and Mongoose.
- **Flash Messages:** Display success and error notifications.
- **Responsive UI:** Responsive user interface using Bootstrap 5.

- ### 🔍 Search Feature
The website has a search bar in the navbar to help users quickly find listings.
- Users can search by **Title, Location, or Country** (e.g. `Jaipur`, `Udaipur`, `India`)
- The search is **case-insensitive**, so `jaipur` and `Jaipur` give the same result.
- The search only filters listings that are **already present in the website's database**.
- If a destination is not added to the website, it will not appear in the search results.

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- EJS (Embedded JavaScript Templates)
- Mapbox GL JS

### Backend
- Node.js
- Express.js
- Mongoose
- Passport.js
- Passport Local Mongoose
- Multer

### Database
- MongoDB Atlas

### Cloud Services & Tools
- Cloudinary – Image storage and management
- Mapbox – Geocoding and interactive maps
- Git & GitHub – Version control

### Additional Packages
- Joi – Input validation
- Express Session – Session management
- Connect Mongo – Persistent session storage
- Connect Flash – Flash messages
- EJS Mate – EJS layout management
- Method Override – Support for PUT and DELETE requests
- Dotenv – Environment variable management

## 🏗️ Project Architecture

The application follows the **MVC (Model-View-Controller)** architecture.

- **Models:** Manage database schemas and relationships.
- **Views:** Render the user interface using EJS templates.
- **Controllers:** Handle application logic and process requests.
- **Routes:** Define application endpoints and connect them to controllers.
- **Middleware:** Handle authentication, authorization, validation, and error handling.

## 📂 Project Structure

```text
Wanderlust/
│
├── controllers/
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── views/
│   ├── layouts/
│   ├── includes/
│   ├── listings/
│   ├── users/
│   └── error.ejs
│
├── public/
│   ├── css/
│   └── js/
│
├── utils/
│   ├── ExpressError.js
│   └── wrapAsync.js
│
├── init/
│   ├── data.js
│   └── index.js
│
├── app.js
├── middleware.js
├── schema.js
├── cloudConfig.js
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Wanderlust.git
```

### 2. Navigate to the Project Directory

```bash
cd Wanderlust
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_access_token
```

**Important:** Never upload your `.env` file or expose your API keys, database credentials, or secret tokens on GitHub.

### 5. Run the Application

```bash
node app.js
```

Or, if you have configured a development script:

```bash
npm start
```

### 6. Open in Browser

```text
http://localhost:8080/listings
```

## 🔐 Security Features

- Password hashing through Passport Local Mongoose.
- Session-based authentication.
- MongoDB-backed session storage using Connect Mongo.
- Authorization middleware for listing and review ownership.
- Joi and Mongoose input validation.
- Environment variables for protecting sensitive credentials.
- Server-side error handling using custom ExpressError and wrapAsync utilities.

## 🧠 Key Concepts Implemented

This project demonstrates practical implementation of:

- MVC Architecture
- RESTful API Routing
- CRUD Operations
- Authentication and Authorization
- Express Middleware
- Session Management
- MongoDB Relationships and Population
- Cloud Image Uploads
- Geocoding and GeoJSON
- Error Handling
- Server-side Form Validation

## 🔮 Future Improvements

- Implement a functional search and filtering system.
- Add pagination to property listings.
- Improve listing categories and filters.
- Fix review deletion visibility and ownership checks.
- Implement automatic Cloudinary image cleanup.
- Improve the user profile and booking experience.
- Add a property booking and reservation system.

## 👩‍💻 Author

**Dipti Mondal**

Aspiring Software Developer | Full Stack Web Developer

GitHub:[Masterpiece777](https://github.com/Masterpiece777)

---

⭐ If you find this project interesting, don't forget to give it a star!
