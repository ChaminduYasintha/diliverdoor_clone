# 🚀 Deliveroo Clone - Full-Stack Web Application

A complete, functional clone of the Deliveroo website built with the MERN stack (using Sequelize instead of Mongoose) and Tailwind CSS. This project replicates the user interface and functionality shown in the provided screenshots, from the main page to a restaurant's menu.

## ✨ Features

### 🏠 Homepage
- **Sticky Header**: Deliveroo logo, search bar, and authentication links
- **Location & Delivery Selector**: Toggle between delivery and pickup options
- **Filter Sidebar**: Sort by recommended, distance, quickest delivery, and top-rated
- **Category Carousel**: Horizontal scrolling food categories (Restaurants, Groceries, Shopping, etc.)
- **Promotional Banners**: Dynamic promotional content with call-to-action buttons
- **Restaurant Grid**: Responsive grid displaying restaurant cards with ratings, delivery times, and special offers

### 🍕 Restaurant Menu Page
- **Restaurant Banner**: Large header image with restaurant information overlay
- **Restaurant Info**: Complete details including cuisine, delivery info, ratings, and expandable sections
- **Sticky Category Navigation**: Horizontal navigation that becomes sticky when scrolling
- **Menu Content**: Dishes grouped by category with images, descriptions, prices, and dietary tags
- **Basket Sidebar**: Real-time shopping cart with add/remove functionality, quantity controls, and checkout

### 🔐 Authentication
- **Social Login**: Facebook, Google, and Apple integration (UI ready)
- **Email Authentication**: Complete signup/login forms with validation
- **JWT Tokens**: Secure authentication with protected routes

### 🛒 Shopping Cart
- **Redux State Management**: Global cart state with add, remove, and quantity update functionality
- **Real-time Updates**: Cart updates immediately when items are added/removed
- **Restaurant-specific**: Cart is cleared when switching between restaurants
- **Checkout Ready**: Complete order summary with delivery fees and totals

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MySQL** database with Sequelize ORM
- **JWT** authentication
- **bcryptjs** for password hashing
- **Express Validator** for input validation

### Frontend
- **React.js** with functional components and hooks
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Axios** for API calls

### Database Models
- **User**: Authentication and profile information
- **Restaurant**: Complete restaurant details with ratings and delivery info
- **MenuCategory**: Menu organization with emojis and descriptions
- **Dish**: Individual menu items with dietary information and pricing

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd deliveroo-clone
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Database Setup**
   - Create a MySQL database named `deliveroo_clone`
   - Update `backend/config.env` with your database credentials
   - Update JWT secret and other environment variables

4. **Seed the Database**
   ```bash
   cd backend
   npm run db:seed
   ```

5. **Start the Application**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start them separately
   npm run server    # Backend on port 5000
   npm run client    # Frontend on port 3000
   ```

### Environment Variables

Create `backend/config.env`:
```env
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=deliveroo_clone
DB_PORT=3306

JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

PORT=5000
NODE_ENV=development
```
Create `frontend/.env`
# API Configuration
REACT_APP_API_URL=http://localhost:5001

# Google OAuth Configuration (you'll need to add these from Google Console)
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_here
REACT_APP_GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# App Configuration
REACT_APP_APP_NAME=Deliveroo Clone
REACT_APP_APP_VERSION=1.0.0



## 📱 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/auth/me` - Get current user profile

### Restaurants
- `GET /api/restaurants` - List restaurants with filtering
- `GET /api/restaurants/:id` - Get restaurant details
- `GET /api/restaurants/search/:query` - Search restaurants

### Menu
- `GET /api/menu/:restaurantId` - Get complete restaurant menu (protected)
- `GET /api/menu/:restaurantId/categories` - Get menu categories
- `GET /api/menu/:restaurantId/categories/:categoryId/dishes` - Get dishes by category

## 🎨 UI Components

### Core Components
- **Header**: Sticky navigation with logo, search, and auth links
- **RestaurantCard**: Individual restaurant display with ratings and offers
- **CategoryCarousel**: Horizontal scrolling category navigation
- **PromotionalBanners**: Dynamic promotional content display
- **Basket**: Shopping cart with real-time updates
- **Footer**: Four-column footer with links and app downloads

### Pages
- **HomePage**: Main landing page with filters and restaurant grid
- **RestaurantMenu**: Complete restaurant menu with categories and basket
- **LoginSignup**: Authentication forms with social login options

## 🔧 Customization

### Styling
- **Tailwind CSS**: Custom color palette matching Deliveroo branding
- **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
- **Custom Animations**: Hover effects, transitions, and micro-interactions

### Data
- **Sample Data**: Comprehensive seeding script with realistic restaurant and menu data
- **Image Placeholders**: Placeholder images for development and testing
- **Flexible Schema**: Easy to extend with additional fields and relationships

## 📱 Responsive Design

The application is fully responsive and adapts to:
- **Mobile**: Single-column layout with optimized touch interactions
- **Tablet**: Balanced layout with improved navigation
- **Desktop**: Full two-column layout with sidebar filters


mock login credentials

Email Address -john@example.com
Password - password123

