import React, { useContext, useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { api } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';

export default function TaskScreen() {
  const { token } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await api.get('/tasks', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(res.data);
  };

  const addTask = async (data: any) => {
    await api.post('/tasks', data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  const toggleTask = async (task: any) => {
    await api.put(
      `/tasks/${task._id}`,
      { completed: !task.completed },
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    fetchTasks();
  };

  const deleteTask = async (id: string) => {
    await api.delete(`/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  return (
    <View>
      <TaskForm onSubmit={addTask} />
      <FlatList
        data={tasks}
        keyExtractor={(item: any) => item._id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={() => toggleTask(item)}
            onDelete={() => deleteTask(item._id)}
          />
        )}
      />
    </View>
  );
}
