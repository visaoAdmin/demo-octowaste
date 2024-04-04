const adminArr = [
  {
    label: 'Total Jobs',
    key: 'total_jobs',
    prefix: '',
  },
  {
    label: 'Total Users',
    key: 'total_users',
    prefix: '',
  },
  {
    label: 'Total Active User',
    key: 'total_active_users',
    prefix: '',
  },
  {
    label: 'Total Sales',
    key: 'total_sales',
    prefix: '$',
  },
];

const seekerArr = [
  {
    label: 'Completed jobs',
    key: 'total_completed_jobs',
    prefix: '',
  },
  {
    label: 'Spending',
    key: 'total_spending',
    prefix: '$',
  },

  {
    label: 'Jobs Created',
    key: 'total_jobs',
    prefix: '',
  },
  {
    label: 'Accpted Jobs',
    key: 'total_ongoing_jobs',
    prefix: '',
  },
];

const recyclerArr = [
  {
    label: 'Total Completed jobs',
    key: 'total_completed_jobs',
    prefix: '',
  },
  {
    label: 'Total Earnings',
    key: 'total_earnings',
    prefix: '$',
  },

  {
    label: 'Total Offers',
    key: 'total_active_jobs',
    prefix: '',
  },
  {
    label: 'Total Accepted',
    key: 'total_ongoing_jobs',
    prefix: '',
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

