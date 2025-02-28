import { configureStore, createSlice } from '@reduxjs/toolkit';

let axiosInstance = createSlice({
    name: "axiosInstance",
    initialState: null,
    // setAxiosInstace: payload를 axiosInstance값으로 설정하는 함수
    // Home에서 로그인 후 생성된 axiosInstace값으로 설정하기 위함
    reducers: {
        setAxiosInstance: (state, action) => action.payload,
    }
});

export const { setAxiosInstance } = axiosInstance.actions;

export default configureStore({
    reducer: {
        axiosInstance: axiosInstance.reducer,
    }
})