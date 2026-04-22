const { formatTime } = require('../../utils/util');

Page({
  data: {
    inputValue: '',
    todos: [],
    today: '',
    totalCount: 0,
    completedCount: 0,
  },

  onLoad() {
    const todos = wx.getStorageSync('todos') || [];
    this.updateTodos(todos);
    this.setData({ today: formatTime(new Date()).split(' ')[0] });
  },

  onInputChange(event) {
    this.setData({
      inputValue: event.detail.value,
    });
  },

  addTodo() {
    const title = this.data.inputValue.trim();
    if (!title) {
      wx.showToast({
        title: '请输入待办事项',
        icon: 'none',
      });
      return;
    }

    const todos = [
      {
        id: Date.now(),
        title,
        done: false,
        createdAt: formatTime(new Date()),
      },
      ...this.data.todos,
    ];

    this.updateTodos(todos);
    this.setData({ inputValue: '' });
  },

  toggleTodo(event) {
    const { id } = event.currentTarget.dataset;
    const todos = this.data.todos.map(item => {
      if (item.id === id) {
        return { ...item, done: !item.done };
      }
      return item;
    });

    this.updateTodos(todos);
  },

  removeTodo(event) {
    const { id } = event.currentTarget.dataset;
    const todos = this.data.todos.filter(item => item.id !== id);
    this.updateTodos(todos);
  },

  clearDone() {
    const todos = this.data.todos.filter(item => !item.done);
    this.updateTodos(todos);
  },

  goToLogs() {
    wx.navigateTo({
      url: '/pages/logs/logs',
    });
  },

  updateTodos(todos) {
    const completedCount = todos.filter(item => item.done).length;
    wx.setStorageSync('todos', todos);
    this.setData({
      todos,
      totalCount: todos.length,
      completedCount,
    });
  },
});
