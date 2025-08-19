import { Text, View } from "react-native";
import { Prediction } from "../../../../reducer";
import {styles} from './styles';

type PredictionItemProps = {
  data: Prediction;
}

const PredictionItem = ({data}: PredictionItemProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.predictionContainer}>
        <Text>{data.className}</Text>
      </View>
      <View style={styles.probabilityContainer}>
        <Text>{(data.probability * 100).toFixed(2)}%</Text>
      </View>
    </View>
  )
}

export default PredictionItem;
