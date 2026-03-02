
import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { FontAwesome } from '@expo/vector-icons';

const TabIcon = ({focused, icon, title}: any) => {

    if(focused){
        return (
            <View className='bg-purple-400 min-w-28 min-h-14 rounded-3xl flex flex-row justify-center items-center gap-2 '>
                <FontAwesome name={icon} size={30} color="black"/>
                <Text>{title}</Text>
            </View>
        )
    }
    return (
        <View className='flex flex-col justify-center items-center h-12'>
            <FontAwesome name={icon} size={15} color="gray"/>
        </View>
    )

}

const _layout = () => {
  return <Tabs

            screenOptions={{
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    width: '100%',
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: "center",
                    marginTop: 10
                },
                tabBarStyle: {
                    backgroundColor: "#0f0D23",
                    borderRadius: 50,
                    marginHorizontal: 20,
                    marginBottom: 40,
                    height: 40,
                    position: "absolute",
                    overflow: "hidden",
                    borderWidth: 1,
                    borderColor: "0f0D23",
                }
            }}

        >

            <Tabs.Screen
                name = "index"
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused = {focused}
                            icon = "home"
                            title = "Home"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name = "search"
                options={{
                    title: "Search",
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused = {focused}
                            icon = "search"
                            title = "Search"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name = "saved"
                options={{
                    title: "Saved",
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused = {focused}
                            icon = "bookmark"
                            title = "Saved"
                        />
                    )
                }}
            />
            <Tabs.Screen
                name = "profile"
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused = {focused}
                            icon = "user"
                            title = "Profile"
                        />
                    )
                }}
            />

        </Tabs>
}

export default _layout