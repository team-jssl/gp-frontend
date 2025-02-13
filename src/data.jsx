const forHilinkView_before = [
    {
        "hiLink_id": 0,
        name: 'hiLink1', highLights: ["hiLink1's highLight1", "hiLink1's highLight2", "hiLink1's highLight3"],
        aiSummary: "hiLink1's AI summary", userSummary: "hiLink1's User summary", folded: true
    },
    {
        hiLink_id: 1,
        name: 'hiLink2', highLights: ["hiLink2's highLight1", "hiLink2's highLight2", "hiLink2's highLight3"],
        aiSummary: "hiLink2's AI summary", userSummary: "hiLink2's User summary", folded: false
    },
    {
        hiLink_id: 2,
        name: 'hiLink3', highLights: ["hiLink3's highLight1", "hiLink3's highLight2", "hiLink3's highLight3"],
        aiSummary: "hiLink3's AI summary", userSummary: "hiLink3's User summary", folded: true
    }
]


const forHiLinkView =

{
    "memberId": "dayoung3702@naver.com",
    "threadId": 1,
    "spaceId": 1,
    "spaceName": "AWS",
    "threadNames": ["Thread1", "Thread2", "Thread3"],
    "chats": [
        {
            "chatId": 1,
            "chatDate": Date(2025,2,1),
            "chatContent": "s3의 비용 최적화 내용을 알려줘",
            "chatSource": ["repost.aws", "cabi.oopy"],
            "aiChat": "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"
        },
        {
            "chatId": 2,
            "chatDate": Date(2025,2,1),
            "chatContent": "s3의 비용 최적화 내용을 더 자세히 알려줘",
            "chatSource": ["repost.aws", "cabi.oopy"],
            "aiChat": "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"
        }
    ],
    "data": [{
        "threadId": 1,
        "hilinkId": 1,
        "hilinkName": "Amazon S3 비용 최적화 방법",
        "hilinkDate": Date(2024, 1, 7),
        "hilinkColor": "#FF66B2",
        "hilinkAiSummary": "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "hilinkUserSummary": "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "highlights": [
            {
                "startLength": 4,
                "lastLength": 20,
                "content": "스토리지 클래스 최적화"
            },
            {

                "startLength": 31,
                "lastLength": 40,
                "content": "수명 주기 관련"
            }
        ],
        "expanded": true
    },
    {
        "threadId": 2,
        "hilinkId": 2,
        "hilinkName": "Amazon S3 스토리지 클래스의 종류",
        "hilinkDate": Date(2025, 2, 2),
        "hilinkColor": "#28a745",
        "hilinkAiSummary": "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "hilinkUserSummary": "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "highlights": [
            {
                "startLength": 4,
                "lastLength": 20,
                "content": "스토리지 클래스 최적화"
            },
            {
                "startLength": 31,
                "lastLength": 40,
                "content": "수명 주기 관련"
            }
        ],
        "expanded": false
    },
    {
        "threadId": 3,
        "hilinkId": 3,
        "hilinkName": "S3 Intelligent-Tiering의 비용",
        "hilinkDate": Date(2025, 2, 3),
        "hilinkColor": "#33c3ff",
        "hilinkAiSummary": "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "hilinkUserSummary": "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "highlights": [
            {
                "startLength": 4,
                "lastLength": 20,
                "content": "스토리지 클래스 최적화"
            },
            {
                "startLength": 31,
                "lastLength": 40,
                "content": "수명 주기 관련"
            }
        ],
        "expanded": true
    }
    ]
}

const forSpaceLists = [
        {
            "spaceID": 1,
            "spaceName": "AWS",
            "spaceComment": "인터넷 통신망",
            "spaceClickDate": "2025-01-10"
        },
        {
            "spaceID": 2,
            "spaceName": "선형대수학",
            "spaceComment": "공간과 관련된 수학",
            "spaceClickDate": "2025-01-22"
        },
        {
            "spaceID": 3,
            "spaceName": "React",
            "spaceComment": "프론트 개발 툴",
            "spaceClickDate": "2025-01-18"
        }
    ]				


export { forHiLinkView, forSpaceLists };