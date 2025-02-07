


const forHiLinkView_before = [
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

const forHiLinkView = [
    {
        "threadId": 1,
        "hilinkId": 1,
        "hilinkName": "Amazon S3 비용 최적화 방법",
        "hilinkDate": Date(2024, 1, 7),
        "hilinkColor": "#000000",
        "hilinkAiSummary": "~~~~~~~~",
        "hilinkUserSummary": "~~~~~~~~",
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
        "folded" : true
    },
    {
        "threadId": 2,
        "hilinkId": 2,
        "hilinkName": "Amazon S3 스토리지 클래스의 종류",
        "hilinkDate": Date(2025, 2, 2),
        "hilinkColor": "#000001",
        "hilinkAiSummary": "~~~~~~~~",
        "hilinkUserSummary": "~~~~~~~~",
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
        "folded" : false
    },
    {
        "threadId": 3,
        "hilinkId": 3,
        "hilinkName": "S3 Intelligent-Tiering의 비용",
        "hilinkDate": Date(2025, 2, 3),
        "hilinkColor": "#000002",
        "hilinkAiSummary": "~~~~~~~~",
        "hilinkUserSummary": "~~~~~~~~",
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
        "folded" : true
    }
]

export { forHiLinkView ,  };