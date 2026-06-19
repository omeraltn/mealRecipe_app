import { StyleSheet, Text, View, Image } from 'react-native'
import React, { useEffect } from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { StatusBar } from 'expo-status-bar';
import Animated, { useSharedValue, withSpring } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

const WelcomeScreen = () => {

const ring1padding = useSharedValue(0);
const ring2padding = useSharedValue(0);

const navigation = useNavigation();

useEffect(()=>{
 ring1padding.value = 0;
 ring2padding.value = 0;

 setTimeout(()=>ring1padding.value = withSpring(ring1padding.value + hp(5)),100);
 setTimeout(()=>ring2padding.value = withSpring(ring2padding.value + hp(5)),200);

setTimeout(()=> navigation.navigate('Home'),2500);

},[])


  return (
    <View className='flex-1 justify-center items-center bg-amber-500 space-y-10'>
   <StatusBar style='light' />
     {/* Logo */}
   <Animated.View className="bg-white/20 rounded-full" style={{padding:ring1padding}}>
      <Animated.View className="bg-white/20 rounded-full" style={{padding:ring2padding}}>
     <Image source={require("../../assets/images/welcome.webp")} style={{height: hp(20), width:hp(20)}} />
    </Animated.View>
   </Animated.View>
   {/* Baslik */}
   <View className="flex items-center space-y-2 ">
  <Text className="font-bold  text-white tracking-widest" style={{fontSize:hp(7)}}>
    Pivok
  </Text>
    <Text className="font-medium text-white tracking-widest" style={{fontSize:hp(2)}}>
    The right address for food
  </Text>
   </View>
    </View>
  )
}

export default WelcomeScreen

const styles = StyleSheet.create({})