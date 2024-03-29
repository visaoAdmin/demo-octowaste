import {View, Text} from 'react-native'
import JobEntitySection from '../../job/jobEntitySection'


const JobPrice=({price})=>{
    return(
        <JobEntitySection label="Price (AUD)" isIcon={false}>
        <View className="p-4" >
        <Text>{price}$</Text>
        </View>
    </JobEntitySection>
    )
}

export default JobPrice