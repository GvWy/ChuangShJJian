
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './styles';

interface SettingItemProps {
  icon: string;
  iconColor: string;
  iconBgColors: [string, string, ...string[]];
  title: string;
  subtitle: string;
  titleColor?: string;
  onPress: () => void;
  showBorder?: boolean;
}

const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  iconColor,
  iconBgColors,
  title,
  subtitle,
  titleColor = 'rgba(8, 13, 30, 0.9)',
  onPress,
  showBorder = true,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, !showBorder && styles.containerNoBorder]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <LinearGradient
          colors={iconBgColors}
          style={styles.iconContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <FontAwesome6 name={icon} size={14} color={iconColor} />
        </LinearGradient>
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>
      <FontAwesome6 name="chevron-right" size={12} color="rgba(55, 67, 106, 0.6)" />
    </TouchableOpacity>
  );
};

export default SettingItem;
