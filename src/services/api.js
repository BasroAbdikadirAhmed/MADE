import axios from 'axios';

// 1. Abuurista Axios Instance (Shuruudda 5.4 ee macallinka)
const api = axios.create({
  baseURL: 'http://localhost:8080/api', 
});

// Interceptor-ka soo qabanaya Token-ka
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// --- MOCK API FUNCTIONS (Kuwa uu Dashboard-ku raadinayo) ---

// 1. Function-ka soo kaxaynaya Tasks-ka qofka login-ka ah
export const mockGetTasks = async (userId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const allTasks = JSON.parse(localStorage.getItem('tasks')) || [];
      const userTasks = allTasks.filter(task => task.userId === userId);
      resolve({ data: userTasks });
    }, 500);
  });
};

// 2. Function-ka kaydinaya Task-ga cusub
export const mockCreateTask = async (taskData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const allTasks = JSON.parse(localStorage.getItem('tasks')) || [];
      const newTask = { 
        id: Date.now(), 
        title: taskData.title, 
        description: taskData.description,
        dueDate: taskData.dueDate,
        priority: taskData.priority,
        completed: false, 
        userId: taskData.userId 
      };
      allTasks.push(newTask);
      localStorage.setItem('tasks', JSON.stringify(allTasks));
      resolve({ data: newTask });
    }, 300);
  });
};

// 3. Function-ka beddelaya marka Done ama Undo la riixo
export const mockToggleTask = async (taskId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const allTasks = JSON.parse(localStorage.getItem('tasks')) || [];
      const updatedTasks = allTasks.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      );
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      resolve({ success: true });
    }, 200);
  });
};

export default api;