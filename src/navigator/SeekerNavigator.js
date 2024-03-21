import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import TabBar from '../common/tabBar';

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <TabBar {...props} />}
      screenOptions={({}) => ({headerShown: false})}
      backBehavior="initialRoute">
      <Tab.Screen name="Home" component={() => undefined} />
      <Tab.Screen name="Jobs" component={() => undefined} />
      <Tab.Screen name="Calendar" component={() => undefined} />
      <Tab.Screen name="Profile" component={() => undefined} />
    </Tab.Navigator>
  );
}
export default MyTabs;
