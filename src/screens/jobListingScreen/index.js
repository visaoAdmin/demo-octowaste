import {useEffect, useState} from 'react';
import {View, Text, ScrollView, FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import Icon from 'react-native-vector-icons/AntDesign';
import {FAB} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';

import get from 'lodash/get';
import isEmpty from 'lodash/isEmpty';
import assign from 'lodash/assign';
import map from 'lodash/map';
import omitBy from 'lodash/omitBy';
import moment from 'moment';

import DateRangePicker from '../../common/dateRangePicker';
import OvalIcon from '../../../assets/icons/common/oval.svg';
import CalendarIcon from '../../../assets/icons/tabicons/calendar.svg';
import {ADD_JOB_SCREEN, HOME_SCREEN} from '../../constants/routes';
import JobCard from '../../components/jobCard';
import Loader from '../../common/Loader';
import {getJobs} from '../../redux/actions/jobAction';
import Action from '../../common/action';
import {JOB_DETAILS_SCREEN} from '../../constants/routes';
import {jobFilters, recyclerJobFilters} from '../../utilities/jobs';
import JobIcon from '../../../assets/common/noJob.svg';
import RecyclerActions from '../../components/recyclerActions';
import FilterChip from '../../common/filterChip';
import SeekerActions from '../../components/seekerActions';
import Overlay from '../../common/overlay';
import ButtonPrimary from '../../common/buttonPrimary';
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

const AdminActions = ({navigation, job}) => {
  return (
    <>
      <Action
        title="View details"
        extraClass="flex-1"
        onClick={() =>
          navigation.navigate(JOB_DETAILS_SCREEN, {
            navigation: navigation,
            jobId: get(job, 'id'),
            onBack: HOME_SCREEN,
          })
        }
      />
    </>
  );
};

const getInitialFilters = (isRecycler, params = {}) => {
  const filter = {};

  if (isRecycler) {
    assign(filter, {status: undefined});
  } else {
    assign(filter, {state: 'upcoming'});
  }
  if (get(params, 'start_date') && get(params, 'end_date')) {
    assign(filter, {
      start_date: get(params, 'start_date'),
      end_date: get(params, 'end_date'),
    });
  }
  if ('state' in params) {
    assign(filter, {
      state: get(params, 'state'),
    });
  }
  if ('status' in params) {
    assign(filter, {
      status: get(params, 'status'),
    });
  }
  return filter;
};

const JobListingScreen = props => {
  const params = get(props, 'route.params');
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [paymentMethodOverlay, setPaymentOverLay] = useState(false);
  const [initialLoader, setInitialLoader] = useState(true);
  const role = useSelector(state => get(state, 'user.user.role.value'));
  const isRecycler = role === 3;
  const filters = isRecycler ? recyclerJobFilters : jobFilters;
  const initialFilters = getInitialFilters(isRecycler, params);
  const user = useSelector(state => get(state, 'user.user'));

  const [jobs, setJobs] = useState({
    data: [],
    pagination: {per_page: 20, current_page: 1},
    filter: {
      ...initialFilters,
    },
  });

  const [quatationModal, setQuatationModal] = useState({
    visible: false,
    data: {},
    edit: false,
  });

  const toggleQuatationModal = (data={}) => {
    assign(quatationModal,{
      visible : !get(quatationModal,'visible'),
      data : data
    })
    setQuatationModal({...quatationModal});
  };

  const fetchJobs = (page = 1, filter) => {
    let params = {
      page: page,
      limit: get(jobs, 'pagination.per_page'),
      ...omitBy(filter, value => value === undefined),
    };
    setLoading(true);
    dispatch(getJobs(params))
      .then(result => {
        setJobs({
          data:
            page === 1
              ? get(result, 'data')
              : [...get(jobs, 'data', []), ...get(result, 'data')],
          pagination: get(result, 'meta.pagination'),
          filter: filter,
        });
        setLoading(false);
        if (initialLoader) {
          setInitialLoader(false);
        }
      })
      .catch(() => {
        setLoading(false);
      });
  };

  console.log('check jobs-->',jobs)

  const getActions = (role, item) => {
    switch (role) {
      case 1:
        return <AdminActions navigation={props.navigation} job={item} />;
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

  const onChangeFilter = val => {
    setInitialLoader(true);
    assign(jobs, {
      data: [],
    });
    const filter = {
      ...get(jobs, 'filter'),
      [isRecycler ? 'status' : 'state']: val,
    };
    fetchJobs(1, filter);
  };

  const onSelectDate = date => {
    const dates = {
      start_date: get(date, 'start'),
      end_date: get(date, 'end'),
    };

    fetchJobs(1, {...get(jobs, 'filter'), ...dates});
  };

  const onRefresh = () => {
    fetchJobs(1, get(jobs, 'filter') );
  };

  useEffect(() => {
    if (isFocused) {
      setInitialLoader(true);
      fetchJobs(1, initialFilters);
    }
  }, [isFocused]);

  return (
    <>
    {initialLoader && <Loader loading={loading} />}
      <View className="flex flex-col bg-white">
        
        <View className=" basis-1/12 bg-red px-5 justify-between items-center flex-row">
          <Text className="text-2xl font-normal text-label">Jobs</Text>
          <View className=" mt-2">
            <DateRangePicker
              label={
                <View className="flex-row item-center justify-center">
                  {get(jobs, 'filter.start_date') && (
                    <>
                      <View className=" pt-1">
                        <OvalIcon height={14} width={14} />
                      </View>

                      <Text className="text-sm text-label font-semibold mb-2">
                        {` ${moment(
                          get(jobs, 'filter.start_date'),
                          'YYYY-MM-DD',
                        ).format('DD-MM-YYYY')} -  ${moment(
                          get(jobs, 'filter.end_date'),
                          'YYYY-MM-DD',
                        ).format('DD-MM-YYYY')}`}
                      </Text>
                    </>
                  )}
                  <View className="pt-1 ml-1">
                    <CalendarIcon height={14} width={14} />
                  </View>
                </View>
              }
              onSelectDate={onSelectDate}
              statistics={jobs}
            />
          </View>
        </View>

        <View className="basis-1/12 flex flex-row items-center pl-5">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {map(filters, jobFilter => (
              <FilterChip
                label={get(jobFilter, 'name')}
                selected={
                  get(jobFilter, 'value') ===
                  get(jobs, `filter.${isRecycler ? 'status' : 'state'}`)
                }
                value={get(jobFilter, 'value')}
                onClick={val => onChangeFilter(val)}
              />
            ))}
          </ScrollView>
        </View>

        <View className="basis-10/12 ">
          {get(jobs, 'data', []).length > 0 ? (
            <FlatList
              data={get(jobs, 'data')}
              className="px-5"
              contentContainerStyle={{paddingBottom: 10}}
              renderItem={({item, index}) => (
                <JobCard
                  job={item}
                  index={index}
                  navigation={props.navigation}
                  actions={getActions(role, item, setInitialLoader)}
                  role={role}
                />
              )}
              keyExtractor={item => get(item, 'id')}
              onEndReachedThreshold={0.5}
              onEndReached={() => {
                if (
                  get(jobs, 'pagination.current_page') <
                    get(jobs, 'pagination.total_pages') &&
                  !loading
                ) {
                  fetchJobs(
                    get(jobs, 'pagination.current_page') + 1,
                    get(jobs, 'filter'),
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
      <PaymentMethodPendingOverlay
        visible={paymentMethodOverlay}
        navigation={props.navigation}
        toggle={() => {
          setPaymentOverLay(false);
        }}
      />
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
          onPress={() => {
            if (!get(user, 'default_payment_method')) {
              setPaymentOverLay(true);
              return;
            }
            props.navigation.navigate(ADD_JOB_SCREEN, {
              navigation: props.navigation,
            });
          }}
        />
      )}
      {get(quatationModal,'visible') &&
        <QuatationForm
          visible={get(quatationModal, 'visible')}
          toggleModal={toggleQuatationModal}
          navigation={props.navigation}
          jobId = {get(quatationModal, 'data.id')}
          edit={false}
          onSuccess = {()=>{}}
        />
      }
    </>
  );
};


const PaymentMethodPendingOverlay = ({visible, navigation, toggle}) => {
  return (
    <Overlay visible={visible} toggle={toggle}>
      <View className="flex, flex-Col rounded-t-3xl bg-white h-72">
        <View className=" basis-4/12  flex justify-center items-center">
          <Icon name="creditcard" size={50} />
        </View>
        <View className="basis-4/12 items-center">
          <Text className="text-lg text-tertiary font-medium">
            Add a Payment Method to Create Jobs
          </Text>
          <Text className="text-sm text-center mt-2">
            Start your journey by adding your card details. It's quick and easy
            – just a few clicks away!
          </Text>
        </View>
        <View className="basis-4/12 mx-5 mt-2">
          <ButtonPrimary
            title="Add Payment Method"
            type="primary"
            onClick={() => {
              toggle();
              navigation.navigate('PAYMENTS');
            }}
          />
        </View>
      </View>
    </Overlay>
  );
};

export default JobListingScreen;
