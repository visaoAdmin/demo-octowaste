import {View, Text, TouchableOpacity} from 'react-native';
import HomeIcon from '../../../assets/icons/tabicons/home.svg';
import CalendarIcon from '../../../assets/icons/tabicons/calendar.svg';
import JobIcon from '../../../assets/icons/tabicons/jobs.svg';
import ProfileIcon from '../../../assets/icons/tabicons/profile.svg';
import Icon from 'react-native-vector-icons/Feather';

const getLabel = (label, isFocused) => {
  let icon = undefined;
  switch (label) {
    case 'Home':
      icon = <HomeIcon />;
      break;
    case 'Jobs':
      icon = <JobIcon />;
      break;
    case 'Calendar':
      icon = <CalendarIcon />;
      break;
    case 'Users':
      icon = <Icon name="users" size={20} color="black" />;
      break;
    case 'Profile':
      icon = <ProfileIcon />;
      break;
  }

  return (
    <View
      className={`${
        isFocused ? 'bg-selectedprimary rounded-2xl px-6 ' : ''
      } h-8 justify-center`}>
      {icon}
    </View>
  );
};

function TabBar({state, descriptors, navigation}) {
  return (
    <View className="flex flex-row h-20 bg-backgroundprimary shadow-sm offset-x-0 offset-y-4 radius-4 opacity-100">
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            className={`flex flex-1 justify-center items-center space-y-2`}>
            {getLabel(label, isFocused)}
            <Text
              className={`${
                isFocused ? 'font-semibold	' : 'font-medium'
              } text-xs ${isFocused ? 'text-tertiary' : 'text-tertiaryLight'}`}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default TabBar;
