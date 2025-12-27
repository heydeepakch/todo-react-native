import React, { useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import Slider from '@react-native-community/slider';
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';

export default function TaskForm({ onSubmit }: any) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState<Date | null>(null);
  const [priority, setPriority] = useState(1);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSubmit = () => {
    const taskData: any = {
      title,
      description,
      priority: priority || 1,
    };

    // Add deadline if provided (convert to ISO date string)
    if (deadline) {
      taskData.deadline = deadline.toISOString();
    }

    onSubmit(taskData);

    // Reset form
    setTitle('');
    setDescription('');
    setDeadline(null);
    setPriority(1);
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios'); // On Android, picker closes automatically
    if (selectedDate) {
      setDeadline(selectedDate);
    }
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'Select Deadline';
    return date.toLocaleDateString();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        style={styles.input}
      />
      {/* Date Picker Button */}
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.dateButtonText}>📅 {formatDate(deadline)}</Text>
      </TouchableOpacity>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={deadline || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onDateChange}
          minimumDate={new Date()}
        />
      )}

      {/* Priority Slider */}
      <View style={styles.priorityContainer}>
        <Text style={styles.priorityLabel}>Priority: {priority}</Text>
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={5}
          step={1}
          value={priority}
          onValueChange={setPriority}
          minimumTrackTintColor="#007AFF"
          maximumTrackTintColor="#d3d3d3"
          thumbTintColor="#007AFF"
        />
        <View style={styles.priorityLabels}>
          <Text style={styles.priorityLabelSmall}>Low (1)</Text>
          <Text style={styles.priorityLabelSmall}>High (5)</Text>
        </View>
      </View>

      <Button title="Add Task" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: '#f9f9f9',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
  },
  priorityContainer: {
    marginBottom: 20,
    paddingVertical: 10,
  },
  priorityLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  priorityLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  priorityLabelSmall: {
    fontSize: 12,
    color: '#666',
  },
});
