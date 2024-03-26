import get from 'lodash/get'


export const getitemsInitialValues=(edit,item)=>{
    const itemInitialValue= {
        item_type: {value: edit ?get(item,'item_type') : undefined, errorMessage: null},
        brand: {value: edit ?get(item,'brand') : undefined, errorMessage: null},
        category: {value: edit ?get(item,'category') : undefined, errorMessage: null},
        quantity: {value: edit ?get(item,'quantity') : undefined, errorMessage: null},
        package_type: {value: edit ?get(item,'package_type') : undefined, errorMessage: null},
        width: {value: edit ?get(item,'width') : undefined, errorMessage: null},
        height: {value: edit ?get(item,'height') : undefined, errorMessage: null},
        length: {value: edit ?get(item,'length') : undefined, errorMessage: null},
        serial_number: {value: edit ?get(item,'serial_number') : undefined, errorMessage: null},
      }
    return itemInitialValue
}