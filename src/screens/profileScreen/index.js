import { View, Text, Image } from "react-native"
import Avatar from '../../../assets/images/Avatars.png'
import ButtonPrimary from "../../common/buttonPrimary"
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';


const ProfileScreen=()=>{
    const a=0
    return(
        <View className="flex flex-col p-3 h-full space-y-1 bg-white">
            <View className="basis-10p justify-center">
                <Text className="text-3xl text-darkprimary" >Profile</Text>
            </View>
            <View className="basis-10p bg-primaryColors-100 rounded-3xl  flex-row align-center">
               <View className="basis-1/4  items-center justify-center">
               <Image source={Avatar} resizeMode="cover" />
               </View>
               <View className="basis-3/4  justify-center">
               <Text className="text-xl text-darkprimary" >Ayush Parashar</Text>
               <Text >ayush.parse34@gmail.com</Text>
               </View>
               
            </View>
            <View className="basis-3/6 pt-5 space-y-5">
                <View className="flex-row h-14">
                    <View className="basis-2/12 justify-center">
                    <Icon name="axis-y-rotate-clockwise" size={18} color={'#d9d9d9'} />
                        {/* <Text>image</Text> */}
                    </View>
                    <View className="basis-8/12 justify-center">
                        <Text className="text-darkprimary text-xl font-normal">Business Profile</Text>
                    </View>
                    <View className="basis-2/12 justify-center ">
                        <Text>image</Text>
                    </View>

                </View>
                <View className="flex-row h-14">
                    <View className="basis-2/12 justify-center">
                        <Text>image</Text>
                    </View>
                    <View className="basis-8/12 justify-center">
                        <Text className="text-darkprimary text-xl font-normal">Change Password</Text>
                    </View>
                    <View className="basis-2/12 justify-center ">
                        <Text>image</Text>
                    </View>

                </View>
                <View className="flex-row h-14">
                    <View className="basis-2/12 justify-center">
                        <Text>image</Text>
                    </View>
                    <View className="basis-8/12 justify-center">
                        <Text className="text-darkprimary text-xl font-normal">Privacy Policy</Text>
                    </View>
                    <View className="basis-2/12 justify-center ">
                        <Text>image</Text>
                    </View>

                </View>
                <View className="flex-row h-14">
                    <View className="basis-2/12 justify-center">
                        <Text>image</Text>
                    </View>
                    <View className="basis-8/12 justify-center">
                        <Text className="text-darkprimary text-xl font-normal">Help & Support</Text>
                    </View>
                    <View className="basis-2/12 justify-center ">
                        <Text>image</Text>
                    </View>

                </View>
            </View>
            <View className=' justify-center items-center '>
                <View className="w-30">
                <ButtonPrimary title="logout" type="secondary" />
                </View>
               
            </View>
        </View>
    )
}
 
export default ProfileScreen