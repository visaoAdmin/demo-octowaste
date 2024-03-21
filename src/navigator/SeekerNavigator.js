import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text} from 'react-native';
import TabBar from '../common/tabBar';

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <TabBar {...props} />}
      screenOptions={({}) => ({headerShown: false})}
      backBehavior="initialRoute">
      <Tab.Screen name="Home" component={() => <Text>Dashboard</Text>} />
      <Tab.Screen name="Jobs" component={() => <Text>Jobs</Text>} />
      <Tab.Screen name="Calendar" component={() => <Text>Calendar</Text>} />
      <Tab.Screen name="Profile" component={() => <Text>Profile</Text>} />
    </Tab.Navigator>
  );
}
export default MyTabs;
