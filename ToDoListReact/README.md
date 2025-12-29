# TodoList - Client (Frontend)

## תיאור
אפליקציית React לניהול משימות (To-Do List) עם ממשק משתמש אינטראקטיבי.

## טכנולוגיות
- **React 18.2** - ספריית UI
- **Axios** - HTTP Client לתקשורת עם ה-API
- **React Scripts** - כלי בנייה

## התקנה והרצה

### דרישות מוקדמות
- Node.js + npm

### צעדים

1. התקן תלויות:
```bash
npm install
```

2. הרץ את הפרויקט:
```bash
npm start
```

האפליקציה תיפתח אוטומטית ב: `http://localhost:3000`

3. (בנייה עבור Production)
```bash
npm run build
```

## תכונות

- ✅ הצגת כל המשימות
- ✅ הוספת משימה חדשה
- ✅ סימון משימה כהושלמה
- ✅ מחיקת משימה
- ✅ ממשק משתמש יפה וארגוני

## הגדרות

### API Server URL
כתובת ה-API מוגדרת ב-`src/service.js`:
```javascript
axios.defaults.baseURL = 'http://localhost:5114';
```
ישתנה ל-Production URL כנדרש.

## בנייה
```bash
npm run build
```
יצור תיקיית `build/` עם קבצים סטטיים מוכנים לפי Deployment.
