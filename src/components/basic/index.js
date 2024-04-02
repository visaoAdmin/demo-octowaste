
import { View, Text } from "react-native"
import LocationIcon from '../../../assets/common/navigation.svg'

export const EmptyLocation=()=>{
    return(
      <View className="justify-center items-center h-96	space-y-4		">
        <LocationIcon  />
        <Text className="text-lg text-label" >please select location</Text>
      </View>
    )
  }