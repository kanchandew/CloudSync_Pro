# Troubleshooting Guide

If the project is not working, follow these steps:

## 1. Install Dependencies

Make sure all dependencies are installed:

```bash
npm install
```

## 2. Start Development Server

Run the development server:

```bash
npm run dev
```

The server should start on `http://localhost:5173` (or another port if 5173 is busy).

## 3. Check Browser Console

Open your browser's developer console (F12) and check for any errors:
- Red error messages indicate JavaScript errors
- Yellow warnings are usually non-critical

## 4. Common Issues

### Issue: Blank White Screen
**Solution:** Check if Tailwind CSS is loading. Make sure `src/index.css` is imported in `src/main.jsx`.

### Issue: Styles Not Loading
**Solution:** 
1. Verify `tailwind.config.js` has the correct content paths
2. Make sure `postcss.config.js` is configured
3. Restart the dev server

### Issue: Components Not Rendering
**Solution:**
1. Check browser console for import errors
2. Verify all component files exist in `src/components/`
3. Check that all imports in `App.jsx` are correct

### Issue: Animations Not Working
**Solution:**
1. Animations are defined in `src/index.css`
2. Make sure CSS is properly loaded
3. Some animations require browser support for CSS animations

## 5. Build for Production

To build for production:

```bash
npm run build
```

Then preview the production build:

```bash
npm run preview
```

## 6. Clear Cache

If issues persist, try:
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again
4. Clear browser cache (Ctrl+Shift+Delete)

## 7. Check Node Version

Make sure you're using Node.js version 16 or higher:

```bash
node --version
```

## Still Not Working?

If the project still doesn't work:
1. Check the terminal output for error messages
2. Share the browser console errors
3. Verify all files are in the correct locations

