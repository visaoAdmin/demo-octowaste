import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text} from 'react-native';
import TabBar from '../common/tabBar';
import ProfileScreen from '../screens/profileScreen';
import DashboardScreen from '../screens/dashboardScreen';
import JobListingScreen from '../screens/jobListingScreen'
import TestScreen from '../screens/testScreen';
import JobDetailsScreen from '../screens/jobDetailsScreen';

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
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Jobs" component={JobListingScreen} />
      <Tab.Screen name="Calendar" component={JobDetailsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
export default MyTabs;
