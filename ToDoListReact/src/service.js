import axios from 'axios';

// הגדרת Config Defaults - כתובת ברירת מחדל של ה-API
axios.defaults.baseURL = 'http://localhost:5114';

// הוספת Interceptor לטיפול בשגיאות ב-Response
axios.interceptors.response.use(
  response => response, // במקרה של הצלחה, מחזיר את ה-response כרגיל
  error => {
    // רישום השגיאה ללוג
    console.error('API Error:', error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default {
  getTasks: async () => {
    const result = await axios.get('/tasks');
    return result.data;
  },

  addTask: async (name) => {
    const result = await axios.post('/tasks', {
      name: name,
      isComplete: false
    });
    return result.data;
  },

  setCompleted: async (id, isComplete, name = '') => {
    const result = await axios.put(`/tasks/${id}`, {
      id: id,
      name: name,
      isComplete: isComplete
    });
    return result.data;
  },

  deleteTask: async (id) => {
    const result = await axios.delete(`/tasks/${id}`);
    return result.data;
  }
};
