function Today_Content(props) {
    return (
        <div className="w-96">
            <div className='bg-white flex flex-col gap-[20px] px-[28px] py-[32px] rounded'>
                <div className="text-[20px] text-[#333] font-bold">오늘의 학습 현황</div>

                <div className="bg-[#E2EDFF] pt-[16px] pl-[24px] rounded-lg">
                    {/* <div className="text-[14px] text-[#000] font-bold">{props.recentCardCreated.length}개의 지식 카드가 추가됨</div> */}
                    <div className="text-[14px] text-[#000] font-bold">0개의 지식 카드가 추가됨</div>
                    <ul className="list-disc text-[14px] text-[#666]">
                        {/* {Array.isArray(props.recentCardCreated) && props.recentCardCreated.map((data, idx) => (
                            <li key={idx} className="mb-2 cursor-pointer" onClick={()=>{props.navigate(`/threadview/${data.spaceId}`)}}>
                                {data.title}
                            </li>
                        ))} */}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Today_Content;