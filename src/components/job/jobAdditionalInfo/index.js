import {useState} from 'react';
import {View, Text} from 'react-native';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';

import get from 'lodash/get'
import assign from 'lodash/assign'

const JobAdditionalInfo = ({job, setJob} ) => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };
  const [comments, setComments] = useState(get(job,'comments'))

  return (
    <View>
      <JobEntitySection label="Additional comments" onClickIcon={toggleModal} >
        <View className="p-4">
        <Text>{get(job,'comments')}</Text>
        </View>
        
        </JobEntitySection>
      <Overlay
        visible={visible}
        toggle={toggleModal}
        footer={
          <ButtonPrimary
            title="Save"
            type="primary"
            extraProps={{className: 'w-full'}}
            onClick={()=>{
              assign(job,{
                comments : comments
              })
              setJob({...job})
              setVisible(false)
            }}
          />
        }>
        <Text className="mb-4 text-base	font-normal text-textprimary">
          Additional Comments
        </Text>
        <InputPrimary
          label={'Comments'}
          Props={{
            multiline: true,
            numberOfLines: 4,
            value: comments || null,
            onChangeText: text => {
              setComments(text)
            },
          }}
        />
      </Overlay>
    </View>
  );
};

export default JobAdditionalInfo;
