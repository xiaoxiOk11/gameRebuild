import { GameThemeColors } from '@/constants/ThemeColors';
import React from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { Dialog, List, Text } from 'react-native-paper';

interface Country {
  code: string;
  name: string;
  flag?: string;
  regex?: string;
  dialCode?: string;
  preg?: string;
  id?: number;
}

interface CountryModalProps {
  visible: boolean;
  onDismiss: () => void;
  countries: Country[];
  selectedCountry: Country | null;
  onSelectCountry: (country: Country) => void;
}

export default function CountryModal({ 
  visible, 
  onDismiss, 
  countries, 
  selectedCountry,
  onSelectCountry 
}: CountryModalProps) {
  const renderCountryItem = ({ item }: { item: Country }) => {
    const isSelected = selectedCountry && selectedCountry.code === item.code;
    
    return (
      <TouchableOpacity
        onPress={() => {
          onSelectCountry(item);
          onDismiss();
        }}
      >
        <List.Item
          title={item.name}
          description={item.code}
          // left={() => (
          //   <View style={{ 
          //     width: 40, 
          //     height: 30, 
          //     justifyContent: 'center', 
          //     alignItems: 'center',
          //     marginRight: 8
          //   }}>
          //     <Text style={{ fontSize: 20 }}>{item.flag || '🏳️'}</Text>
          //   </View>
          // )}
          right={() => isSelected ? (
            <View style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: GameThemeColors.primary,
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 8,
            }}>
              <Text style={{
                color: GameThemeColors.button.primary.text,
                fontSize: 16,
                fontWeight: 'bold',
              }}>✓</Text>
            </View>
          ) : null}
          titleStyle={{ 
            color: isSelected ? GameThemeColors.primary : GameThemeColors.text.primary,
            fontWeight: isSelected ? 'bold' : 'normal'
          }}
          descriptionStyle={{ 
            color: isSelected ? GameThemeColors.primary : GameThemeColors.text.secondary,
            fontWeight: isSelected ? 'bold' : 'normal'
          }}
          style={{
            backgroundColor: isSelected ? 'rgba(0, 255, 136, 0.1)' : 'transparent',
            borderBottomWidth: 1,
            borderBottomColor: isSelected ? GameThemeColors.primary : GameThemeColors.border.primary,
            borderLeftWidth: isSelected ? 4 : 0,
            borderLeftColor: isSelected ? GameThemeColors.primary : 'transparent',
            paddingLeft: isSelected ? 12 : 16,
          }}
        />
      </TouchableOpacity>
    );
  };

  return (
    <Dialog 
      visible={visible} 
      onDismiss={onDismiss}
      style={{
        backgroundColor: GameThemeColors.background.card,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: GameThemeColors.border.primary,
      }}
    >
      <Dialog.Title style={{ 
        color: GameThemeColors.primary,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold'
      }}>
        选择国家/地区
      </Dialog.Title>
      <Dialog.ScrollArea style={{ maxHeight: 400,padding:0 }}>
        <FlatList
          data={countries}
          keyExtractor={(item) => item.code}
          renderItem={renderCountryItem}
          showsVerticalScrollIndicator={false}
         
        />
      </Dialog.ScrollArea>
      <Dialog.Actions style={{ 
        justifyContent: 'center',
        paddingVertical: 16
      }}>
        <TouchableOpacity
          onPress={onDismiss}
          style={{
            backgroundColor: GameThemeColors.button.primary.background,
            paddingHorizontal: 24,
            paddingVertical: 8,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: GameThemeColors.button.primary.border,
          }}
        >
          <Text style={{
            color: GameThemeColors.button.primary.text,
            fontWeight: 'bold',
            fontSize: 14,
          }}>
            取消
          </Text>
        </TouchableOpacity>
      </Dialog.Actions>
    </Dialog>
  );
}
