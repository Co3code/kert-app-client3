import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

export default function TimerScreen() {
  const [minutes, setMinutes] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  // Circle Math
  const size = 260;
  const strokeWidth = 12;
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  useEffect(() => {
    let interval: any;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isActive) {
      setIsActive(false);
      setTotalSeconds(0);
      alert("Time's up!");
    }
    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  const handleToggle = () => {
    if (isActive) {
      setIsActive(false);
    } else {
      const total = parseInt(minutes || '0') * 60;
      if (total > 0) {
        setTotalSeconds(total);
        setSecondsLeft(total);
        setIsActive(true);
      }
    }
  };

  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 1;
  const strokeDashoffset = circumference - progress * circumference;

  const getColor = () => {
    if (!isActive && secondsLeft === 0) return "#6366f1"; // Blue-ish
    if (progress > 0.5) return "#22c55e"; // Green
    if (progress > 0.2) return "#eab308"; // Yellow
    return "#ef4444"; // Red
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <Text style={styles.title}>Focus Timer</Text>

      <View style={styles.timerWrapper}>
        <Svg width={size} height={size}>
          <Circle
            stroke="#1e293b"
            cx={center}
            cy={center}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <Circle
            stroke={getColor()}
            cx={center}
            cy={center}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation="-90"
            origin={`${center}, ${center}`}
          />
        </Svg>
        <View style={styles.textOverlay}>
          <Text style={[styles.timeText, { color: getColor() }]}>
            {isActive || secondsLeft > 0 ? formatTime(secondsLeft) : "0:00"}
          </Text>
        </View>
      </View>

      {!isActive && (
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Set Minutes"
          placeholderTextColor="#64748b"
          onChangeText={setMinutes}
          value={minutes}
        />
      )}

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: isActive ? '#334155' : '#6366f1' }]} 
        onPress={handleToggle}
      >
        <Text style={styles.buttonText}>{isActive ? 'STOP' : 'START TIMER'}</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#0f172a' 
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f8fafc',
    marginBottom: 50,
    letterSpacing: 1,
  },
  timerWrapper: { 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 50 
  },
  textOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: { 
    fontSize: 54, 
    fontWeight: '200',
    fontVariant: ['tabular-nums']
  },
  input: { 
    backgroundColor: '#1e293b',
    color: '#fff',
    padding: 18, 
    width: 220, 
    borderRadius: 16, 
    textAlign: 'center', 
    fontSize: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155'
  },
  button: { 
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 50,
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1.2
  }
});