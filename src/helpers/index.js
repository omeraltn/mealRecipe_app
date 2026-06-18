import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import AsyncStorage from "@react-native-async-storage/async-storage"
import Animated from 'react-native-reanimated'


const CachedImages = (props) => {

    const [cachedSource, setCachedSource] = useState(null)
    const {uri} = props;

    useEffect(()=>{
        
        const getCachedImage = async()=>{
            try {
                const cachedImageData = await AsyncStorage.getItem(uri)
           
                if(cachedImageData){
                    setCachedSource({uri: cachedImageData})
                }
                else{
                   const response = await fetch(uri);
                    const imageBlob = await response.blob();
                     const base64Dat = await new Promise((resolve)=>{

                        const reader = new FileReader();

                        reader.readAsDataURL(imageBlob);

                        reader.onloadend = () => {
                            resolve(reader.result);
                        }
                     })
                    
                    await AsyncStorage.setItem(uri, base64Dat);
                    setCachedSource({uri: base64Dat})
                }

            } catch (error) {
                console.log(error.message);
            }

        }
        getCachedImage();
    },[uri])

  return (
     <Animated.Image source={cachedSource} {...props} />
  )
}

export default CachedImages

