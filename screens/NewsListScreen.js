import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const NewsListScreen = ({ navigation }) => {
  const newsData = [
    {
      id: '1',
      title: 'Alibaba выпустила открытую нейросеть',
      content:
        'Alibaba выпустила открытую нейросеть Z-Image для генерации картинок',
      date: '2 марта 2025',
      author: 'Alibaba',
    },
    {
      id: '2',
      title: 'Poco представили F8 Pro и F8 Ultra',
      content:
        'Это глобальные версии Redmi K90 и K90 Pro. То есть дизайн и характеристики остались почти теми же. Ощутимая разница есть в ёмкости АКБ — в Poco она меньше',
      date: '6 октября 2025',
      author: 'POCO',
    },
    {
      id: '3',
      title: 'Роутер-гора Huawei Router X3 Pro поступил в продажу',
      content:
        'Помимо необычного дизайна, устройство предлагает поддержку Wi-Fi 7+ с пиковой скоростью 3470 Мбит/с, покрытие до 90м², которое можно расширить с помощью репитера, и продвинутые функции вроде родительского контроля и режима низкой задержки для игр.',
      date: '23 мая 2025',
      author: 'Huawei',
    },
    {
      id: '4',
      title: 'Huawei представила новые флагманы Mate 80',
      content:
        'Всего выпустили четыре новинки: Mate 80, 80 Pro и 80 Pro Max в одном дизайне и 80 RS — в другом. Все Mate 80, включая базовую модель, получили аналог Face ID, но, судя по всему, остались без MagSafe — хотя дизайн намекает на наличие магнитов сзади.',
      date: '14 января 2025',
      author: 'Huawei',
    },
  ];

  const renderNewsItem = ({ item }) => (
    <TouchableOpacity
      style={styles.newsItem}
      onPress={() =>
        navigation.navigate('NewsDetail', {
          id: item.id,
          title: item.title,
          content: item.content,
          date: item.date,
          author: item.author,
        })
      }
    >
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <View style={styles.metaInfo}>
          <Text style={styles.newsDate}>{item.date}</Text>
          <Text style={styles.newsAuthor}>{item.author}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Новости</Text>
      </View>
      
      <FlatList
        data={newsData}
        renderItem={renderNewsItem}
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
  header: {
    padding: 16,
    backgroundColor: '#444b74ff',
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  listContent: {
    padding: 16,
  },
  newsItem: {
    backgroundColor: '#444b74ff',
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  newsContent: {
    flex: 1,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  metaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  newsDate: {
    fontSize: 12,
    color: '#B0A8B9',
  },
  newsAuthor: {
    fontSize: 12,
    color: '#adadadff',
    fontWeight: '500',
  },
});

export default NewsListScreen;