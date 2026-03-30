import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useGetFullSchedule } from "@workspace/api-client-react";
import Colors from "@/constants/colors";
import { useP90XStore } from "@/hooks/useP90XStore";

type Category = "All" | "Strength" | "Cardio" | "Yoga" | "Kenpo" | "Stretch" | "Rest";

const CATEGORIES: Category[] = ["All", "Strength", "Cardio", "Yoga", "Kenpo", "Stretch", "Rest"];

const CATEGORY_COLORS: Record<string, string> = {
  Strength: "#1D4ED8",
  Cardio: "#DC2626",
  Yoga: "#7C3AED",
  Kenpo: "#B45309",
  Stretch: "#059669",
  Rest: "#6B7280",
};

export default function ScheduleScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();

  const [filter, setFilter] = useState<Category>("All");
  const { startDate, isDayCompleted } = useP90XStore();
  const { data, isLoading } = useGetFullSchedule();

  const todayDay = useMemo(() => {
    if (!startDate) return null;
    const start = new Date(startDate + "T00:00:00");
    start.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const day = diff + 1;
    return day >= 1 && day <= 90 ? day : null;
  }, [startDate]);

  const filtered = useMemo(() => {
    if (!data?.schedule) return [];
    if (filter === "All") return data.schedule;
    return data.schedule.filter((w) => w.category === filter);
  }, [data, filter]);

  const DOW_INITIALS = ["S", "M", "T", "W", "T", "F", "S"];

  const getItemDate = (day: number) => {
    if (!startDate) return null;
    const d = new Date(startDate + "T00:00:00");
    d.setDate(d.getDate() + (day - 1));
    return d;
  };

  const renderItem = ({ item }: { item: typeof filtered[0] }) => {
    const isToday = todayDay === item.day;
    const completed = isDayCompleted(item.day);
    const catColor = CATEGORY_COLORS[item.category] ?? theme.textSecondary;
    const itemDate = getItemDate(item.day);

    const handlePress = () => {
      router.push({
        pathname: "/workout-detail",
        params: {
          day: item.day,
          week: item.week,
          weekDay: item.weekDay,
          phase: item.phase,
          title: item.title,
          description: item.description,
          duration: item.duration,
          category: item.category,
          isRestDay: String(item.isRestDay),
        },
      });
    };

    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.row,
          {
            backgroundColor: theme.backgroundSecondary,
            borderColor: isToday ? theme.tint : theme.border,
            borderWidth: isToday ? 1.5 : 1,
            opacity: pressed ? 0.75 : 1,
          },
        ]}
      >
        <View
          style={[
            styles.dayBadge,
            {
              backgroundColor: isToday
                ? theme.tint
                : completed
                ? "#10B981"
                : theme.backgroundTertiary,
            },
          ]}
        >
          {completed && !isToday ? (
            <Feather name="check" size={12} color="#fff" />
          ) : (
            <Text
              style={[
                styles.dayNum,
                {
                  color: isToday || completed ? "#fff" : theme.textSecondary,
                  fontFamily: "Inter_700Bold",
                },
              ]}
            >
              {item.day}
            </Text>
          )}
        </View>

        <View style={styles.rowContent}>
          <View style={styles.rowHeader}>
            <Text
              style={[styles.rowTitle, { color: theme.text, fontFamily: "Inter_600SemiBold" }]}
              numberOfLines={1}
            >
              {item.title}
            </Text>
            {isToday ? (
              <View style={[styles.todayChip, { backgroundColor: theme.tint + "20" }]}>
                <Text style={[styles.todayChipText, { color: theme.tint, fontFamily: "Inter_700Bold" }]}>
                  TODAY
                </Text>
              </View>
            ) : itemDate ? (
              <View style={styles.dateLabel}>
                <Text style={[styles.dateDow, { color: theme.textSecondary, fontFamily: "Inter_700Bold" }]}>
                  {DOW_INITIALS[itemDate.getDay()]}
                </Text>
                <Text style={[styles.dateDom, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
                  {itemDate.getDate()} {itemDate.toLocaleString("default", { month: "short" })}
                </Text>
              </View>
            ) : null}
          </View>
          <View style={styles.rowMeta}>
            <View style={[styles.catDot, { backgroundColor: catColor }]} />
            <Text style={[styles.rowMeta1, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {item.category}
            </Text>
            <Text style={[styles.rowMeta2, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
              · {item.duration}min · W{item.week}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: Platform.OS === "web" ? 67 : insets.top + 12,
            borderBottomColor: theme.border,
          },
        ]}
      >
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
          Full Schedule
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Filter Chips */}
      <View style={[styles.chipsWrapper, { borderBottomColor: theme.border }]}>
        <FlatList
          horizontal
          data={CATEGORIES}
          keyExtractor={(c) => c}
          contentContainerStyle={styles.chips}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item: cat }) => (
            <Pressable
              onPress={() => setFilter(cat)}
              style={[
                styles.chip,
                {
                  backgroundColor:
                    filter === cat ? theme.tint : theme.backgroundSecondary,
                  borderColor: filter === cat ? theme.tint : theme.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color: filter === cat ? "#fff" : theme.textSecondary,
                    fontFamily: "Inter_600SemiBold",
                  },
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          )}
        />
      </View>

      {/* Schedule List */}
      {isLoading ? (
        <View style={styles.loading}>
          <Text style={[styles.loadingText, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
            Loading schedule...
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.day)}
          renderItem={renderItem}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 20 },
          ]}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
  },
  chipsWrapper: {
    height: 56,
    borderBottomWidth: 1,
  },
  chips: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    alignItems: "center",
  },
  chip: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  chipText: {
    fontSize: 13,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    padding: 12,
    gap: 12,
  },
  dayBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  dayNum: {
    fontSize: 13,
  },
  rowContent: {
    flex: 1,
  },
  rowHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 3,
  },
  rowTitle: {
    fontSize: 14,
    flex: 1,
  },
  todayChip: {
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  todayChipText: {
    fontSize: 9,
    letterSpacing: 0.5,
  },
  dateLabel: {
    alignItems: "center",
    minWidth: 40,
  },
  dateDow: {
    fontSize: 9,
    letterSpacing: 0.3,
  },
  dateDom: {
    fontSize: 10,
    lineHeight: 14,
  },
  rowMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  catDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  rowMeta1: {
    fontSize: 12,
  },
  rowMeta2: {
    fontSize: 12,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 14,
  },
});
