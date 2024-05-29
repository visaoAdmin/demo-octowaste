import {useCallback, useEffect, useState} from 'react';
import {View, Text, FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {FAB} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';

import get from 'lodash/get';
import isEmpty from 'lodash/isEmpty';
import assign from 'lodash/assign';

import {ADD_JOB_SCREEN} from '../../constants/routes';
import JobCard from '../../components/jobCard';
import Loader from '../../common/Loader';
import {getJobs} from '../../redux/actions/jobAction';
import JobIcon from '../../../assets/common/noJob.svg';
import RecyclerActions from '../../components/recyclerActions';
import SeekerActions from '../../components/seekerActions';
import moment from 'moment';
import {Calender} from '../../components/basic';
import QuatationForm from '../../components/forms/quatationForm';

const EmptyJobList = () => {
  return (
    <View className="justify-center items-center h-full flex-1 space-y-3">
      <JobIcon />
      <View className="items-center">
        <Text className="text-xl text-label">No active job available </Text>
        <Text className="text-textprimary">Your job will be appear here </Text>
      </View>
    </View>
  );
};

const JobScheduleScreen = props => {
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [initialLoader, setInitialLoader] = useState(true);
  const role = useSelector(state => get(state, 'user.user.role.value'));
  const [jobs, setJobs] = useState({
    data: [],
    pagination: {per_page: 20, current_page: 1},
    date: moment().format('YYYY-MM-DD'),
  });

  const [quatationModal, setQuatationModal] = useState({
    visible: false,
    data: {},
    edit: false,
  });

  const toggleQuatationModal = (data = {}) => {
    assign(quatationModal, {
      visible: !get(quatationModal, 'visible'),
      data: data,
    });
    setQuatationModal({...quatationModal});
  };

  const fetchJobs = (page = 1, date) => {
    let params = {
      page: page,
      limit: get(jobs, 'pagination.per_page'),
      pickup_date: date,
    };
    setLoading(true);
    dispatch(getJobs(params))
      .then(result => {
        const updatedData =
          page === 1
            ? [...get(result, 'data')]
            : [...get(jobs, 'data', []), ...get(result, 'data')];
        assign(jobs, {
          data: updatedData,
          pagination: get(result, 'meta.pagination'),
          date: date,
        });
        setJobs({...jobs});
        setLoading(false);
        if (initialLoader) {
          setInitialLoader(false);
        }
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const getActions = (role, item) => {
    switch (role) {
      case 2:
        return (
          <SeekerActions
            navigation={props.navigation}
            job={item}
            onRefresh={onRefresh}
            setLoading={setLoading}
            setInitialLoader={setInitialLoader}
          />
        );
      case 3:
        return (
          <RecyclerActions
            navigation={props.navigation}
            job={item}
            onRefresh={onRefresh}
            setLoading={setLoading}
            setInitialLoader={setInitialLoader}
            toggleQuatationModal={toggleQuatationModal}
          />
        );
    }
  };

  const onChangeDate = val => {
    setInitialLoader(true);
    assign(jobs, {
      data: [],
    });
    fetchJobs(1, val);
  };

  const onRefresh =() => {
    assign(jobs, {
      data: [],
    });
    fetchJobs(1, get(jobs, 'date'));
  };

  useEffect(() => {
    if (isFocused) {
      setInitialLoader(true);
      onRefresh();
    }
  }, [isFocused]);

  return (
    <>
      <View className="flex flex-col bg-white">
        <View className="basis-3/12 z-10 ">
          <Calender onChangeDate={onChangeDate} value={get(jobs, 'date')} />
        </View>
        <View className="basis-9/12 ">
          {initialLoader && <Loader loading={loading} />}

          {get(jobs, 'data', []).length > 0 ? (
            <FlatList
              data={get(jobs, 'data')}
              className="px-5"
              contentContainerStyle={{paddingBottom: 10}}
              ListHeaderComponent={
                <View className="basis-1/12 bg-red justify-between items-center flex-row">
                  <Text className="text-2xl font-medium text-label">
                    Jobs Schedule
                  </Text>
                </View>
              }
              renderItem={({item, index}) => (
                <JobCard
                  key={get(item, 'id')}
                  job={item}
                  index={index}
                  navigation={props.navigation}
                  actions={getActions(role, item, setInitialLoader)}
                  role={role}
                />
              )}
              keyExtractor={item => get(item, 'id')}
              onEndReachedThreshold={0.3}
              onEndReached={() => {
                if (
                  get(jobs, 'pagination.current_page') <
                  get(jobs, 'pagination.total_pages')
                ) {
                  fetchJobs(
                    get(jobs, 'pagination.current_page') + 1,
                    get(jobs, 'date'),
                  );
                }
              }}
              ListFooterComponent={
                loading && !isEmpty(get(jobs, 'data')) ? (
                  <View className="h-20 bg-white">
                    <Loader loading={loading} />
                  </View>
                ) : null
              }
            />
          ) : (
            <EmptyJobList />
          )}
        </View>
      </View>
      {role === 2 && (
        <FAB
          icon="plus"
          style={{
            position: 'absolute',
            margin: 16,
            right: 0,
            bottom: 0,
          }}
          className="bg-backgroundprimary"
          onPress={() =>
            props.navigation.navigate(ADD_JOB_SCREEN, {
              navigation: props.navigation,
            })
          }
        />
      )}
      {get(quatationModal, 'visible') && (
        <QuatationForm
          visible={get(quatationModal, 'visible')}
          toggleModal={toggleQuatationModal}
          navigation={props.navigation}
          jobId={get(quatationModal, 'data.id')}
          edit={false}
          onSuccess={() => {
            fetchJobs(1, get(jobs, 'date'));
          }}
        />
      )}
    </>
  );
};

export default JobScheduleScreen;
