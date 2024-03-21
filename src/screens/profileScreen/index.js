import {View, Text, Image, TouchableOpacity} from 'react-native';
import Avatar from '../../../assets/images/Avatars.png';
import ButtonPrimary from '../../common/buttonPrimary';
import UserIcon from '../../../assets/svg/user.svg';
import LockIcon from '../../../assets/svg/lock.svg';
import PrivacyIcon from '../../../assets/svg/privacy.svg';
import HelpIcon from '../../../assets/svg/help.svg';
import RightArrowIcon from '../../../assets/svg/rightArrow.svg';

const ProfileScreen = () => {
  return (
    <View className="flex flex-col p-3 h-full space-y-1 bg-white">
      <View className="basis-10p justify-center">
        <Text className="text-4xl text-darkprimary">Profile</Text>
      </View>
      <View className="basis-10p bg-primaryColors-100 rounded-3xl  flex-row align-center">
        <View className="basis-1/4  items-center justify-center">
          <Image source={Avatar} resizeMode="cover" />
        </View>
        <View className="basis-3/4  justify-center">
          <Text className="text-xl text-darkprimary">Ayush Parashar</Text>
          <Text>ayush.parse34@gmail.com</Text>
        </View>
      </View>
      <View className="basis-3/6 pt-5 space-y-5">
        <TouchableOpacity className="flex-row h-14">
          <View className="basis-2/12 justify-center">
            <UserIcon width={35} height={35} />
          </View>
          <View className="basis-8/12 justify-center">
            <Text className="text-darkprimary text-xl font-normal">
              Business Profile
            </Text>
          </View>
          <View className="basis-2/12 justify-center items-end">
            <RightArrowIcon width={35} height={35} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity className="flex-row h-14">
          <View className="basis-2/12 justify-center">
            <LockIcon width={35} height={35} />
          </View>
          <View className="basis-8/12 justify-center">
            <Text className="text-darkprimary text-xl font-normal">
              Change Password
            </Text>
          </View>
          <View className="basis-2/12 justify-center items-end">
            <RightArrowIcon width={35} height={35} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity className="flex-row h-14">
          <View className="basis-2/12 justify-center">
            <PrivacyIcon width={35} height={35} />
          </View>
          <View className="basis-8/12 justify-center">
            <Text className="text-darkprimary text-xl font-normal">
              Privacy Policy
            </Text>
          </View>
          <View className="basis-2/12 justify-center  items-end">
            <RightArrowIcon width={35} height={35} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity className="flex-row h-14">
          <View className="basis-2/12 justify-center">
            <HelpIcon width={35} height={35} />
          </View>
          <View className="basis-8/12 justify-center">
            <Text className="text-darkprimary text-xl font-normal">
              Help & Support
            </Text>
          </View>
          <View className="basis-2/12 justify-center items-end">
            <RightArrowIcon width={35} height={35} />
          </View>
        </TouchableOpacity>
      </View>
      <View className=" justify-center items-center ">
        <View className="w-30">
          <ButtonPrimary title="logout" type="secondary" />
        </View>
      </View>
    </View>
  );
};

export default ProfileScreen;
