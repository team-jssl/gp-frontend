import React from "react";
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Cards from "./Cards";

function Cards_Content() {
  const { space_id } = useParams();
  const axiosInstance = useSelector((state) => state.axiosInstance);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    axiosInstance
      .get(`/cards/by-space?spaceId=${space_id}`)
      .then((result) => {
        setCards(result.data);
        console.log(result.data);
      })
      .catch((e) => {
        console.log(e);
      }, [space_id]);

    //   테스트용 지식링크
    // axiosInstance
    //   .post(`/cards/dd6b4306-d11a-46f8-bb03-4cdac862b33e/cardlinks`, {
    //     chatId: null,
    //     content: "test1",
    //   })
    //   .then((result) => {
    //     console.log(result.data);
    //   })
    //   .catch((e) => {
    //     console.log(e);
    //   });
  }, [space_id]);

  const handleDeleteCard = (cardId) => {
    axiosInstance
      .delete(`/cards/${cardId}`)
      .then(() => {
        setCards((prevCards) =>
          prevCards.filter((card) => card.cardId !== cardId)
        );
      })
      .catch((e) => console.log(e));
  };

  const handleEditCard = (cardId, newTitle) => {
    const patchData = { title: newTitle };
    axiosInstance
      .patch(`/cards/${cardId}`, patchData)
      .then(() => {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.cardId === cardId ? { ...card, title: newTitle } : card
          )
        );
      })
      .catch((e) => console.log(e));
  };

  return (
    <div className="grid grid-rows-[1fr] h-full">
      <div className="h-full w-full overflow-auto">
        <div className="grid grid-cols-1 gap-3 px-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 h-full content-start">
          {cards.map((card, idx) => (
            <div key={idx} className="h-[250px]">
              <Cards
                card={card}
                cardlinks={card.cardlinks}
                handleDelete={handleDeleteCard}
                handleEdit={handleEditCard}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Cards_Content;
