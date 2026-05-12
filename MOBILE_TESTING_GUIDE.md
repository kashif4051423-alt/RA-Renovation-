# Mobile Responsiveness Testing Guide

## Quick Test Instructions

### 1. **Browser DevTools Testing**

**Chrome/Edge:**
1. Press `F12` to open DevTools
2. Click the device toggle icon (top-left of DevTools)
3. Select different device presets:
   - iPhone SE (375px)
   - iPhone 12 Pro (390px)
   - iPhone 14 Pro Max (430px)
   - iPad (768px)
   - iPad Pro (1024px)

**Firefox:**
1. Press `Ctrl+Shift+M` to toggle responsive design mode
2. Select device from dropdown or enter custom dimensions

### 2. **Test Breakpoints**

Test these specific widths:
- **320px** - Small mobile (Galaxy S5)
- **375px** - iPhone SE
- **390px** - iPhone 12/13
- **430px** - iPhone 14 Pro Max
- **640px** - Large mobile
- **768px** - Tablet (iPad)
- **1024px** - Large tablet
- **1280px** - Desktop

### 3. **What to Check on Each Device**

#### Mobile (320px - 640px)
- [ ] No horizontal scrolling
- [ ] Text is readable (not too small)
- [ ] Buttons are tappable (min 44px height)
- [ ] Images display correctly
- [ ] Navigation menu works
- [ ] Contact form is usable
- [ ] All sections stack vertically
- [ ] Padding/margins look balanced

#### Tablet (641px - 1024px)
- [ ] Layout transitions smoothly
- [ ] Grid layouts show 2 columns where appropriate
- [ ] Images scale properly
- [ ] Spacing is balanced
- [ ] All content is visible

#### Desktop (1025px+)
- [ ] Full layout displays
- [ ] Grid layouts show 3-4 columns
- [ ] Hover effects work
- [ ] Animations are smooth
- [ ] Maximum width constraints applied

### 4. **Component-Specific Tests**

#### Contact Section
- [ ] Form fields are properly sized
- [ ] Labels are readable
- [ ] Submit button is tappable
- [ ] Success/error messages display correctly
- [ ] Social icons are properly sized

#### Testimonials Section
- [ ] Carousel displays correctly
- [ ] Navigation buttons are accessible
- [ ] Client image displays properly
- [ ] Quote text is readable
- [ ] Indicators are visible

#### Projects Section
- [ ] Project cards display at correct heights
- [ ] Project titles are readable
- [ ] Location text is visible
- [ ] Category badges display correctly
- [ ] Hover effects work on desktop

#### Services Section
- [ ] Service cards stack properly
- [ ] Icons are visible
- [ ] Descriptions are readable
- [ ] "Learn More" buttons are tappable

#### Footer
- [ ] Links are organized properly
- [ ] Contact info is readable
- [ ] Social icons are tappable
- [ ] Copyright text is visible

### 5. **Performance Checks**

- [ ] Page loads quickly on mobile
- [ ] No layout shifts (CLS)
- [ ] Animations are smooth (60fps)
- [ ] Images load properly
- [ ] No console errors

### 6. **Touch Interaction Tests**

- [ ] All buttons respond to tap
- [ ] Links are easily clickable
- [ ] Form inputs are accessible
- [ ] Carousel navigation works
- [ ] Menu opens/closes smoothly

### 7. **Orientation Tests**

- [ ] Portrait mode displays correctly
- [ ] Landscape mode displays correctly
- [ ] Layout adapts when rotating device
- [ ] No content is cut off

### 8. **Real Device Testing**

Test on actual devices if possible:
- [ ] iPhone (iOS)
- [ ] Android phone
- [ ] iPad/Tablet
- [ ] Different screen sizes

### 9. **Common Issues to Watch For**

❌ **Horizontal scrolling** - Content should fit within viewport
❌ **Text too small** - Should be readable without zooming
❌ **Buttons too small** - Should be at least 44px × 44px
❌ **Images cut off** - Should scale properly
❌ **Overlapping elements** - Should stack properly
❌ **Form fields too narrow** - Should be easily usable
❌ **Navigation hidden** - Should be accessible on mobile

### 10. **Testing Checklist**

```
Mobile (320px)
- [ ] Hero section
- [ ] About section
- [ ] Services section
- [ ] Projects section
- [ ] Testimonials section
- [ ] Contact form
- [ ] Footer

Tablet (768px)
- [ ] All sections
- [ ] Grid layouts
- [ ] Images
- [ ] Navigation

Desktop (1280px)
- [ ] Full layout
- [ ] Hover effects
- [ ] Animations
- [ ] Maximum width
```

### 11. **Browser Console Check**

1. Open DevTools (F12)
2. Go to Console tab
3. Check for errors (red messages)
4. Check for warnings (yellow messages)
5. Should see no errors related to styling or layout

### 12. **Lighthouse Audit**

1. Open DevTools
2. Go to Lighthouse tab
3. Run audit for Mobile
4. Check scores:
   - Performance: 80+
   - Accessibility: 90+
   - Best Practices: 90+
   - SEO: 90+

---

## Quick Test URL

**Local Development:**
```
http://localhost:5175/
```

**Hard Refresh (clear cache):**
```
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

---

## Reporting Issues

If you find any mobile responsiveness issues:

1. Note the device/screen width
2. Take a screenshot
3. Describe what's wrong
4. Note which component is affected
5. Report with browser and OS info

---

## Success Criteria

✅ All components display correctly on mobile
✅ No horizontal scrolling
✅ All text is readable
✅ All buttons are tappable
✅ Forms are usable
✅ Navigation works
✅ No console errors
✅ Smooth animations
✅ Fast loading

---

**Last Updated:** May 12, 2026
