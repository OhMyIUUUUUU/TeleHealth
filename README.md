# 🏥 Telehealth Application

A modern, responsive telehealth web application built with React, TypeScript, and Tailwind CSS. This application provides a complete healthcare management system with appointment booking, medical records, prescriptions, video consultations, and more.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.17-38bdf8)
![Vite](https://img.shields.io/badge/Vite-7.2.2-646cff)

## ✨ Features

### 🔐 Authentication
- **Signup/Login** - Local storage-based authentication
- **Password Strength Indicator** - Real-time password validation
- **Session Management** - Persistent login sessions
- **Protected Routes** - Secure dashboard access

### 📊 Dashboard
- **Overview Cards** - Quick stats (Appointments, Records, Prescriptions, Notifications)
- **Next Appointment** - Upcoming appointment details with quick actions
- **Active Prescriptions** - Current medications at a glance
- **Notifications Center** - Real-time alerts and reminders
- **Collapsible Sidebar** - Minimize/expand navigation (icon-only or full view)

### 📅 Appointments
- **Book Appointment** - Select doctor, date, time, and appointment type
- **My Appointments** - View all appointments with filtering (All, Upcoming, Completed)
- **Appointment Details** - Full appointment information with join/cancel options
- **Video/In-Person** - Choose between virtual or physical consultations

### 📹 Virtual Consultation
- **Video Call Interface** - Mock video consultation room
- **Real-time Chat** - Message your doctor during consultation
- **File Upload** - Share medical documents during call
- **Call Controls** - Mute, camera, and end call options

### 📋 Medical Records
- **Record History** - View all medical records and documents
- **Record Details** - Detailed view with doctor notes and test results
- **Download Reports** - Export medical records
- **Categorized Records** - Lab results, imaging, checkups

### 💊 Prescriptions
- **Prescription List** - View all active and past prescriptions
- **Prescription Details** - Full medication information
- **Refill Requests** - Request prescription refills
- **Download Prescriptions** - Export prescription documents

### ✉️ Messaging
- **Doctor Chat** - Real-time messaging with healthcare providers
- **Conversation List** - View all active conversations
- **Unread Badges** - Track unread messages
- **Message History** - Complete conversation history

### 🔔 Notifications
- **Notification Center** - Centralized alerts and reminders
- **Unread Indicators** - Visual badges for new notifications
- **Notification Types** - Appointments, prescriptions, messages
- **Mark as Read** - Manage notification status

### 👤 Profile & Settings
- **Personal Information** - Edit profile details
- **Change Password** - Update account security
- **Profile Photo** - Upload user avatar
- **Account Management** - View account information

### ❓ Help & Support
- **FAQs** - Frequently asked questions
- **Contact Methods** - Email, phone, live chat support
- **Quick Answers** - Common troubleshooting

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Telehealth1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
Telehealth1/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   └── DashboardLayout.tsx  # Main layout with collapsible sidebar
│   ├── data/               # Mock data
│   │   └── mockData.ts     # Sample data for development
│   ├── pages/              # Page components
│   │   ├── Signup.tsx      # Registration page
│   │   ├── Login.tsx       # Login page
│   │   ├── DashboardHome.tsx # Main dashboard
│   │   ├── appointments/   # Appointment pages
│   │   ├── consultation/    # Video consultation
│   │   ├── medical-records/ # Medical records
│   │   ├── prescriptions/  # Prescriptions
│   │   ├── messages/       # Messaging
│   │   ├── notifications/   # Notifications
│   │   ├── profile/        # User profile
│   │   └── help/           # Help & support
│   ├── App.tsx             # Main app component with routes
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── package.json
├── vite.config.ts          # Vite configuration
└── README.md
```

## 🎨 Design Features

### Responsive Design
- **Mobile First** - Optimized for all screen sizes
- **Flexible Grid Layouts** - CSS Grid with `fr` units for fluid layouts
- **Collapsible Sidebar** - 250px expanded, 80px collapsed
- **Adaptive Components** - Components adjust to screen size

### Color Scheme
- **Primary**: Green-600 (#059669)
- **Background**: Lime gradient (lime-200 → lime-100 → green-50)
- **Cards**: White with rounded corners
- **Accents**: Blue, Purple, Pink for different categories

### UI Components
- **Modern Cards** - Rounded corners, shadows, hover effects
- **Smooth Transitions** - 300ms animations throughout
- **Icon System** - Emoji icons for visual clarity
- **Tooltips** - Hover tooltips in collapsed sidebar

## 🔧 Technologies Used

- **React 19.2.0** - UI library
- **TypeScript 5.9.3** - Type safety
- **Tailwind CSS 4.1.17** - Utility-first CSS framework
- **React Router DOM 7.9.5** - Client-side routing
- **Vite 7.2.2** - Build tool and dev server

## 💾 Data Storage

The application uses **localStorage** for data persistence:

- **Users** - Registered user accounts
- **Logged In User** - Current session
- **Appointments** - Booked appointments
- **Medical Records** - Health records (mock data)
- **Prescriptions** - Medication records (mock data)

### Example localStorage Structure:
```javascript
// Users
users: [{ email: "user@example.com", password: "password123" }]

// Current Session
loggedInUser: { email: "user@example.com" }

// Appointments
appointments: [{ id, doctorId, date, time, type, status, ... }]
```

## 🎯 Usage Guide

### Creating an Account

1. Navigate to the signup page
2. Enter your email and password
3. Confirm your password
4. Click "Create Account"
5. You'll be redirected to the login page

### Logging In

1. Enter your registered email and password
2. Click "Sign In"
3. You'll be redirected to the dashboard

### Booking an Appointment

1. Click "Book Appointment" in the sidebar
2. Select a doctor from the list
3. Choose a date and time slot
4. Select appointment type (Video Call or In-Person)
5. Add optional notes
6. Click "Book Appointment"

### Using the Collapsible Sidebar

- **Expand**: Click the chevron button (←) to show full sidebar with labels
- **Collapse**: Click the chevron button (→) to minimize to icon-only view
- **Tooltips**: Hover over icons in collapsed mode to see labels
- **Navigation**: All buttons remain functional in both states

## 🛣️ Routes

| Route | Description |
|-------|-------------|
| `/` | Redirects to `/signup` |
| `/signup` | User registration |
| `/login` | User login |
| `/dashboard` | Main dashboard |
| `/book-appointment` | Book new appointment |
| `/appointments` | View all appointments |
| `/appointments/:id` | Appointment details |
| `/consultation` | Video consultation room |
| `/medical-records` | Medical records list |
| `/medical-records/:id` | Record details |
| `/prescriptions` | Prescriptions list |
| `/prescriptions/:id` | Prescription details |
| `/messages` | Doctor messaging |
| `/notifications` | Notifications center |
| `/profile` | User profile settings |
| `/help` | Help & support |

## 🎨 Key Features Explained

### Collapsible Sidebar
- **Expanded State**: 250px width, shows icons + text labels
- **Collapsed State**: 80px width, shows icons only with tooltips
- **Smooth Transitions**: 300ms animations
- **Responsive**: Hidden on mobile, visible on desktop (lg breakpoint)

### Flexible Grid Layouts
- **Dashboard Grid**: `grid-cols-[250px_1fr]` or `grid-cols-[80px_1fr]` (responsive)
- **Stats Grid**: `grid-cols-2` (mobile) → `grid-cols-4` (desktop)
- **Content Grid**: `grid-cols-1` (mobile) → `grid-cols-[2fr_1fr]` (desktop)
- **No Fixed Widths**: Uses `fr` units for flexible sizing

## 🐛 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Adding New Features

1. Create component in appropriate folder (`src/pages/` or `src/components/`)
2. Add route in `src/App.tsx`
3. Add navigation item in `src/components/DashboardLayout.tsx`
4. Update mock data in `src/data/mockData.ts` if needed

## 📝 Notes

- **No Backend**: This is a frontend-only application using localStorage
- **Mock Data**: Medical records and prescriptions use mock data
- **No Real Video**: Video consultation is a mockup interface
- **Local Storage**: All data persists in browser localStorage
- **No API Calls**: All functionality is client-side

## 🔮 Future Enhancements

- [ ] Real backend API integration
- [ ] Actual video call with WebRTC
- [ ] Push notifications
- [ ] Payment integration
- [ ] Insurance management
- [ ] Email/SMS reminders
- [ ] File storage for medical documents
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Export health data (PDF/CSV)

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@telehealth.com or visit the Help & Support page in the application.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
