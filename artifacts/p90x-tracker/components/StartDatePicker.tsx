import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

interface StartDatePickerProps {
  onConfirm: (date: string) => void;
}

function getTodayString() {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(dateStr: string): string {
  if (!dateStr || dateStr.length !== 10) return dateStr;
  const [y, m, d] = dateStr.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const monthName = months[parseInt(m, 10) - 1] ?? m;
  return `${monthName} ${parseInt(d, 10)}, ${y}`;
}

export function StartDatePicker({ onConfirm }: StartDatePickerProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();

  const [dateInput, setDateInput] = useState(getTodayString());
  const [error, setError] = useState("");

  const validateAndConfirm = async () => {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(dateInput)) {
      setError("Please enter a date in YYYY-MM-DD format");
      return;
    }
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) {
      setError("Invalid date. Please check your input.");
      return;
    }
    setError("");
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onConfirm(dateInput);
  };

  const quickSetToday = () => {
    setDateInput(getTodayString());
    setError("");
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: insets.bottom + 24,
          paddingTop: Platform.OS === "web" ? 67 : insets.top + 24,
          backgroundColor: theme.background,
        },
      ]}
    >
      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: theme.tint + "20" }]}>
          <Feather name="play-circle" size={48} color={theme.tint} />
        </View>

        <Text style={[styles.title, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
          Start Your P90X Journey
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
          Enter the date you started the program and we'll tell you exactly which workout to do today.
        </Text>

        <View style={styles.inputSection}>
          <Text style={[styles.label, { color: theme.text, fontFamily: "Inter_600SemiBold" }]}>
            Program Start Date
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                color: theme.text,
                backgroundColor: theme.backgroundTertiary,
                borderColor: error ? "#EF4444" : theme.border,
                fontFamily: "Inter_500Medium",
              },
            ]}
            value={dateInput}
            onChangeText={(t) => {
              setDateInput(t);
              setError("");
            }}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={theme.textSecondary}
            keyboardType="numeric"
            maxLength={10}
          />

          {error ? (
            <Text style={[styles.error, { fontFamily: "Inter_400Regular" }]}>
              {error}
            </Text>
          ) : dateInput.length === 10 ? (
            <Text style={[styles.preview, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {formatDisplayDate(dateInput)}
            </Text>
          ) : null}

          <Pressable onPress={quickSetToday} style={styles.quickSet}>
            <Feather name="calendar" size={14} color={theme.tint} />
            <Text style={[styles.quickSetText, { color: theme.tint, fontFamily: "Inter_500Medium" }]}>
              Use today as start date
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={validateAndConfirm}
          style={({ pressed }) => [
            styles.confirmBtn,
            { backgroundColor: theme.tint, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.confirmBtnText, { fontFamily: "Inter_700Bold" }]}>
            Let's Go
          </Text>
          <Feather name="arrow-right" size={18} color="#fff" />
        </Pressable>

        <View style={[styles.infoCard, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
          <Feather name="info" size={14} color={theme.textSecondary} />
          <Text style={[styles.infoText, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
            P90X is a 90-day program with 13 weeks of workouts. Tony Horton designed it with 3 phases plus recovery weeks.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
    alignSelf: "center",
  },
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 12,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 36,
  },
  inputSection: {
    marginBottom: 28,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 17,
    letterSpacing: 2,
  },
  error: {
    color: "#EF4444",
    fontSize: 13,
    marginTop: 6,
  },
  preview: {
    fontSize: 13,
    marginTop: 6,
  },
  quickSet: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
  },
  quickSetText: {
    fontSize: 13,
  },
  confirmBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 20,
  },
  confirmBtnText: {
    color: "#fff",
    fontSize: 16,
  },
  infoCard: {
    flexDirection: "row",
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    alignItems: "flex-start",
  },
  infoText: {
    fontSize: 13,
    lineHeight: 18,
    flex: 1,
  },
});
