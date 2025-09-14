# 💖 Reconciliation Website

A beautiful, heartfelt website designed to help you make up with your partner. This interactive experience guides them through questions and leads to a romantic reconciliation page with music and photos.

## ✨ Features

- **Personalized Experience**: Asks for your partner's name and uses it throughout
- **Interactive Questions**: Three carefully crafted questions about missing and loving you
- **Special Button Effect**: The "Not much" button shrinks and disappears while "A lot" grows
- **Romantic Apology Page**: A heartfelt written message from you
- **Music & Photos**: Background music with fading photo gallery
- **Beautiful Design**: Modern, romantic styling with animations and effects
- **Responsive**: Works perfectly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites
- A web browser (Chrome, Firefox, Safari, Edge)
- A web server to host the files (or use a local server)

### Setup Instructions

1. **Add Your Photos**
   - Place 3 photos in the `images/` folder
   - Name them: `photo1.jpg`, `photo2.jpg`, `photo3.jpg`
   - Use square photos (400x400px or larger) for best results

2. **Add Your Music**
   - Place your romantic song in the `music/` folder
   - Name it: `romantic-song.mp3`
   - MP3 format recommended, 3-5 minutes duration

3. **Customize the Content**
   - Edit the apology message in `index.html` (lines 67-85)
   - Change "Apiwat" to your name in the questions
   - Modify any text to make it more personal

4. **Host the Website**
   - Upload all files to your web hosting service
   - Or use a local server like Live Server in VS Code
   - Make sure all files maintain their folder structure

## 📁 File Structure

```
love_project/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── images/             # Photo directory
│   ├── photo1.jpg      # First memory photo
│   ├── photo2.jpg      # Second memory photo
│   ├── photo3.jpg      # Third memory photo
│   └── README.md       # Image instructions
├── music/              # Music directory
│   ├── romantic-song.mp3  # Background music
│   └── README.md       # Music instructions
└── README.md           # This file
```

## 🎨 Customization

### Changing Your Name
1. Open `index.html`
2. Find "Apiwat" and replace with your name
3. Save the file

### Modifying the Apology Message
1. Open `index.html`
2. Find the apology content (lines 67-85)
3. Edit the text to make it more personal
4. Save the file

### Styling Changes
1. Open `styles.css`
2. Modify colors, fonts, or animations
3. Save the file

## 🌐 Hosting Options

### Free Hosting Services
- **Netlify**: Drag and drop your folder
- **Vercel**: Connect to GitHub repository
- **GitHub Pages**: Host directly from GitHub
- **Firebase Hosting**: Google's hosting service

### Local Testing
- Use VS Code with Live Server extension
- Or use Python: `python -m http.server 8000`
- Or use Node.js: `npx http-server`

## 💡 Tips for Best Results

1. **Choose Meaningful Photos**: Select photos that represent special moments in your relationship
2. **Pick the Right Music**: Choose a song that's special to both of you
3. **Test Everything**: Make sure all files are in the correct locations
4. **Mobile Friendly**: Test on both desktop and mobile devices
5. **Personal Touch**: Customize the apology message to be genuine and heartfelt

## 🔧 Troubleshooting

### Music Not Playing
- Check that the file is named exactly `romantic-song.mp3`
- Ensure the file is in the `music/` folder
- Some browsers block autoplay - user may need to click to start

### Images Not Showing
- Verify image files are named correctly: `photo1.jpg`, `photo2.jpg`, `photo3.jpg`
- Check that images are in the `images/` folder
- Ensure image files are not corrupted

### Website Not Working
- Check that all files are uploaded to the server
- Verify the folder structure is maintained
- Check browser console for any error messages

## 💝 Final Notes

This website is designed to be a heartfelt gesture of reconciliation. The combination of personal questions, beautiful design, and meaningful content creates a special experience for your partner. Take your time to customize it with your own photos, music, and personal message to make it truly special.

Good luck with your reconciliation! 💕
