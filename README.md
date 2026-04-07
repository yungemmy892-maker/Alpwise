# Alpwise – Bookkeeping Made Simple & Smart

A modern, single-page bookkeeping application built for Nigerian freelancers, small businesses, and entrepreneurs. Alpwise helps you track income and expenses, generate financial reports, and manage your money with confidence.

![Status](https://img.shields.io/badge/status-active-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue) ![Version](https://img.shields.io/badge/version-1.0.0-blue)

---

## 🚀 Features

### 📊 **Live Dashboard**
- Real-time balance, income, and expense overview
- Visual income vs. expense charts powered by Chart.js
- Recent transaction history at a glance
- Personalized greeting based on time of day

### 💸 **Transaction Tracking**
- Log income and expenses with categories and dates
- Search and filter transactions by type or keyword
- Organized transaction table view (desktop) / card view (mobile)
- Quick deletion of transactions
- Category-based organization

### 📈 **Monthly Reports**
- Automatically summarize finances by month
- View spending by category
- Track trends and spending patterns
- Monthly transaction history
- Net profit calculation

### 🔐 **Secure & Private**
- Encrypted local storage (localStorage)
- Individual user accounts
- Password protection (minimum 8 characters)
- Data persists across browser sessions
- Account deletion with confirmation

### 📱 **Responsive Design**
- Works seamlessly on desktop, tablet, and mobile
- Bottom navigation for mobile app experience
- Adaptive layouts for all screen sizes
- Touch-friendly interface

### ⚙️ **Account Management**
- User profile customization
- Password change functionality
- Settings panel for personalization
- Easy logout functionality

---

## 🎯 Key Components

### Pages

1. **Landing Page** (`#landing`)
   - Marketing materials
   - Feature highlights
   - Pricing information
   - Call-to-action buttons

2. **Authentication Pages**
   - **Sign Up** (`#signup`) - Create new account with email & password
   - **Login** (`#login`) - Log in with credentials
   - **Forgot Password** (`#forgot-password`) - Password reset flow

3. **Application Pages** (Dashboard)
   - **Dashboard** (`#dashboard`) - Financial overview & charts
   - **Transactions** (`#transactions`) - Transaction management
   - **Reports** (`#reports`) - Monthly financial summaries
   - **Settings** (`#settings`) - Profile & account management

---

## 🛠️ Technical Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **JavaScript (ES6+)** - Application logic
- **Chart.js** - Data visualization

### Architecture
- **Single-Page Application (SPA)** - Fast navigation without page reloads
- **Client-Side Storage** - localStorage for data persistence
- **Component-Based UI** - Modular page system
- **Responsive Design** - Mobile-first approach

### Key Libraries
- **Chart.js** (`https://cdn.jsdelivr.net/npm/chart.js`) - Interactive charts
- **Google Fonts** - Syne & DM Sans typography

---

## 📋 Installation & Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required (fully client-side)

### Quick Start

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd Alpwise
   ```

2. **Open the application**
   ```bash
   # Option 1: Direct file
   open Alpwise.html
   
   # Option 2: Local server (Python 3)
   python -m http.server 8000
   # Then visit: http://localhost:8000
   ```

3. **Start exploring**
   - Click "Start free" to create an account
   - Enter your details and password (min 8 characters)
   - Access your dashboard and start tracking finances

---

## 💾 Data Structure

### State Object
```javascript
{
  user: {
    firstName: "string",
    lastName: "string",
    email: "string"
  },
  transactions: [
    {
      id: number,
      type: "income" | "expense",
      amount: number,
      desc: string,
      category: string,
      date: "YYYY-MM-DD"
    }
  ],
  filter: "all" | "income" | "expense",
  nextId: number,
  charts: {} // Chart.js instances
}
```

### Storage
- **Key**: `alpwise-state`
- **Format**: JSON string in localStorage
- **Auto-saved**: After every transaction/profile change

---

## 🎨 Design System

### Color Palette
- **Primary Accent**: `#00e5a0` (Green)
- **Secondary**: `#4f8ef7` (Blue)
- **Error**: `#ff5f5f` (Red)
- **Background**: `#0a0d14` (Dark)
- **Surface**: `#1c2235` (Darker surface)
- **Text**: `#e8ecf4` (Light)

### Typography
- **Headings**: Syne (800, 700, 600)
- **Body**: DM Sans (500, 400, 300)
- **Font Size**: 15px base
- **Line Height**: 1.6

### Spacing & Radius
- **Border Radius**: 14px (large), 8px (small)
- **Padding**: Consistent 24px margins

---

## 📱 Responsive Breakpoints

- **Mobile**: ≤ 400px
- **Small Phones**: 400px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

---

## 🔑 Key Functions

### Navigation
- `showPage(id)` - Switch between pages
- `toggleSidebar()` - Mobile sidebar toggle
- `closeSidebar()` - Close mobile sidebar

### Authentication
- `doSignup()` - Create account with validation
- `doLogin()` - Log in with email & password
- `doLogout()` - Log out and clear data
- `changePassword()` - Update password
- `requestPasswordReset()` - Initialize password reset

### Transactions
- `addTransaction()` - Add income/expense
- `deleteTransaction(id)` - Remove transaction
- `filterTxns(type, btn)` - Filter by type
- `renderTransactions()` - Render transaction list

### Reports
- `renderReports()` - Generate monthly report
- `initReportMonths()` - Initialize month selector
- `renderDashboardChart(income, expenses)` - Draw Chart.js visualization

### Utilities
- `validateEmail(el)` - Email validation
- `validatePassword(el)` - Password validation
- `validateName(el)` - Name validation
- `validateAmount(el)` - Amount validation
- `showAlert(el, type, msg)` - Show alert message
- `setLoading(btn, isLoading)` - Show/hide loading state

### Storage
- `storage.save()` - Save state to localStorage
- `storage.load()` - Load state from localStorage
- `storage.clear()` - Clear all saved data

---

## 🚀 Usage Guide

### Creating an Account
1. Click **"Start free"** on the landing page
2. Fill in:
   - First Name (min 2 characters)
   - Last Name (min 2 characters)
   - Email (valid format)
   - Password (min 8 characters)
   - Confirm Password (must match)
3. Click **"Create account"**
4. You'll be logged in to your dashboard

### Adding Transactions
1. Click **"+ Add transaction"** button
2. Select transaction type (Income/Expense)
3. Enter amount (positive number)
4. Add description (e.g., "Client Invoice #043")
5. Choose category (Sales, Rent, Utilities, etc.)
6. Select date
7. Click **"Add transaction"**

### Viewing Reports
1. Navigate to **"Reports"** section
2. Select desired month from dropdown
3. View:
   - Total income and expenses
   - Net profit calculation
   - Spending by category (bar chart)
   - All transactions for the month

### Managing Profile
1. Go to **"Settings"**
2. Update profile information
3. Change password
4. Delete account (with confirmation)

---

## 🧪 Testing

### Demo Mode
- Click **"View demo"** on landing page
- Access pre-populated dashboard with sample transactions
- Try all features without creating an account

### Test Account
- Email: `test@example.com`
- Password: `Password123`
- Auto-created after first signup

### Sample Transactions (Included)
- Client Invoice #043 (₦150,000 income)
- Office Rent (₦85,000 expense)
- NEPA Bill (₦12,500 expense)
- Consulting Fee (₦200,000 income)

---

## 📊 Form Validation

### Error Handling
- Real-time field validation
- Red border on invalid fields
- Hover tooltips showing error messages
- Alert messages for form-level errors

### Validation Rules
- **Email**: RFC-compliant format
- **Password**: Minimum 8 characters
- **Names**: Minimum 2 characters
- **Amount**: Positive numbers only
- **Description**: Required field
- **Date**: Required field

---

## 🔒 Security Notes

### Current Implementation
- Client-side validation only
- localStorage for data storage
- No server communication
- No authentication server

### Recommended for Production
- Implement backend authentication
- Use HTTPS for data transmission
- Hash passwords before storage
- Implement rate limiting
- Add audit logging
- Use secure session tokens

---

## 🎯 Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | Latest | ✅ Full |
| Firefox | Latest | ✅ Full |
| Safari | Latest | ✅ Full |
| Edge | Latest | ✅ Full |
| IE11 | - | ❌ Not supported |

---

## 📦 File Structure

```
Alpwise/
├── Alpwise.html      # Main HTML document
├── script.js         # Application logic (3,000+ lines)
├── style.css         # Styling & responsive design
├── README.md         # This file
└── .gitignore        # Git ignore rules
```

### File Sizes
- **Alpwise.html**: ~30KB
- **script.js**: ~45KB
- **style.css**: ~25KB
- **Total**: ~100KB

---

## 🚀 Performance Optimizations

- Minimal external dependencies (Chart.js only)
- CSS custom properties for theming
- Debounced resize handlers
- Efficient DOM manipulation
- Local caching of computed values

---

## 🐛 Known Limitations

1. **Data Storage**: Limited to browser localStorage (~5-10MB)
2. **No Backend**: No data synchronization across devices
3. **Single User**: Per-browser instance (not multi-user)
4. **No Export**: Can't export data to CSV/PDF yet
5. **No Recurring**: No recurring transaction templates
6. **No Categories**: Fixed category list (customization not available)

---

## 🔄 Future Roadmap

- [ ] Cloud sync with backend
- [ ] Multi-device support
- [ ] CSV/PDF export
- [ ] Recurring transactions
- [ ] Custom categories
- [ ] Budget tracking
- [ ] Financial goals
- [ ] Mobile app (React Native)
- [ ] API for integrations
- [ ] Multi-currency support
- [ ] Advanced analytics
- [ ] Invoice generation

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -m 'Add improvement'`)
4. Push to branch (`git push origin feature/improvement`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see LICENSE file for details.

---

## 👥 Support

### Getting Help
- Check the documentation above
- Review inline code comments
- Check browser console for errors (F12)
- Test with sample data first

### Reporting Issues
- Document the steps to reproduce
- Include browser version and OS
- Share console error messages
- Provide screenshot if applicable

---

## 🎉 Acknowledgments

Built with ❤️ in Nigeria for Nigerian businesses and freelancers.

### Technologies Used
- HTML5, CSS3, JavaScript ES6+
- Chart.js for visualizations
- Google Fonts for typography
- Browser APIs (localStorage, Date, etc.)

---

## 📧 Contact

**Project**: Alpwise - Bookkeeping Made Simple & Smart
**Purpose**: Personal project for tracking finances
**Version**: 1.0.0
**Last Updated**: April 7, 2026

---

## 📚 Additional Resources

### Related Documentation
- [Chart.js Documentation](https://www.chartjs.org/)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)

### Best Practices
- Keep passwords secure (8+ characters, mix of types)
- Regularly backup data (export/screenshot)
- Clear browser cache if experiencing issues
- Use latest browser version for best experience

---

**Alpwise** - Your Personal Bookkeeping Companion  
Built for simplicity, designed for clarity, trusted by your business.
