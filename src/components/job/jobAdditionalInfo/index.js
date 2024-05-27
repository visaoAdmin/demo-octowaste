import {useState} from 'react';
import {View, Text} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';

import get from 'lodash/get';
import assign from 'lodash/assign';

const JobAdditionalInfo = ({job, setJob}) => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };
  const [comments, setComments] = useState(get(job, 'comments.value', ''));

  return (
    <View>
      <JobEntitySection
        label="Additional comments"
        onClickIcon={toggleModal}
        icon={
          get(job, 'comments.value') && (
            <Icon
              name="mode-edit"
              size={24}
              onPress={() => toggleModal(true)}
            />
          )
        }>
        <View className="p-5">
          <Text className="text-sm text-label">
            {get(job, 'comments.value')
              ? get(job, 'comments.value')
              : 'Add details'}
          </Text>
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
            onClick={() => {
              if (comments.length < 250) {
                assign(get(job, 'comments'), {
                  value: comments,
                });
                setJob({...job});
                setVisible(false);
              }
            }}
          />
        }>
        <View className="mb-5">
          <Text className="mb-4 text-base	font-normal text-textprimary">
            Additional Comments
          </Text>
          <InputPrimary
            label={'Comments'}
            style={{height: 115}}
            errorMessage={
              comments.length > 250 ? 'Comment should less than 250 words' : ''
            }
            Props={{
              multiline: true,
              numberOfLines: 4,
              value: comments || null,
              onChangeText: text => {
                setComments(text);
              },
            }}
          />
        </View>
      </Overlay>
    </View>
  );
};

export default JobAdditionalInfo;
