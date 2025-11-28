import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const CategoriesScreen = ({ navigation }) => {
  const categories = [
    { id: '1', name: "Сартфоны", count: 24, color: "#bfbd5fff" },
    { id: "2", name: "Ноутбуки", count: 18, color: "#a7492dff" },
    { id: '3', name: "Планшеты", count: 12, color: '#F72585' },
    { id: '4', name: "Аудио", count: 32, color: '#4488afff' },
    { id: "5", name: "Смарт-часы", count: 15, color: "#7209B7" },
    { id: '6', name: "Бытовая техника", count: 21, color: '#4361EE' },
    { id: '7', name: "Игровые приставки", count: 19, color: '#4d0f14ff' },
  ];

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[styles.categoryItem, { borderLeftColor: item.color }]}
      onPress={() => {
        alert(`Открыть категорию: ${item.name}`);
      }}
    >
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categoryCount}>{item.count} статей</Text>
      </View>
      <View style={[styles.categoryIcon, { backgroundColor: item.color }]}>
        <Text style={styles.categoryIconText}>
          {item.name.charAt(0)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  listContent: {
    padding: 8,
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#444b74ff',
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
    color: '#B0A8B9',
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIconText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default CategoriesScreen;