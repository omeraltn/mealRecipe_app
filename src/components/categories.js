import {  ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Animated, { FadeInDown } from 'react-native-reanimated';

const Categories = ({categories, activeCategory, setActiveCategory,handleChangeCategory}) => {
  return (
    <Animated.View entering={FadeInDown.duration(500).springify}>
     <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="space-x-4"
      contentContainerStyle={{paddingHorizontal:15}}
     >

     {categories?.map((cat, index)=>{
        let isActive = cat?.strCategory == activeCategory;
        let activeButtonClass = isActive ? " bg-amber-400": "bg-gray-100"
        return(
         <TouchableOpacity
           key={index}
           onPress={()=> setActiveCategory(cat?.strCategory)}
           className="flex items-center space-y-1"
          >
            {/* Yuvarlak görsel alanı ortalandı ve iç boşluğu korundu */}
            <View className={"rounded-full p-[6px] flex items-center justify-center " + activeButtonClass}>
              <Image
                source={{uri: cat?.strCategoryThumb}}
                style={{height: hp(6), width: hp(6)}}
                className="rounded-full"
              />
            </View>
            <Text className="text-neutral-600 font-medium text-center" style={{ fontSize: hp(1.6) }}>
              {cat?.strCategory}
            </Text>
         </TouchableOpacity>
        )
     })}
     </ScrollView>
    </Animated.View>
  )
}

export default Categories