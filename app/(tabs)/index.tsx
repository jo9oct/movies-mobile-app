
import { Link } from "expo-router";
import { Text, View, Image, ScrollView } from "react-native";
import {images, icons} from "@/constants/images"
import SearchBar from "@/components/searchBar"

export default function Index() {
  return (
    <View className="flex-1  bg-primary">
        <Image source = {images.bg} className="absolute w-full z-0"/>
        <ScrollView className="flex-1 px-5" 
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{
                      minHeight: "100%",
                      paddingBottom: 100
                    }}>
          <Image source = {icons.logo} className="h-20 w-16 mt-20 mb-5 mx-auto"/>
          <View className="flex-1 mt-5">
            <SearchBar/>
          </View>
        </ScrollView>
    </View>
  );
}
