
import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, Alert, Platform
} from 'react-native';

import TaskItem from './src/components/TaskItem';

import {
  initDatabase,
  getTasks,
  addTask,
  updateTask,
  deleteTask,
  toggleTask
} from './src/database/database';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    initDatabase()
      .then(loadTasks)
      .catch(error => console.log('Lỗi database:', error));
  }, []);

  const message = (text) => {
    if (Platform.OS === 'web') {
      window.alert(text);
    } else {
      Alert.alert('Thông báo', text);
    }
  };

  // Thêm hoặc cập nhật công việc
  const handleSave = async () => {
    if (!title.trim()) {
      message('Vui lòng nhập tên công việc!');
      return;
    }

    try {
      if (editingId !== null) {
        await updateTask(editingId, title.trim(), description);
        message('Đã cập nhật công việc!');
      } else {
        await addTask(title.trim(), description);
        message('Đã thêm công việc!');
      }

      setTitle('');
      setDescription('');
      setEditingId(null);
      await loadTasks();
    } catch (error) {
      console.log('Lỗi lưu:', error);
      message('Không thể lưu công việc!');
    }
  };

  // Chọn công việc để sửa
  const handleEdit = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description || '');
  };

  // Xóa công việc
  const handleDelete = async (id) => {
    const remove = async () => {
      try {
        await deleteTask(id);

        if (editingId === id) {
          setEditingId(null);
          setTitle('');
          setDescription('');
        }

        await loadTasks();
      } catch (error) {
        console.log('Lỗi xóa:', error);
        message('Không thể xóa công việc!');
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Bạn có chắc muốn xóa công việc này?')) {
        await remove();
      }
    } else {
      Alert.alert(
        'Xác nhận',
        'Bạn có muốn xóa công việc này?',
        [
          { text: 'Hủy', style: 'cancel' },
          {
            text: 'Xóa',
            onPress: remove,
            style: 'destructive'
          }
        ]
      );
    }
  };

  // Đánh dấu hoàn thành
  const handleToggle = async (task) => {
    try {
      await toggleTask(task.id, task.completed !== 1);
      await loadTasks();
    } catch (error) {
      console.log('Lỗi cập nhật trạng thái:', error);
    }
  };

  // Tìm kiếm theo tên hoặc mô tả
  const keyword = search.trim().toLowerCase();

  const filteredTasks = tasks.filter(task => {
    const taskTitle = (task.title || '').toLowerCase();
    const taskDescription = (task.description || '').toLowerCase();

    return (
      taskTitle.includes(keyword) ||
      taskDescription.includes(keyword)
    );
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>QUẢN LÝ CÔNG VIỆC</Text>
        <Text style={styles.subTitle}>
          Theo dõi công việc mỗi ngày
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.heading}>
          {editingId !== null
            ? 'Sửa công việc'
            : 'Thêm công việc mới'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Tên công việc..."
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.input}
          placeholder="Mô tả công việc..."
          value={description}
          onChangeText={setDescription}
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>
            {editingId !== null
              ? 'CẬP NHẬT'
              : '+ THÊM CÔNG VIỆC'}
          </Text>
        </TouchableOpacity>

        {editingId !== null && (
          <TouchableOpacity
            onPress={() => {
              setEditingId(null);
              setTitle('');
              setDescription('');
            }}
          >
            <Text style={styles.cancel}>Hủy chỉnh sửa</Text>
          </TouchableOpacity>
        )}
      </View>

      <TextInput
        style={styles.search}
        placeholder="Tìm kiếm theo tên hoặc mô tả..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.heading}>
        Danh sách công việc ({filteredTasks.length})
      </Text>

      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {search.trim()
              ? 'Không tìm thấy công việc phù hợp'
              : 'Chưa có công việc nào'}
          </Text>
        }
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0fdf4'
  },

  header: {
    backgroundColor: '#15803d',
    padding: 22,
    paddingTop: 45,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold'
  },

  subTitle: {
    color: '#dcfce7',
    marginTop: 5
  },

  form: {
    backgroundColor: '#fff',
    margin: 14,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#bbf7d0'
  },

  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#166534',
    margin: 14
  },

  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10
  },

  saveButton: {
    backgroundColor: '#15803d',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center'
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  cancel: {
    color: '#dc2626',
    textAlign: 'center',
    padding: 10
  },

  search: {
    backgroundColor: '#fff',
    marginHorizontal: 14,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bbf7d0'
  },

  list: {
    padding: 14
  },

  empty: {
    textAlign: 'center',
    color: '#64748b',
    marginTop: 20
  }
});
