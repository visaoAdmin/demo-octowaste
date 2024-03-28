import get from 'lodash/get'

export const getBusinessProfilePayload=(payload)=>{
    return {
        name : get(payload,'company_name'),
        abn:get(payload,'abn_number'),
        bsb:get(payload,'bsb_number'),
        account_details : get(payload,'account_number')
    }
}