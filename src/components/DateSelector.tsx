import { useState } from "react";
import { Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import Colors from "../constants/Colors";

type DateItem = {
  month: string;
  day: string;
  weekday: string;
  key: string;
};

const generateDates = (): DateItem[] => {
  const base = new Date(2026, 2, 23);
  return Array.from({ length: 5 }, (_, i) => {
    const date = new Date(base);
    date.setDate(base.getDate() + i);
    return {
      month: date.toLocaleDateString("en-US", { month: "short" }),
      day: date.getDate(),
      weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
      key: date.toISOString(),
    };
  });
};

const DATES = generateDates();
const DEFAULT_SELECTED_DATE = DATES[2].key;

export default function DateSelector() {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_SELECTED_DATE);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      {DATES.map((date) => {
        const isSelected = date.key === selectedDate;
        return (
          <TouchableOpacity
            key={date.key}
            onPress={() => setSelectedDate(date.key)}
            style={[styles.dateItem, isSelected && styles.dateItemSelected]}>
            <Text style={[styles.month, isSelected && styles.selectedText]}>
              {date.month}
            </Text>
            <Text style={[styles.day, isSelected && styles.selectedText]}>
              {date.day}
            </Text>
            <Text style={[styles.weekday, isSelected && styles.selectedText]}>
              {date.weekday}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 8,
    paddingVertical: 10,
  },
  dateItem: {
    alignItems: "center",
    alignSelf: "flex-start",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    minWidth: 64,
  },
  dateItemSelected: {
    backgroundColor: Colors.primary,
  },
  month: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  day: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  weekday: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  selectedText: {
    color: "#FFFFFF",
  },
});
