import { StyleSheet, Text, View } from "react-native";

type StatusBadgeProps = {
  label: string;
  color?: string;
};

export default function StatusBadge(props: StatusBadgeProps) {
  const backgroundColor = props.color ?? "#64748b";

  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={styles.text}>{props.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  text: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
});
