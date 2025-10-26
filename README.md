# Inventory & Sales App

A mobile application built with React Native and SQLite for managing inventory and sales operations. This app provides a complete solution for tracking items, customers, and invoices with local data persistence.

## Features

### 🔐 Authentication
- Simple local email/password authentication
- Form validation for secure login
- Default credentials: `asap@gmail.com` / `admin123`

### 🌍 Bilingual Support (English/Arabic)
- Full internationalization (i18n) support
- Language switching in Settings
- Right-to-Left (RTL) layout for Arabic
- Locale-specific formatting
- Persistent language preference
- All UI elements and labels translated

### 🏠 Dashboard
- Summary cards showing:
  - Total number of items
  - Total number of invoices
  - Total number of customers
- Quick navigation to all app sections

### 📦 Item Management
- **Add Item**: Create new items with name, category, price, and quantity
- **Item List**: View all items with edit and delete functionality
- **Item Category**: Manage product categories (add/edit/delete)
- **Inventory**: View stock quantities and inventory values with status indicators

### 👥 Customer Management
- Add, edit, and delete customers
- Customer information: Name, Phone, Email (optional)
- Linked to invoices for relationship tracking

### 💰 Transaction Management
- **Sale Invoice List**: View all invoices with customer details and amounts
- **Create Sale Invoice**:
  - Select customer from dropdown
  - Choose invoice date with date picker
  - Auto-generated invoice number (INV-00001, INV-00002, etc.)
  - Category → Item cascading dropdowns
  - Add multiple line items with quantity and price
  - Automatic calculations:
    - Extended amount (quantity × price)
    - Subtotal
    - VAT (15%)
    - Total due
  - Automatic inventory updates on invoice creation

## Technology Stack

- **React Native** - Cross-platform mobile framework
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - Screen navigation
- **SQLite** - Local database storage
- **Zustand** - Lightweight state management
- **react-native-sqlite-storage** - SQLite integration
- **@react-native-picker/picker** - Dropdown components
- **@react-native-community/datetimepicker** - Date selection
- **react-native-toast-message** - Toast notifications
- **Custom i18n** - Internationalization with locale support
- **Custom Hooks** - useLanguage, useRTL for language management
- **Responsive Utilities** - Adaptive sizing for different screen sizes

## Prerequisites

- Node.js (v18 or higher)
- Yarn package manager
- React Native development environment:
  - For iOS: macOS with Xcode
  - For Android: Android Studio and Android SDK

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/inventory-app.git
   cd inventory-app
   ```

2. **Install dependencies**:
   ```bash
   yarn install
   ```

3. **Install iOS dependencies** (macOS only):
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

## Running the App

### iOS

```bash
yarn ios
```

Or open `ios/InventorySalesApp.xcworkspace` in Xcode and run from there.

### Android

1. Start an Android emulator or connect an Android device

2. Run the app:
   ```bash
   yarn android
   ```

## Project Structure

```
inventory-app/
├── src/
│   ├── screens/              # All screen components
│   │   ├── LoginScreen/
│   │   │   ├── index.tsx    # Login implementation
│   │   │   ├── styles.ts    # Screen styles
│   │   │   └── types.ts     # Screen types
│   │   ├── HomeScreen/      # Dashboard
│   │   ├── SettingsScreen/  # Language & preferences
│   │   ├── items/           # Item management screens
│   │   │   ├── AddItemScreen/
│   │   │   ├── ItemListScreen/
│   │   │   ├── CategoryManagementScreen/
│   │   │   └── InventoryScreen/
│   │   ├── customers/
│   │   │   └── CustomerManagementScreen/
│   │   └── transactions/    # Invoice screens
│   │       ├── InvoiceListScreen/
│   │       └── CreateInvoiceScreen/
│   ├── components/          # Reusable components
│   │   ├── CustomHeader/    # Navigation header with language support
│   │   └── CustomToast.tsx  # Toast notification component
│   ├── database/            # SQLite operations
│   │   ├── db.ts           # Database initialization
│   │   └── operations.ts   # CRUD operations
│   ├── store/              # Zustand state management
│   │   ├── index.ts        # Store exports
│   │   ├── types.ts        # Store types
│   │   ├── useAppStore.ts  # App state (language, theme)
│   │   └── useAuthStore.ts # Authentication state
│   ├── hooks/              # Custom React hooks
│   │   ├── index.ts        # Hook exports
│   │   ├── useLanguage.ts  # Language management hook
│   │   └── useRTL.ts       # RTL layout hook
│   ├── locales/            # Internationalization
│   │   ├── en.json         # English translations
│   │   └── ar.json         # Arabic translations
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   └── utils/              # Utility functions
│       ├── i18n.ts         # Internationalization utilities
│       ├── rtl.ts          # RTL layout utilities
│       ├── responsive.ts   # Responsive sizing utilities
│       ├── colors.ts       # Color system
│       ├── fonts.ts        # Typography system
│       ├── fontSizes.ts    # Font size scales
│       ├── constants.ts    # App constants
│       ├── validation.ts   # Form validation helpers
│       └── calculations.ts # Invoice calculation helpers
├── App.tsx                 # Main app component
└── package.json
```

## Database Schema

### Tables

1. **users** - Authentication
   - id, email, password, created_at

2. **categories** - Product categories
   - id, name, created_at

3. **items** - Inventory items
   - id, name, category_id (FK), price, quantity, created_at

4. **customers** - Customer records
   - id, name, phone, email, created_at

5. **invoices** - Sale invoices
   - id, invoice_number, customer_id (FK), invoice_date, subtotal, vat_amount, total_due, created_at

6. **invoice_items** - Invoice line items
   - id, invoice_id (FK), item_id (FK), quantity, price, extended_amount

## State Management & Architecture

### Zustand State Management
- **useAppStore**: Global app state (language preference, theme settings)
- **useAuthStore**: Authentication state (user session, login status)
- Lightweight, minimal boilerplate compared to Redux
- Type-safe with TypeScript integration

### Custom Hooks
- **useLanguage**: Manages language switching and i18n translations
  - Returns current language and translation function
  - Persists language preference
- **useRTL**: Handles RTL (Right-to-Left) layout for Arabic
  - Returns RTL status and text alignment utilities
  - Automatically adjusts FlexDirection and writing direction

### Internationalization (i18n)
- JSON-based translation files (`en.json`, `ar.json`)
- Translation keys organized by feature/screen
- Dynamic language switching without app restart
- Fallback to English for missing translations
- Number and date formatting per locale

### Responsive Design System
- **Adaptive Sizing**: `wp()` and `hp()` functions for responsive dimensions
- **Font Scaling**: Consistent typography across device sizes
- **Color System**: Centralized color palette in `colors.ts`
- **Font System**: Custom font family support in `fonts.ts`
- **Spacing System**: Consistent padding/margin scales

## Key Features Implementation

### Invoice Calculations
- Extended Amount: `quantity × price`
- Subtotal: Sum of all extended amounts
- VAT: `subtotal × 15%`
- Total Due: `subtotal + VAT`

### Cascading Dropdowns
- Category selection filters available items
- Item selection auto-fills price
- Stock quantity displayed in item dropdown

### Data Validation
- Email format validation
- Phone number format validation
- Required field validation
- Positive number validation
- Integer validation for quantities


## Default Data

The app seeds with default data on first launch:

- **User**: asap@gmail.com / admin123
- **Categories**: Electronics, Furniture, Clothing, Food & Beverages, Stationery

## Business Logic

### Inventory Management
- Items are automatically reduced when invoices are created
- Stock status indicators (In Stock, Low Stock, Out of Stock)
- Inventory value calculations

### Invoice Management
- Auto-generated sequential invoice numbers
- Customer linkage to invoices
- Historical invoice tracking
- VAT calculation (configurable at 15%)

### Data Relationships
- Categories → Items (one-to-many)
- Customers → Invoices (one-to-many)
- Invoices → Invoice Items (one-to-many)
- Items → Invoice Items (one-to-many)

## Troubleshooting

### iOS Build Issues
```bash
cd ios
pod deintegrate
pod install
cd ..
yarn ios
```

### Android Build Issues
```bash
cd android
./gradlew clean
cd ..
yarn android
```

### Database Issues
- Delete the app from the device/simulator
- Reinstall to reinitialize the database

## Development

### Adding New Features
1. Create types in `src/types/index.ts`
2. Add database operations in `src/database/operations.ts`
3. Create screen folder in appropriate `src/screens/` subdirectory with:
   - `index.tsx` - Component implementation
   - `styles.ts` - StyleSheet definitions
   - `types.ts` - Component-specific types
4. Add routes to `src/navigation/AppNavigator.tsx`
5. Add translations to `src/locales/en.json` and `src/locales/ar.json`
6. Use custom hooks (`useLanguage`, `useRTL`) for i18n support
7. Update Zustand stores if new global state needed
### Code Style
- TypeScript strict mode enabled
- Consistent naming conventions (camelCase for variables, PascalCase for components)
- Functional components with hooks
- Proper error handling and user feedback
- Screen-level separation: index.tsx, styles.ts, types.ts
- Use custom hooks for reusable logic
- Leverage responsive utilities (wp, hp) for dimensions
- Follow color and font systems from utils


## License

MIT License
