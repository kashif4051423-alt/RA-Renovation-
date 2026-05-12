# 🆘 TROUBLESHOOTING GUIDE

## Error: "Failed to resolve import 'framer-motion'"

### ✅ SOLUTION (Choose One)

#### **FASTEST FIX (30 seconds)**
```bash
npm install && npm run dev
```

#### **COMPLETE FIX (2 minutes)**
```bash
# Windows
rmdir /s /q node_modules\.vite .vite dist 2>nul
npm cache clean --force
npm install
npm run dev

# Mac/Linux
rm -rf node_modules/.vite .vite dist
npm cache clean --force
npm install
npm run dev
```

#### **NUCLEAR FIX (5 minutes)**
```bash
# Windows
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev

# Mac/Linux
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## Common Issues & Fixes

### Issue 1: "Cannot find module 'framer-motion'"
**Fix:**
```bash
npm install framer-motion@11.0.0 --force
npm run dev
```

### Issue 2: "Port 5173 already in use"
**Fix:**
```bash
# Kill the process using port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID [PID] /F

# Mac/Linux
lsof -i :5173
kill -9 [PID]

# Then restart
npm run dev
```

### Issue 3: "EACCES: permission denied"
**Fix:**
```bash
# Mac/Linux
sudo npm install
sudo npm run dev
```

### Issue 4: "Module not found" errors
**Fix:**
```bash
npm install
npm cache clean --force
npm run dev
```

### Issue 5: "Vite error: Failed to load config"
**Fix:**
```bash
rm -rf .vite dist
npm run dev
```

---

## Verification Checklist

After running the fix, verify:

- [ ] No red error messages in terminal
- [ ] Terminal shows "ready in XXX ms"
- [ ] Browser opens to http://localhost:5173
- [ ] Website loads without errors
- [ ] Navbar appears and is clickable
- [ ] Animations are smooth
- [ ] Contact form works
- [ ] No console errors (F12 to check)

---

## If Still Not Working

### Step 1: Check Node.js Version
```bash
node --version
# Should be v16 or higher
```

If lower, download from https://nodejs.org

### Step 2: Check npm Version
```bash
npm --version
# Should be 8 or higher
```

Update if needed:
```bash
npm install -g npm@latest
```

### Step 3: Check Internet Connection
- Make sure you're connected to internet
- npm needs to download packages

### Step 4: Check Disk Space
- Need at least 500MB free space
- Check with: `df -h` (Mac/Linux) or `dir` (Windows)

### Step 5: Restart Everything
```bash
# Close terminal
# Restart computer
# Open terminal again
npm install
npm run dev
```

---

## Advanced Troubleshooting

### Clear All Caches
```bash
npm cache clean --force
npm cache verify
```

### Reinstall Node Modules Completely
```bash
# Windows
rmdir /s /q node_modules
del package-lock.json
npm install

# Mac/Linux
rm -rf node_modules package-lock.json
npm install
```

### Check for Conflicting Packages
```bash
npm list
npm audit
npm audit fix
```

### Force Specific Versions
```bash
npm install react@19.2.0 react-dom@19.2.0 framer-motion@11.0.0 --force
```

---

## Performance Issues

### If Website is Slow

1. **Clear browser cache**
   - Chrome: Ctrl+Shift+Delete
   - Firefox: Ctrl+Shift+Delete
   - Safari: Cmd+Shift+Delete

2. **Disable browser extensions**
   - Try in incognito/private mode

3. **Check network tab**
   - F12 → Network tab
   - Look for slow loading resources

4. **Restart dev server**
   ```bash
   # Stop current server (Ctrl+C)
   npm run dev
   ```

---

## Build Issues

### If `npm run build` fails

```bash
# Clean build
rm -rf dist
npm run build

# If still fails
npm install
npm cache clean --force
npm run build
```

### If build is too large
```bash
# Check bundle size
npm run build
# Look at dist folder size

# Optimize
npm install --save-dev vite-plugin-compression
```

---

## Deployment Issues

### If deployment fails

1. **Verify build works locally**
   ```bash
   npm run build
   npm run preview
   ```

2. **Check build output**
   - Should have `dist` folder
   - Should contain `index.html`

3. **Verify all files uploaded**
   - Check hosting provider's file manager

4. **Check domain/DNS**
   - Verify domain points to hosting

---

## Getting Help

### Before asking for help, provide:

1. **Error message** (copy-paste exact error)
2. **Node version** (`node --version`)
3. **npm version** (`npm --version`)
4. **Operating system** (Windows/Mac/Linux)
5. **Steps you've tried**

### Resources

- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Framer Motion**: https://www.framer.com/motion
- **Tailwind CSS**: https://tailwindcss.com
- **npm Help**: https://docs.npmjs.com

---

## Quick Reference

```bash
# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Clean install
npm ci

# Update packages
npm update

# Check for issues
npm audit

# Fix security issues
npm audit fix
```

---

## 🎉 Your Website Should Now Work!

If you've followed these steps and still have issues, the problem is likely:
- Internet connection
- Disk space
- Node.js version
- Firewall/antivirus blocking npm

**Try the "NUCLEAR FIX" option above - it solves 99% of issues!**

---

**Website is production-ready once you see:**
```
✅ VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```
