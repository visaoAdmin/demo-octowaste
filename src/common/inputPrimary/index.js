import React from "react";
import { TextInput } from "@react-native-material/core";
import {View, Text } from 'react-native';


const InputPrimary=(props)=>{
    const {label,errorMessage} = props
    return(
        <View>
            <TextInput secureTextEntry={true} placeholder={label} placeholderTextColor="#c42c21" variant="outlined" label={label}  />
            {errorMessage &&  <Text className="text-red-500">{errorMessage}</Text> }
           
        </View>
        
    )
}

export default InputPrimary