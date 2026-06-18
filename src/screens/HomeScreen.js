import { StyleSheet, Text, View, ScrollView, Image, TextInput } from 'react-native'
import React, { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { BellIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline';
import { categoryData, mealData } from '../constants';
import Categories from '../components/categories';  
import Recipes from '../components/recipes';
import axios from 'axios';

const HomeScreen = () => {
   
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('Beef')
  const [meals, setMeals] = useState([])

useEffect(()=>{
 getCategories();
 getRecipes();

},[])


const getCategories = async ()=>{

 try {
   
  const response = await axios.get('https://www.themealdb.com/api/json/v1/1/categories.php');
  
  if(response && response?.data){
   setCategories(response?.data?.categories);
  }

 } catch (error) {
  console.log(error?.message);
  
 }

}

const getRecipes = async (category = "Beef") =>{
  try{
    const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    
    if(response && response.data){
      setMeals(response?.data?.meals);
    }

  }
  catch(error){
  console.log(error.message);

  }
}

  const handleChangeCategory = category => {
    getRecipes(category);
    setActiveCategory(category);
    setMeals([])
    
  } 
  return (
    <View className="flex-1 bg-white ">
      <StatusBar barStyle="dark-content"/>
      <ScrollView 
       showsHorizontalScrollIndicator={false}
       contentContainerStyle={{
        paddingBottom: 50,
        paddingTop: hp(6),
        gap:hp(2)
       }}
      >

       {/* Avatar */}
       <View className="mx-4 flex-row justify-between items-center mb-2 ">
      <Image source={require("../../assets/images/avatar.png")} style={{height: hp(5), width: hp(5)}}/>
       <BellIcon size={hp(3.5)} color="gray"/>
       </View>
       
       {/* karsilama */}
       <View className="mx-4 space-y-2 mb-2 "> 
       <Text style={{fontSize:hp(1.7)}} className="text-neutral-600"> Merhaba Ömer</Text>
       <View>
        <Text style={{fontSize:hp(3.8)}} className=" font-semibold text-neutral-600"> Kendi Yemeğini Yap</Text>
       </View>
         <Text style={{fontSize:hp(3.8)}} className=" font-semibold text-neutral-600"> 
          <Text className="text-amber-400">
            Evde 
          </Text> Kal
        </Text>
       </View>
       {/* arama alanı */}
       <View className="mx-4 flex-row items-center rounded-full bg-gray-100  p-[2px] ">
       <TextInput
         placeholder='Tarif için  ara...'
         placeholderTextColor={"gray"}
         style={{fontSize: hp(1.7)}}
         className="flex-1 text-base mt-1 pl-3 tracking-wider pb-1"
       />
       <View className="bg-white rounded-full p-3">
          <MagnifyingGlassIcon size={hp(2.5)} strokeWidth={3} color="gray" className=" "/>
       </View>
       </View>
        {/* Kategoriler */}
        <View>
         {
          categories.length > 0 && <Categories categories={categories} activeCategory={activeCategory} setActiveCategory={setActiveCategory}  handleChangeCategory={handleChangeCategory}/>
         }
        </View>
       {/* Tarifler */}
        <View>
          <Recipes categories={categories} meals={meals} />
        </View>

      </ScrollView>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})