import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

import { styles } from "./styles";

type ButtonProps = {
  title: string
} & TouchableOpacityProps;

const Button = ({title, ...rest}: ButtonProps) => {
  return (
    <TouchableOpacity  style={styles.buttonContainer} {...rest}>
      <Text style={styles.buttonTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

export default Button;
