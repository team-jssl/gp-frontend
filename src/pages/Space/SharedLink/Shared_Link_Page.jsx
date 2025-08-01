import Querybar from "../../Home/Querybar.jsx";
import TabsForSharing from "./Tabs_For_Sharing.jsx";
import Space_Header from "../Space_Header.jsx";

import { useEffect, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { useDispatch } from "react-redux";
import createAxiosInstance from "../../../API/createAxiosInstance.jsx";
import { setAxiosInstance } from "../../../store.js";

function Shared_Link() {
    const auth = useAuth();
    const navigate = useNavigate();
    const axiosInstance = createAxiosInstance(auth);
    let dispatch = useDispatch();
    dispatch(setAxiosInstance(axiosInstance));

    // 파라미터에서 space_id 받아옴
    const { sharing_id } = useParams();
    //console.log(space_id);

    // space_title 받아옴
    // -> 지금은 하드 코딩된거라 추후에 홈화면측에서 타이틀도 같이 넘겨줄 것
    const location = useLocation();
    //const space_title = location.state?.title;

    //console.log(space_title);
    const [spaceArr, setSpaceArr] = useState([]);
    const [cards, setCards] = useState([]);
    const space_title = spaceArr.find((item) => item.spaceId === space_id)?.title;

    useEffect(() => {
        console.log(sharing_id);

        const getDatasInSharingView = async () => {
            try {
                console.log(auth);
                if (!auth || !sharing_id) return;
                console.log("sharing_id에서 카드 정보들 가져오기");

                const axiosInstance = createAxiosInstance(auth);

                console.log(axiosInstance);
                axiosInstance
                    .get(`/share/${sharing_id}/cards`)
                    .then((result) => {
                        console.log(result.data);
                        setCards(result.data);
                    })
                    .catch((e) => {
                        console.log(e);
                    });
            } catch (e) {
                console.error(e);
            }
        };

        getDatasInSharingView();


    }, [auth, sharing_id])

    /*useEffect(() => {
        const getInitialDataInSpaceView = async () => {
            try {
                console.log(auth);
                console.log(space_id);
                if (!auth || !space_id) return;
                console.log("space_id 정보 새롭게 가져오기");

                const axiosInstance = createAxiosInstance(auth);

                console.log(axiosInstance);
                axiosInstance
                    .get("/spaces")
                    .then((result) => {
                        setSpaceArr(result.data);
                        console.log(result.data);
                    })
                    .catch((e) => {
                        console.log(e);
                    });
            } catch (e) {
                console.error(e);
            }
        };

        getInitialDataInSpaceView();
    }, [auth, space_id]);*/

    return (
        <div className="flex min-w-screen max-h-screen bg-gray-100">
            <div
                className="flex-1 flex flex-col min-h-screen"
                data-section="Main content area"
            >
                <div
                    className="flex-1 p-3 flex flex-col gap-3 overflow-y-auto "
                    data-section="content flex area"
                >
                    <div className="h-10 ">
                        <div className="w-full flex justify-between items-center px-3 ">
                            {/* 스페이스 라벨 */}
                            <div className="border border-neutral-800 rounded px-[16px] py-[5px] text-[16px] text-[#666] font-[600]">
                                💻 {space_title}
                            </div>
                        </div>
                    </div>
                    <div className="flex-1">
                        <TabsForSharing></TabsForSharing>
                    </div>
                </div>
            </div>
        </div>
    );

}

export default Shared_Link;