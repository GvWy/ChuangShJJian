

import React from 'react';
import { View, Text, Modal } from 'react-native';
import styles from './styles';

interface ToastProps {
  visible: boolean;
  message: string;
}

const Toast: React.FC<ToastProps> = ({ visible, message }) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      pointerEvents="none"
    >
      <View style={styles.container}>
        <View style={styles.toast}>
          <Text style={styles.message}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
};

export default Toast;

