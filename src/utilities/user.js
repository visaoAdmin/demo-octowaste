import get from 'lodash/get'

export const getBusinessProfilePayload=(payload)=>{
    return {
        name : get(payload,'company_name'),
        abn:get(payload,'abn_number'),
        bsb:get(payload,'bsb_number'),
        account_details : get(payload,'account_number',undefined),
        trade_name : get(payload,'trade_name')
    }
}

export const userFilters = [
    {
      name: 'All',
      value: 2,
    },
    {
      name: 'Rejected',
      value: -1,
    },
    {
      name: 'Approved',
      value: 1,
    },
    {
      name: 'Pending',
      value: 0,
    },
  ];