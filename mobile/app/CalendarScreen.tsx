import { View, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';

const cycleDays = {
  '2024-06-01': { startingDay: true, color: '#fff', textColor: '#ff69b4' },
  '2024-06-02': { color: '#ffe4ef', textColor: '#ff69b4' },
  '2024-06-03': { color: '#ffe4ef', textColor: '#ff69b4' },
  '2024-06-04': { color: '#ffe4ef', textColor: '#ff69b4' },
  '2024-06-05': { endingDay: true, color: '#fff', textColor: '#ff69b4' },
  '2024-06-10': { color: '#fff', textColor: '#ff69b4', marked: true, dotColor: '#ff69b4' },
};

export default function CalendarScreen() {
  return (
    <View style={styles.container}>
      <Calendar
        markingType={'period'}
        markedDates={cycleDays}
        theme={{
          backgroundColor: '#ff69b4',
          calendarBackground: '#ff69b4',
          textSectionTitleColor: '#fff',
          textSectionTitleDisabledColor: '#fff',
          selectedDayBackgroundColor: '#fff',
          selectedDayTextColor: '#ff69b4',
          todayTextColor: '#fff',
          dayTextColor: '#fff',
          textDisabledColor: '#ffe4ef',
          monthTextColor: '#fff',
          indicatorColor: '#fff',
          arrowColor: '#fff',
          textDayFontWeight: 'bold',
          textMonthFontWeight: 'bold',
          textDayHeaderFontWeight: 'bold',
          textDayFontSize: 18,
          textMonthFontSize: 22,
          textDayHeaderFontSize: 16,
          dotColor: '#fff',
          selectedDotColor: '#ff69b4',
          disabledArrowColor: '#ffe4ef',
        }}
        style={{
          borderRadius: 20,
          elevation: 4,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          width: 350,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ff69b4',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
});
