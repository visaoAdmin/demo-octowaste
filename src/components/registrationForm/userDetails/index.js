import { View, Text } from "react-native"
import InputPrimary from "../../../common/inputPrimary"

const UserDetails=()=>{
    return(
        <View className="basis-70p mx-4 flex flex-col space-y-4">
            <Text className="text-darkprimary text-3xl">tell is more...</Text>
            <View>
            <InputPrimary label="First Name" />
          </View>
          <View>
            <InputPrimary label="Setup Password" />
          </View>
          <View>
            <InputPrimary label="Confirm Password" />
          </View>
        </View>
    )
}

export default AccountDetails