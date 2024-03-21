import { View, Text } from "react-native"
import InputPrimary from "../../../../common/inputPrimary"

const BusinessDetails=()=>{
    return(
        <View className="basis-70p mx-4 flex flex-col space-y-4">
            <Text className="text-darkprimary text-3xl">Enter Business Details</Text>
            <View>
            <InputPrimary label="Company Name" />
          </View>
          <View>
            <InputPrimary label="ABN Number" />
          </View>
          <View>
            <InputPrimary label="BSB Number" />
          </View>
          <View>
            <InputPrimary label="Account Number" />
          </View>
        </View>
    )
}

export default BusinessDetails