import { useState, useRef, useEffect } from 'react'

function Card_Modal(props) {
  console.log(props);


  useEffect(() => {

    /*
        let cardModal = props.cardModal;
    
        cardModal.title = result.data.title;
        cardModal.aiSummary = result.data.aiSummary;
        cardModal.cardlinks = result.data.cardlinks;
    
        console.log(cardModal);
    */ // 이렇게 하면 얕은 복사된 변수라, 변화를 감지 못함.?

    /*const newCardModal = {
      title: result.data.title,
      aiSummary: result.data.aiSummary,
      cardlinks: result.data.cardlinks,
    };

    props.setCardModal(newCardModal);*/ // 무한루프 코드임.

    props.axiosInstance.get(`/cards/${props.cardId}`)
      .then((result) => {
        const newCardModal = {
          title: result.data.title,
          aiSummary: result.data.aiSummary,
          cardlinks: result.data.cardlinks,
        };
        props.setCardModal(newCardModal);
      })
      .catch((e) => {
        console.log(e);
      });
  }, [props.cardId, props.isCardModalOpen]); // cardId가 바뀔 때만 실행됨


  const CardDelete = (cardId) => {
    props.axiosInstance.delete(`/cards/${cardId}`)
      .then(
        props.setCards(props.cards.filter(card => card.cardId !== cardId))
      )
      .catch((e) => {
        console.log(e);
      });
  }


  const handleCardTitleChange = (e) => {
    props.setNewCardTitle(e.target.value);
  };

  // 제목 저장 핸들러
  const saveNewCardTitle = () => {

    props.axiosInstance.patch(`/cards/${props.cardId}`,
      {
        "title": props.newCardTitle
      }).then(() => {
        let copied = { ...props.cardModal }
        copied.title = props.newCardTitle
        props.setCardModal(copied)
        props.setIsCardTitleEditting(false)
      })
      .catch((e) => {
        console.log(e);
      });
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 " onClick={(event) => event.stopPropagation()}>
      <div className="relative w-[773px] h-[660px] p-[30px] bg-white rounded-2xl">

        <button
          onClick={() => {
            props.closeModal();
            props.axiosInstance.get(`/cards?spaceId=${props.space_id}`).then((result) => {
              //console.log(result.data);
              props.setCards(result.data);
            }).catch((e) => { console.log(e) });
          }}
          className="w-8 h-8 absolute top-7 right-5 flex items-center justify-center text-xl text-gray-500 hover:text-gray-800 font-bold bg-white rounded-full"
        >
          ×
        </button>

        <div className="h-[90%] w-full overflow-y-auto break-words">

          <div className="w-full bg-white rounded-lg flex-col ">


            {props.isCardTitleEditting ? (
              <input
                className="p-1 w-[90%] border border-gray-300 rounded-md"
                type="text"
                value={props.newCardTitle}
                onChange={handleCardTitleChange}
                onBlur={saveNewCardTitle}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    saveNewCardTitle();
                  }
                }}
                autoFocus
              />
            ) : (
              <div className="text-[20px] text-[#000] font-[700] mb-[20px] break-words whitespace-normal">
                {props.cardModal.title}
              </div>
            )}

            <div className="text-[20px] text-[#000] font-[700] mb-[20px] break-words whitespace-normal">
              {props.cardModal.aiSummary}
            </div>

            <ul className="list-disc text-[14px] text-[#000] font-[400] break-words whitespace-normal">
              {props.cardModal.cardlinks.map((link, idx) => (
                <li key={idx}>{link.content}</li>
              ))}
            </ul>

          </div>

        </div>

        <div className="flex justify-start">
          <div className="h-full w-1/2">
            <button onClick={() => { CardDelete(props.cardId); props.closeModal() }}> 카드 삭제 </button>

          </div>
          <div className="h-full w-1/2 flex justify-end">
            <button> 요약 재생성 </button>
            <button> 수정 </button>
            <button onClick={() => { props.setNewCardTitle(props.cardModal.title); props.setIsCardTitleEditting(true) }}>제목 수정</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card_Modal;