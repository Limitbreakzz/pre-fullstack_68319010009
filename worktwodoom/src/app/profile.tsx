import { StyleSheet, Text, View } from 'react-native'

export default function profile() {
    return (
        <View style={styles.container}>
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>D</Text>
            </View>
            <Text style={styles.name}>Victor Von Doom</Text>
            <Text style={styles.major}>เทคโนโลยีสารสนเทศ ปวส.1</Text>
            <View style={styles.stats}>
                <View style={styles.stat}>
                    <Text style={styles.statNumber}>12</Text>
                    <Text style={styles.statLabel}>งานที่ส่ง</Text>
                </View>
                <View style={styles.stat}>
                    <Text style={styles.statNumber}>3.5</Text>
                    <Text style={styles.statLabel}>เกรดเฉลี่ย</Text>
                </View>
                <View style={styles.stat}>
                    <Text style={styles.statNumber}>95%</Text>
                    <Text style={styles.statLabel}>เข้าเรียน</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        paddingTop: 40,
        backgroundColor: "#14251E",
    },
    avatar: {
        width: 96,
        height: 96,
        borderWidth: 3,
        borderColor: "#B89B5E",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#35483F",
        borderRadius: 48,
    },
    avatarText: {
        color: "#D6C49A",
        fontSize: 40,
        fontWeight: "bold",
    },
    name: {
        fontSize: 24,
        fontWeight: "bold",
        marginTop: 14,
        color: "#D6C49A",
    },
    major: {
        color: "#8FAF91",
        marginTop: 4,
    },
    stats: {
        flexDirection: "row",
        gap: 12,
        marginTop: 28,
    },
    stat: {
        backgroundColor: "#26372F",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
        width: 100,
        borderWidth: 1,
        borderColor: "#657768",
    },
    statNumber: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#C5A45D",
    },
    statLabel: {
        color: "#AAB9A9",
        marginTop: 2,
    },
})