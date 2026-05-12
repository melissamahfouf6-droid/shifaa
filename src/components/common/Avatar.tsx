import React from 'react';
import { View, Image, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, BorderRadius } from '../../constants/theme';

interface AvatarProps {
  uri?: string;
  name?: string;
  size?: number;
  status?: 'online' | 'offline' | 'busy';
  showStatus?: boolean;
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
  uri,
  name,
  size = 48,
  status,
  showStatus = false,
  style,
}) => {
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    : '?';

  const statusColors = {
    online: Colors.secondary,
    offline: Colors.textMuted,
    busy: Colors.error,
  };

  return (
    <View style={[{ width: size, height: size }, style]}>
      {uri ? (
        <Image
          source={{ uri }}
          style={[
            styles.image,
            { width: size, height: size, borderRadius: size / 2 },
          ]}
        />
      ) : (
        <View
          style={[
            styles.placeholder,
            { width: size, height: size, borderRadius: size / 2 },
          ]}
        >
          <Text style={[styles.initials, { fontSize: size * 0.35 }]}>{initials}</Text>
        </View>
      )}
      {showStatus && status && (
        <View
          style={[
            styles.statusDot,
            {
              width: size * 0.27,
              height: size * 0.27,
              borderRadius: size * 0.135,
              backgroundColor: statusColors[status],
              bottom: 0,
              right: 0,
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    resizeMode: 'cover',
  },
  placeholder: {
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: Colors.primaryDark,
    fontWeight: '600',
  },
  statusDot: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: Colors.white,
  },
});
