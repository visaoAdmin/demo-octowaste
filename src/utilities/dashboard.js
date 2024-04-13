const adminArr = [
  {
    label: 'Total Jobs',
    key: 'total_jobs',
    prefix: '',
    redirect: 'Jobs',
    filter:{}
  },
  {
    label: 'Total Users',
    key: 'total_users',
    prefix: '',
    redirect: 'Users',
  },
  {
    label: 'Total Active Users',
    key: 'total_active_users',
    prefix: '',
    redirect: 'Users',
  },
  {
    label: 'Total Sales',
    key: 'total_sales',
    prefix: '$',
    redirect: 'Jobs',
  },
];

const seekerArr = [
  {
    label: 'Completed Jobs',
    key: 'total_completed_jobs',
    prefix: '',
    redirect: 'Jobs',
  },
  {
    label: 'Spending',
    key: 'total_spending',
    prefix: '$',
    redirect: 'Jobs',
  },

  {
    label: 'Jobs Created',
    key: 'total_jobs',
    prefix: '',
    redirect: 'Jobs',
  },
  {
    label: 'Accepted Jobs',
    key: 'total_ongoing_jobs',
    prefix: '',
    redirect: 'Jobs',
  },
];

const recyclerArr = [
  {
    label: 'Total Completed Jobs',
    key: 'total_completed_jobs',
    prefix: '',
    redirect: 'Jobs',
  },
  {
    label: 'Total Earnings',
    key: 'total_earnings',
    prefix: '$',
    redirect: 'Jobs',
  },

  {
    label: 'Total Offers',
    key: 'total_active_jobs',
    prefix: '',
    redirect: 'Jobs',
  },
  {
    label: 'Total Accepted',
    key: 'total_ongoing_jobs',
    prefix: '',
    redirect: 'Jobs',
  },
];

export const getStatusArr = role => {
  switch (role) {
    case 1:
      return adminArr;
    case 2:
      return seekerArr;
    case 3:
      return recyclerArr;
  }
};
