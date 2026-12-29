import { StyleSheet, Text, View } from "react-native";

type SummaryBarProps = {
  present: number;
  total: number;
  allPresent?: boolean;
};

const SummaryBar = (props: SummaryBarProps) => {
  return (
    <View style={[styles.bar, props.allPresent && styles.barAllPresent]}>
      <Text style={[styles.text, props.allPresent && styles.textAllPresent]}>
        มาเรียน {props.present} / {props.total} คน
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bar: { 
    backgroundColor: "#dbeafe", 
    borderRadius: 10, 
    padding: 12, 
    alignItems: "center" 
  },
  barAllPresent: { 
    backgroundColor: "#dcfce7" 
  },
  text: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: "#1d4ed8" 
  },
  textAllPresent: { 
    color: "#15803d" 
  },
});

export default SummaryBar;
