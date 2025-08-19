import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: 300,
    height: 30,
    fontSize: 18,
    color: 'white',
    marginBottom: 12,
    borderRadius: 8,
  },
  predictionContainer : {
    flex: 1,
    backgroundColor: '#FEFFC4',
    paddingLeft: 8,
    justifyContent: 'center',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8
  },
  probabilityContainer: {
    width: 60,
    alignItems: 'center',
    backgroundColor: '#FFDE63',
    justifyContent: 'center',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8
  }
});
