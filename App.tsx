import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import * as TensorFlow from '@tensorflow/tfjs';
import { fetch, decodeJpeg } from '@tensorflow/tfjs-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useImmerReducer } from 'use-immer';
import * as mobilenet from '@tensorflow-models/mobilenet';

import Button from './src/components/Button';
import { reducer, initialState, Prediction } from './reducer';
import { styles } from './styles';
import PredictionItem from './src/components/Button/PredictionItem';

const IMAGE_PLACEHOLDER = "https://t4.ftcdn.net/jpg/06/71/92/37/360_F_671923740_x0zOL3OIuUAnSF6sr7PuznCI5bQFKhI0.jpg"

export default function App() {
  const [state, dispatch] = useImmerReducer(reducer, initialState);

  const handleSelectImage = async () => {
    dispatch({type: "SET_LOADING", value: true});
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      dispatch({
        type: 'CHANGE_IMAGE',
        value: uri
      });
      await classifyImage(uri)
    } else {
      dispatch({type: "SET_LOADING", value: false});
    }
  }

  const classifyImage = async (uri: string) => {
    try {
      await TensorFlow.ready();
      const model = await mobilenet.load();
      const response = await fetch(uri, {}, { isBinary: true });
      const imageDataArrayBuffer = await response.arrayBuffer();
      const imageData = new Uint8Array(imageDataArrayBuffer);
      const imageTensor = decodeJpeg(imageData);
      const predictions = await model.classify(imageTensor);

      dispatch({type: "SET_RESULTS", value: predictions});

    } catch (error) {
      console.log(error);
    }finally {
      dispatch({type: "SET_LOADING", value: false});
    }


  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.flexContainer}>
        <Image source={{uri: state.imageUri || IMAGE_PLACEHOLDER}} style={styles.image} />
      </View>
      <View style={styles.flexContainer}>
        {
          state.isLoading ? <ActivityIndicator /> : state.predictions?.map((prediction: Prediction) => (
            <PredictionItem key={prediction.className} data={prediction}/>
          ))
        }
      </View>
      <Button title='Select image' onPress={handleSelectImage} disabled={state.isLoading}/>
    </SafeAreaView>
  );
}
