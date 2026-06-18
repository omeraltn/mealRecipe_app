import { Pressable, StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Loading from './loading';
import MasonryList from '@react-native-seoul/masonry-list';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import CachedImages from '../helpers';
const Recipes = ({categories, meals}) => {

 const navigation = useNavigation();

  return (
    <View className='mx-4 space-y-3'>
      <Text style={{fontSize:hp(3)}} className='font-semibold text-neutral-600'>Tarifler</Text>
      {
        categories.length == 0  || meals.length == 0 ? (
            <Loading size="large" className="mt-20"/>
        ) : (
            <MasonryList
            data={meals}
            keyExtractor={(item) => item?.idMeal} 
            numColumns={2}
            showsVerticalScrollIndicator={false}
            renderItem={({item,index}) => <RecipeCard item={item} index={index} navigation={navigation} />}
            //refreshing={isLoadingNext}
           // onRefresh={() => refetch({first: ITEM_CNT})}
            onEndReachedThreshold={0.1}
           // onEndReached={() => loadNext(ITEM_CNT)}
            />
        )
      }
    </View>
  )
}
const RecipeCard = ({item, index, navigation})=>{
      let isEven= index % 2 == 0;

      return (
        <Animated.View entering={FadeInDown.delay(index*100).duration(600).springify().damping(12)}>
            <Pressable 
             style={{width:"100%", paddingLeft: isEven ? 0 : 8, paddingRight: isEven ? 8 : 0}}
             className="flex justify-center mb-4 space-y-1"
             onPress={() => navigation.navigate("RecipeDetail", {...item})}
             
            >
              {/*<Image 
                 source={{uri: item?.strMealThumb}}
                 style={{width: "100%", height: index % 3 == 0 ? hp(25) : hp(35), borderRadius: 35 }}
                 className="bg-gray-100"
                /> */}
                <CachedImages
                 source={{uri: item?.strMealThumb}}
                 style={{width: "100%", height: index % 3 == 0 ? hp(15) : hp(25), borderRadius: 35 }}
                 className="bg-gray-100"
                 sharedTransitionTag={item?.strMeal}
                />
 
                <Text style={{fontSize: hp(1.5)}} className=" font-semibold text-neutral-600 ml-2">
                    {item?.strMeal?.length > 20 ? item?.strMeal?.substring(0, 20) + "..." : item?.strMeal}
                </Text>

            </Pressable>

        </Animated.View>
      )
}




export default Recipes
