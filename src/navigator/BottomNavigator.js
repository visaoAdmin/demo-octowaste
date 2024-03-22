import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text} from 'react-native';
import TabBar from '../common/tabBar';
import ProfileScreen from '../screens/profileScreen';

const Tab = createBottomTabNavigator();
const Test = ({label}) => {
  return <Text>{label}</Text>;
};

function MyTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <TabBar {...props} />}
      screenOptions={({}) => ({headerShown: false})}
      backBehavior="initialRoute">
      <Tab.Screen name="Home" component={Test} />
      <Tab.Screen name="Jobs" component={Test} />
      <Tab.Screen name="Calendar" component={Test} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
export default MyTabs;
