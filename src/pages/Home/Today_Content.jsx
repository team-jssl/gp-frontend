function Today_Content(){
    return(
        <div className="w-96">
            <div className='bg-white flex flex-col gap-[20px] px-[28px] py-[32px] rounded'>
                <div className="text-[20px] text-[#333] font-bold">오늘의 학습 현황</div>
                
                <div className="bg-[#E2EDFF] pt-[16px] pl-[24px] rounded-lg">
                <div className="text-[14px] text-[#000] font-bold">4개의 지식 카드 추가됨</div>
                <ul className="list-disc text-[14px] text-[#666]">
                    <li>네트워크</li>
                    <li>딥러닝</li>
                </ul>
                </div>
            </div>
        </div>
    );
}

export default Today_Content;