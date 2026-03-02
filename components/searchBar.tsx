
import { View, Text, TextInput } from 'react-native'
import React from 'react'
import { FontAwesome } from '@expo/vector-icons';

const searchBar = () => {
  return (
    <View className='flex-row items-center bg-dark-200 rounded-full px-5 py-4'>
        <FontAwesome name="search" size={20} color="#ab8bff" />
        <TextInput 
            onPress={() => {}}
            placeholder='"Search'
            value=''
            onChangeText={() => {}}
            placeholderTextColor="a8b5db"
            className='flex-1 ml-2 text-white'
        />
    </View>
  )
}

export default searchBar