# 📋 Angular Dynamic Forms Application

A powerful and intuitive form builder application built with Angular 20 and Tailwind CSS. Create, manage, and analyze custom forms with a modern, responsive interface.

![Angular](https://img.shields.io/badge/Angular-20.3-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## ✨ Features

### 🔧 Admin Panel
- **Form Builder**: Create dynamic forms with drag-and-drop field management
- **Form Editor**: Edit and update existing forms
- **Dashboard**: Overview of all forms and their statistics
- **Response Management**: View and analyze form submissions
- **Statistics**: Comprehensive analytics and insights

### 👤 User Features
- **Form Viewer**: Clean, responsive form rendering
- **Real-time Validation**: Instant feedback on form inputs
- **Multiple Field Types**: Support for various input types

### 🎨 Field Types Supported
- Text Input
- Email
- Number
- Textarea
- Select/Dropdown
- Radio Buttons
- Checkboxes
- Date Picker
- And more...

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

### Installation

1. Clone the repository
```bash
git clone https://github.com/zinebni/angular-forms-app.git
cd angular-forms-app
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

## 📁 Project Structure

```
form_app/
├── src/
│   ├── app/
│   │   ├── admin/               # Admin panel components
│   │   │   ├── dashboard/       # Dashboard overview
│   │   │   ├── form-builder/    # Form creation interface
│   │   │   ├── form-editor/     # Form editing interface
│   │   │   ├── form-responses/  # Response management
│   │   │   └── form-stats/      # Statistics and analytics
│   │   ├── user/                # User-facing components
│   │   │   └── form-viewer/     # Form display and submission
│   │   ├── models/              # TypeScript interfaces and models
│   │   ├── services/            # Business logic and API services
│   │   └── shared/              # Reusable components
│   │       └── components/
│   │           ├── button/
│   │           ├── card/
│   │           ├── input/
│   │           └── select/
│   └── ...
└── ...
```

## 🛠️ Built With

- **[Angular 20](https://angular.io/)** - Modern web framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[RxJS](https://rxjs.dev/)** - Reactive programming library
- **Angular Reactive Forms** - Dynamic form handling

## 💡 Key Concepts

### Reactive Forms
This application leverages Angular's powerful Reactive Forms module for:
- Dynamic form generation
- Real-time validation
- Complex form logic
- Type-safe form handling

### Local Storage
- Forms and responses are persisted using browser's Local Storage
- No backend required for demo purposes
- Easy to extend with API integration

### Standalone Components
Built with Angular's modern standalone component architecture for:
- Better tree-shaking
- Simplified module management
- Improved performance

## 📝 Usage

### Creating a Form

1. Navigate to the Form Builder
2. Add a title and description
3. Add fields using the field type selector
4. Configure each field (label, validation, options)
5. Save and publish your form

### Viewing Responses

1. Go to Form Responses
2. Select a form to view its submissions
3. Export or analyze the data

### Checking Statistics

1. Access Form Stats from the dashboard
2. View response rates, completion times, and more
3. Visualize data with charts and graphs

## 🧪 Running Tests

```bash
# Run unit tests
npm test

# Run tests with coverage
npm test -- --code-coverage
```

## 🏗️ Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run unit tests |
| `npm run watch` | Build in watch mode |



## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

Your Name - [@zinebni](https://github.com/zinebni)

## 🙏 Acknowledgments

- Angular team for the amazing framework
- Tailwind CSS for the beautiful styling utilities
- The open-source community

---

⭐ If you found this project helpful, please give it a star!

**Happy Form Building!** 🎉
