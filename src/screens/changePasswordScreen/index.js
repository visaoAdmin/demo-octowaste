import {View} from "react-native"
import ChangePasswordForm from "../../components/forms/changePasswordForm"

const PasswordScreen=({navigation})=>{
    return(
        <View className="bg-white" >
            <ChangePasswordForm navigation={navigation}/>
        </View>
        
    )
}

export default PasswordScreen