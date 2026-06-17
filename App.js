import './global.css';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-green-500">
      <Text className=" font-bold text-red-500 text-2xl ">NativeWind v4 Fast Refresh Works!</Text>
      <StatusBar style="auto" />
    </View>
  );
}
