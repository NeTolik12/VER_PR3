import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import NewsListScreen from '../screens/NewsListScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
  <Tab.Navigator
    screenOptions={({ route, navigation }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;

        if (route.name === 'Новости') {
          iconName = focused ? 'newspaper' : 'newspaper-outline';
        } else if (route.name === 'Категории') {
          iconName = focused ? 'list' : 'list-outline';
        } else if (route.name === 'Профиль') {
          iconName = focused ? 'person' : 'person-outline';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#ffffffff',
      tabBarInactiveTintColor: '#acacacff',
      tabBarStyle: {
        backgroundColor: '#444b74ff',
        borderTopWidth: 0,
        paddingBottom: 5,
        paddingTop: 5,
        height: 60,
      },
      headerStyle: {
        backgroundColor: '#444b74ff',
        shadowColor: 'transparent',
        elevation: 0,
      },
      headerTitleStyle: {
        color: '#FFFFFF',
        fontWeight: '600',
      },
      headerTintColor: '#FFFFFF',
      headerRight: () => (
        <Ionicons
          name="settings-outline"
          size={24}
          color="#ffffffff"
          style={{ marginRight: 15 }}
          onPress={() => navigation.navigate('Settings')}
        />
      ),
    })}
  >
    <Tab.Screen
      name="Новости"
      component={NewsListScreen}
      options={{ title: "Последние новости" }}
    />
    <Tab.Screen name="Категории" component={CategoriesScreen} />
    <Tab.Screen name="Профиль" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;