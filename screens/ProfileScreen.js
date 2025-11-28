import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const ProfileScreen = ({ navigation }) => {
  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Мой профиль</Text>
      </View>
      
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="sparkles" size={32} color="#FFFFFF" />
        </View>
        <Text style={styles.userName}>Pr1nte</Text>
        <Text style={styles.userEmail}>Pr1nte@gmail.com</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>473</Text>
          <Text style={styles.statLabel}>Прочитано</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>23</Text>
          <Text style={styles.statLabel}>В избранном</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>11</Text>
          <Text style={styles.statLabel}>Дней подряд</Text>
        </View>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="heart" size={24} color="#25306dff" />
          <Text style={styles.menuText}>Любимые темы</Text>
          <Ionicons name="chevron-forward" size={20} color="#25306dff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="time" size={24} color="#25306dff" />
          <Text style={styles.menuText}>История просмотров</Text>
          <Ionicons name="chevron-forward" size={20} color="#25306dff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="trophy" size={24} color="#25306dff" />
          <Text style={styles.menuText}>Мои достижения</Text>
          <Ionicons name="chevron-forward" size={20} color="#25306dff" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('Settings')}
        >
          <Ionicons name="cog" size={24} color="#25306dff" />
          <Text style={styles.menuText}>Настройки</Text>
          <Ionicons name="chevron-forward" size={20} color="#25306dff" />
        </TouchableOpacity>
      </View>
      <View style={styles.recentActivity}>
        <Text style={styles.sectionTitle}>Недавняя активность</Text>
        <View style={styles.activityItem}>
          <Ionicons name="newspaper" size={20} color="#25306dff" />
          <Text style={styles.activityText}>Прочитано</Text>
          <Text style={styles.activityTime}>1 часа назад</Text>
        </View>
        <View style={styles.activityItem}>
          <Ionicons name="bookmark" size={20} color="#25306dff" />
          <Text style={styles.activityText}>Добавлено в избранное</Text>
          <Text style={styles.activityTime}>Вчера</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Новости v0.1</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    padding: 20,
    backgroundColor: '#444b74ff',
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  profileCard: {
    backgroundColor: '#444b74ff',
    margin: 20,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#2b2f49ff',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#202335ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#12141fff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
    textAlign: 'center',
  },
  userEmail: {
    fontSize: 14,
    color: '#adadadff',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#444b74ff',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffffff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#ffffffff',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#444b74ff',
    marginHorizontal: 10,
  },
  menu: {
    backgroundColor: '#444b74ff',
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#444b74ff',
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 14,
    fontWeight: '500',
  },
  recentActivity: {
    backgroundColor: '#444b74ff',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2D3047',
  },
  activityText: {
    flex: 1,
    fontSize: 14,
    color: '#FFFFFF',
    marginLeft: 12,
  },
  activityTime: {
    fontSize: 12,
    color: '#ffffffff',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#ffffffff',
  },
});

export default ProfileScreen;