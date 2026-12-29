import { FlatList, StyleSheet, Text, View, TextInput, Pressable } from 'react-native'
import React, { useState } from 'react'

type Task = {
    id: number;
    title: string;
    done: boolean;
};

export default function tasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [text, setText] = useState("");

    const addTask = () => {
        if (text.trim() === "") return;
        const newTask: Task = {
            id: Date.now(),
            title: text.trim(),
            done: false
        };
        setTasks([...tasks, newTask]);
        setText("");
    };

    const toggleTask = (id: number) => {
        setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
    }

    const removeTask = (id: number) => {
        setTasks(tasks.filter((t) => t.id !== id))
    }

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <TextInput
                    style={styles.input}
                    placeholder='เพิ่มงานที่ต้องทำ'
                    value={text}
                    onChangeText={setText}
                />
                <Pressable style={styles.addButton} onPress={addTask}>
                    <Text style={styles.addText}>เพิ่ม</Text>
                </Pressable>
            </View>

            <Text style={styles.summary}>
                เชื่อมสำเร็จ {tasks.filter((t) => t.done).length} / {tasks.length} งาน
            </Text>

            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ gap: 8 }}
                ListEmptyComponent={<Text style={styles.empty}>ยังไม่มีงาน</Text>}
                renderItem={({item}) => (
                    <View style={styles.item}>
                        <Pressable style={{ flex: 1 }} onPress={() => toggleTask(item.id)}>
                            <Text style={[styles.itemText, item.done && styles.done]}>
                                {item.done ? "✅" : "❌"}
                                {item.title}
                            </Text>
                        </Pressable>
                        <Pressable onPress={() => removeTask(item.id)}>
                            <Text style={styles.remove}>ลบ</Text>
                        </Pressable>
                    </View>
                )}      
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 16 
    },
    row: { 
        flexDirection: "row", 
        gap: 8 
    },
    input: {
        flex: 1,
        height: 50,
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 18,
    },
    addButton: {
        backgroundColor: "#2563eb",
        borderRadius: 10,
        paddingHorizontal: 18,
        justifyContent: "center",
    },
    addText: { 
        color: "#fff", 
        fontWeight: "bold" 
    },
    summary: { 
        marginVertical: 12, 
        color: "#64748b" 
    },
    empty: { 
        textAlign: "center", 
        color: "#94a3b8", 
        marginTop: 24 
    },
    item: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 14,
        elevation: 1,
    },
    itemText: { 
        fontSize: 17 
    },
    done: { 
        textDecorationLine: "line-through", 
        color: "#94a3b8" 
    },
    remove: { 
        color: "#dc2626" 
    },
});