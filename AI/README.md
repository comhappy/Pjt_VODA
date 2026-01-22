# E105 보다 프로젝트 AI 저장소입니다.

## python 3.10
## Miniforge환경에서 빌드

## 가상환경 설정법

### 저장 yml파일 생성
```miniforge
conda env export --no-builds > environment.yml
```

### 생성(다운)
```miniforge
# 신규생성
conda env create -f environment.yml

# 기존에 있는 경우 업데이트
conda env update --file environment.yml --prune
```

## 서버 실행
```bash
#main.py가 있는 위치에서
uvicorn main:app --reload
```


# 폴더 구조
```
voda-rtc-server/
├── app/
│   ├── main.py          # 서버 엔트리 포인트 (FastAPI 인스턴스)
│   ├── api/             # 라우터 (엔드포인트 설정)
│   │   └── rtc_router.py # WebRTC Offer/Answer 처리
│   ├── services/        # 비즈니스 로직 (핵심 작업 수행)
│   │   ├── webrtc_handler.py # 1. WebRTC 수신 및 트랙 관리
│   │   ├── processor.py      # 2. 영상 프레임 전처리 (OpenCV)
│   │   └── ai_client.py      # 3, 4. RunPod API 통신 (외주 관리)
│   └── core/            # 설정 파일
│       └── config.py    # 환경 변수 및 API 키 관리
├── .env                 # API 키 등 보안 정보
└── requirements.txt     # 패키지 목록
```