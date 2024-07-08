import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import TabBar from '../common/tabBar';
import ProfileScreen from '../screens/profileScreen';
import DashboardScreen from '../screens/dashboardScreen';
import JobListingScreen from '../screens/jobListingScreen';
import UserListingScreen from '../screens/userListingScreen';

const Tab = createBottomTabNavigator();

function AdminTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <TabBar {...props} />}
      screenOptions={({}) => ({headerShown: false})}
      backBehavior="initialRoute">
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen
        name="Jobs"
        unmountOnBlur={true}
        component={JobListingScreen}
      />
      <Tab.Screen name="Users" component={UserListingScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
export default AdminTabs;
