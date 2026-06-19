import React, { ReactNode } from 'react';
import { Modal, View, Pressable } from 'react-native';
import { Typography } from './Typography';
import { Button } from './Button';

export interface PopupButton {
  text: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  className?: string;
  danger?: boolean;
}

export interface PopupProps {
  isOpen: boolean;
  title: string;
  description?: string;
  icon?: ReactNode;
  buttons: PopupButton[];
  onClose?: () => void;
}

export function Popup({ isOpen, title, description, icon, buttons, onClose }: PopupProps) {
  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Background Overlay */}
      <Pressable 
        className="flex-1 bg-black/50 justify-center items-center px-4"
        onPress={onClose}
      >
        {/* Modal Content */}
        <Pressable 
          className="bg-surface w-full max-w-sm rounded-3xl p-6 items-center shadow-xl border border-border"
          onPress={(e) => e.stopPropagation()} // Prevent touches inside from bubbling up and closing
        >
          {icon && (
            <View className="mb-4">
              {icon}
            </View>
          )}
          
          <Typography variant="h2" className="text-center mb-2">
            {title}
          </Typography>
          
          {description && (
            <Typography variant="body" className="text-center text-text-muted mb-6">
              {description}
            </Typography>
          )}

          {buttons.length > 0 && (
            <View className="flex-row gap-3 w-full justify-center">
              {buttons.map((btn, idx) => (
                <View key={idx} className={`flex-1 ${btn.className || ''}`}>
                  <Button
                    variant={btn.variant || (btn.danger ? undefined : 'primary')}
                    className={btn.danger ? 'bg-red-500' : undefined}
                    onPress={btn.onPress}
                  >
                    {btn.text}
                  </Button>
                </View>
              ))}
            </View>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
