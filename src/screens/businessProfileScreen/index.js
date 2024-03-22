import {View} from "react-native"

import BusinessDetailsForm from "../../components/forms/businessProfileForm"

const BusinessProfileScreen=({navigation})=>{
    return (
        <View className="bg-white" >
            <BusinessDetailsForm navigation={navigation}/>
        </View>
    )
    
}

export default BusinessProfileScreen