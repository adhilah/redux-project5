const initialState = {
    loading:false,
    data:null,
    error:null,
};

const reducer = (state = initialState, action) => {
    switch(action.type){
        case "FETCH_START":
            return { loading:true, data:null, error:null};
        
        case "FETCH_SUCCESS":
            return { loading:false, data:action.payload, error:null};

        case "FETCH_ERROR":
            return { loading:false, data:null, error:action.payload};

        default:
            return state;
    }
};
export default reducer;