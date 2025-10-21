# Portfolio Generator

A dynamic React application that allows users to create professional portfolios by selecting templates and filling out detailed forms. The application generates beautiful, responsive portfolio pages with real-time data from a REST API.

## Features

### 🎨 Template Selection
- Choose from 2 professionally designed portfolio templates
- Preview templates before selection
- Modern, responsive design with interactive elements

### 📝 Multi-Section Form
- **Basic Details**: Company name, personal information
- **Hero Section**: Name, title, tagline, profile image
- **About Section**: Bio, location, skills, social links
- **Services**: Up to 3 services with descriptions
- **Portfolio**: Up to 3 projects with images and details
- **Testimonials**: Client quotes and ratings
- **Blog**: Optional blog post information
- **Contact**: Contact information and message

### 👥 Professionals List
- Display all created portfolios as profile cards
- Search functionality
- Filter by profession, location, and skills
- Sort by name, experience, or rating
- Interactive profile cards with hover effects

### 🖼️ Dynamic Portfolio Pages
- Render selected template with user data
- Responsive design for all devices
- Interactive sections: Hero, About, Skills, Services, Portfolio, Testimonials, Blog, Contact, Footer
- Professional styling with animations

### 🔧 Additional Features
- Edit profile functionality
- Real-time API integration
- Responsive design
- Modern UI/UX with smooth animations
- Error handling and loading states

## Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Custom styling with animations
- **Responsive Design** - Mobile-first approach

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **UUID** - Unique identifier generation

## Project Structure

```
portfolio-generator/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── TemplateSelection.js
│   │   ├── PortfolioForm.js
│   │   ├── ProfessionalsList.js
│   │   ├── PortfolioPage.js
│   │   └── portfolio/
│   │       ├── HeroSection.js
│   │       ├── AboutMe.js
│   │       ├── Skills.js
│   │       ├── Services.js
│   │       ├── Portfolio.js
│   │       ├── Testimonials.js
│   │       ├── Blog.js
│   │       ├── Contact.js
│   │       └── Footer.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── server.js
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Frontend Setup
1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

### Backend Setup
1. Install server dependencies:
```bash
npm install express cors uuid
```

2. Start the API server:
```bash
node server.js
```

The API will be available at `http://localhost:3001`

## API Endpoints

### Portfolios
- `GET /api/portfolios` - Get all portfolios
- `GET /api/portfolios/:id` - Get portfolio by ID
- `POST /api/portfolios` - Create new portfolio
- `PUT /api/portfolios/:id` - Update portfolio
- `DELETE /api/portfolios/:id` - Delete portfolio
- `GET /api/portfolios/filter` - Filter portfolios

### Health Check
- `GET /api/health` - API health status

## Usage

1. **Select Template**: Choose from 2 available templates
2. **Fill Form**: Complete all sections with your information
3. **Submit**: Create your portfolio
4. **View List**: See your profile in the professionals list
5. **View Portfolio**: Click to see your full portfolio page

## Templates

### Template 1
- Modern and clean design
- Yellow hero section
- Testimonials carousel
- Grid portfolio layout
- Contact form

### Template 2
- Split-screen layout
- Masonry portfolio grid
- Timeline skills section
- Blog section
- Enhanced visual hierarchy

## Customization

The application is highly customizable:

- **Styling**: Modify CSS files for different themes
- **Templates**: Add new templates in the template selection
- **Form Fields**: Extend form sections as needed
- **API**: Integrate with different backend services

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Screenshots

The application includes:
- Template selection page with preview cards
- Multi-section form with navigation tabs
- Professionals list with search and filters
- Dynamic portfolio pages with responsive design

## Future Enhancements

- More template options
- Advanced customization features
- User authentication
- Database integration
- Export functionality
- SEO optimization
- Analytics integration

---

Built with ❤️ using React and Express.js

