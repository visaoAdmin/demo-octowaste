import {useEffect, useState} from 'react';
import {View, Text, ScrollView, FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Chip} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';

import get from 'lodash/get';
import isEmpty from 'lodash/isEmpty';
import assign from 'lodash/assign';
import map from 'lodash/map';
import omit from 'lodash/omit';

import {COLOR_TERTIARY_LIGHT} from '../../styles/style-constants';
import Loader from '../../common/Loader';
import {getUsers} from '../../redux/actions/userAction';
import Action from '../../common/action';
import {JOB_DETAILS_SCREEN} from '../../constants/routes';
import UserCard from '../../components/userCard';
import {userFilters} from '../../utilities/user';
import Users from '../../../assets/common/users.svg';

const FilterChip = ({selected, label, value, onClick}) => {
  return (
    <Chip
      mode="outlined"
      selected={selected}
      className="h-8 mx-1 justify-center items-center rounded-lg "
      showSelectedOverlay={true}
      selectedColor={COLOR_TERTIARY_LIGHT}
      rippleColor="green"
      onPress={() => onClick(value)}
      showSelectedCheck={false}>
      {label}
    </Chip>
  );
};

const SeekerActions = ({navigation, job}) => {
  return (
    <>
      <Action title="More Info1" extraClass="mr-3 basis-1/2 " />
      <Action
        title="View details"
        extraClass="basis-1/2 "
        onClick={() =>
          navigation.navigate(JOB_DETAILS_SCREEN, {
            navigation: navigation,
            jobId: get(job, 'id'),
          })
        }
      />
    </>
  );
};

const EmptyList = () => {
  return (
    <View className="justify-center items-center h-full flex-1">
      <Users />
      <Text className="text-3xl text-textprimary">No users</Text>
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
          })
        }
      />
    </>
  );
};

const UserListingScreen = props => {
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [initialLoader, setInitialLoader] = useState(true);
  const role = useSelector(state => get(state, 'user.user.role.value'));
  const [users, setUsers] = useState({
    data: [],
    pagination: {per_page: 5, current_page: 1},
    status: 0,
  });

  const fetchUsers = (page = 1, status) => {
    let params = {
      page: page,
      limit: get(users, 'pagination.per_page'),
      status: status,
    };
    if (status === 2) {
      params = omit(params, ['status']);
    }
    setLoading(true);
    dispatch(getUsers(params))
      .then(result => {
        assign(users, {
          data:
            page === 1
              ? get(result, 'data')
              : [...get(users, 'data', []), ...get(result, 'data')],
          pagination: get(result, 'meta.pagination'),
          status: status,
        });
        setUsers({...users});
        setLoading(false);
        if (initialLoader) {
          setInitialLoader(false);
        }
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onChangeFilter = val => {
    setInitialLoader(true);
    assign(users, {
      data: [],
    });
    fetchUsers(1, val);
  };

  const onRefresh=()=>{
    fetchUsers(1, get(users, 'status'))
  }

  useEffect(() => {
    isFocused && onRefresh();
  }, [isFocused]);

  return (
    <>
      <View className="flex flex-col bg-white">
        {initialLoader && <Loader loading={loading} />}
        <View className=" basis-1/12 bg-red px-5 justify-center">
          <Text className="text-2xl font-normal text-label">Users</Text>
        </View>

        <View className="basis-1/12 flex flex-row items-center pl-5">
          <ScrollView horizontal>
            {map(userFilters, userFilter => (
              <FilterChip
                label={get(userFilter, 'name')}
                selected={get(userFilter, 'value') === get(users, 'status')}
                value={get(userFilter, 'value')}
                onClick={val => onChangeFilter(val)}
              />
            ))}
          </ScrollView>
        </View>

        <View className="basis-10/12 ">
          {get(users, 'data').length > 0 ? (
            <FlatList
              data={get(users, 'data')}
              className="px-5"
              contentContainerStyle={{paddingBottom: 10}}
              renderItem={({item}) => (
                <UserCard
                  user={item}
                  navigation={props.navigation}
                  actions={
                    role === 1 ? (
                      <AdminActions navigation={props.navigation} job={item} />
                    ) : (
                      <SeekerActions navigation={props.navigation} job={item} />
                    )
                  }
                  onRefresh={onRefresh}
                />
              )}
              keyExtractor={item => get(item, 'id')}
              onEndReached={() => {
                if (
                  get(users, 'pagination.current_page') <
                  get(users, 'pagination.total_pages') - 1
                ) {
                  fetchUsers(
                    get(users, 'pagination.current_page') + 1,
                    get(users, 'status'),
                  );
                }
              }}
              ListFooterComponent={
                loading && !isEmpty(get(users, 'data')) ? (
                  <View className="h-20 bg-white">
                    <Loader loading={loading} />
                  </View>
                ) : null
              }
            />
          ) : (
            <EmptyList />
          )}
        </View>
      </View>
    </>
  );
};

export default UserListingScreen;
