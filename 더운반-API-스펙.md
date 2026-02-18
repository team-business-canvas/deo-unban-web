# 더운반 API 스펙

Base URL: `https://public.api.recatch.cc`

---

## 사전 준비: FingerprintJS (visitor_id 생성)

리드 업데이트 API에서 사용하는 `visitor_id`는 **FingerprintJS**로 생성된 32자리 hex 문자열입니다.
폼 제출 전에 FingerprintJS를 초기화하여 `visitor_id`를 생성해야 합니다.

### 설치

```bash
npm install @fingerprintjs/fingerprintjs
```

### 사용법

```javascript
import FingerprintJS from '@fingerprintjs/fingerprintjs';

// FingerprintJS 초기화
const fp = await FingerprintJS.load();
const result = await fp.get();
const visitorId = result.visitorId;

console.log(visitorId); // 예: "9a5e462046c318fc70efaba15deb04a0" (32자리 hex)
```

> **참고**: `visitor_id`는 동일 브라우저/디바이스에서 항상 같은 값을 반환합니다.
> 폼 제출과 이후 업데이트 API 호출 시 동일한 `visitor_id`를 사용해야 리드가 정확히 매칭됩니다.

---

## 1. 폼 제출 API

운임 계산기 결과를 리캐치로 전송하여 리드를 생성합니다.

### Request

```
POST /public/form-submit/qwafzprnzq
Content-Type: application/json
```

### Request Body

```json
{
  "visitor_id": "9a5e462046c318fc70efaba15deb04a0",
  "form_answers": {
    "name": "홍길동",
    "email": "hong@example.com",
    "phone": "01012345678",
    "company": "(주)더운반",
    "department": "물류팀",
    "transport_type": "regular",
    "start_month": "2026-03",
    "origin": "서울시 강남구",
    "destination": "경기도 성남시",
    "vehicle_type": "cargo",
    "tonnage": "t5",
    "recommended_price": "350000",
    "estimated_annual_fare": "120000000",
    "current_annual_fare": "150000000",
    "marketing_consent": "true",
    "image_url": "https://example.com/image.png",
    "referral_source": "네이버 검색",
    "savings_status": "down"
  }
}
```

### Request Body 필드 설명

| Field        | Type   | Required | Description                                |
|--------------|--------|----------|--------------------------------------------|
| visitor_id   | string | Yes      | FingerprintJS로 생성한 visitor ID (32자리 hex) |
| form_answers | object | Yes      | 폼 응답 데이터                              |

### form_answers 필드 설명

| Key                   | Type   | Required | Description            | 허용값                                                                        |
|-----------------------|--------|----------|------------------------|----------------------------------------------------------------------------|
| name                  | string | Yes      | 담당자명               |                                                                            |
| email                 | string | Yes      | 이메일                 |                                                                            |
| phone                 | string | No       | 전화번호               |                                                                            |
| company               | string | No       | 회사명                 |                                                                            |
| department            | string | No       | 부서                   |                                                                            |
| transport_type        | string | No       | 운송 유형              | `regular`, `irregular`                                                     |
| start_month           | string | No       | 운송 희망 개시 월      | 자유 텍스트 (예: `2026-03`)                                                 |
| origin                | string | No       | 출발지                 | 자유 텍스트                                                                 |
| destination           | string | No       | 도착지                 | 자유 텍스트                                                                 |
| vehicle_type          | string | No       | 차량 종류              | `cargo`, `wing_body`, `top`, `wing_body_cargo`, `trailer`, `damas`, `labo` |
| tonnage               | string | No       | 톤 수                  | `t1`, `t1_4`, `t2_5`, `t3_5`, `t5`, `t5_axle`, `t11`, `t18`, `t25`        |
| recommended_price     | string | No       | 추천 단가              | 숫자 문자열                                                                 |
| estimated_annual_fare | string | No       | 더운반 예상 연간 운임  | 숫자 문자열                                                                 |
| current_annual_fare   | string | No       | 현재 연간 운임         | 숫자 문자열                                                                 |
| marketing_consent     | string | No       | 마케팅 수신 동의       | `true`, `false`                                                            |
| image_url             | string | No       | 이미지 링크            | URL                                                                        |
| referral_source       | string | No       | 유입경로               | 자유 텍스트                                                                 |
| savings_status        | string | No       | 절감 여부              | `up`, `down`                                                               |

> **참고**: `form_answers`의 모든 값은 **문자열**로 전송해야 합니다.

### Response

```
HTTP 204 No Content
```

### 예시

```bash
curl -X POST https://public.api.recatch.cc/public/form-submit/qwafzprnzq \
  -H "Content-Type: application/json" \
  -d '{
    "visitor_id": "9a5e462046c318fc70efaba15deb04a0",
    "form_answers": {
      "name": "홍길동",
      "email": "hong@example.com",
      "phone": "01012345678",
      "company": "(주)더운반",
      "department": "물류팀",
      "transport_type": "regular",
      "origin": "서울시",
      "destination": "성남시",
      "vehicle_type": "cargo",
      "tonnage": "t5",
      "recommended_price": "350000",
      "estimated_annual_fare": "120000000",
      "current_annual_fare": "150000000",
      "marketing_consent": "true",
      "savings_status": "down"
    }
  }' -v
```

---

## 2. 리드 필드 업데이트 API

폼 제출 이후 추가 데이터(현재 연간 운임 최종값, 절감 여부 최종값, 상담 여부)를 업데이트합니다.

### Request

```
PATCH /public/form-submit/{linkId}/{visitorId}
Content-Type: application/json
```

| Parameter | Type   | Required | Description                                |
|-----------|--------|----------|--------------------------------------------|
| linkId    | string | Yes      | 라우트 로직 Link ID (고정값: `qwafzprnzq`) |
| visitorId | string | Yes      | FingerprintJS로 생성한 visitor ID (폼 제출 시 사용한 것과 동일) |

### Request Body

```json
{
  "consultation": true,
  "current_annual_fare": 17000000,
  "savings_status": "down"
}
```

| Field               | Type    | Required | Description          | 허용값         |
|---------------------|---------|----------|----------------------|---------------|
| consultation        | boolean | Yes      | 상담 여부            | `true`        |
| current_annual_fare | number  | Yes      | 현재 연간 운임 (최종) | 숫자          |
| savings_status      | string  | Yes      | 절감 여부 (최종)      | `up`, `down`  |

> **변경사항**: 기존에는 상담 여부(consultation)가 서버에서 자동으로 설정되었으나, 이제 클라이언트에서 직접 전달해야 합니다.

### Response

```
HTTP 204 No Content
```

### 예시

```bash
curl -X PATCH "https://public.api.recatch.cc/public/form-submit/qwafzprnzq/9a5e462046c318fc70efaba15deb04a0" \
  -H "Content-Type: application/json" \
  -d '{
    "consultation": true,
    "current_annual_fare": 17000000,
    "savings_status": "down"
  }'
```

---

## 프론트엔드 테스트 방법

### 1단계: visitor_id 생성

FingerprintJS를 사용하여 visitor_id를 생성합니다.

```javascript
import FingerprintJS from '@fingerprintjs/fingerprintjs';

const fp = await FingerprintJS.load();
const result = await fp.get();
const visitorId = result.visitorId;

console.log('Visitor ID:', visitorId);
// 예: "9a5e462046c318fc70efaba15deb04a0"
```

### 2단계: 폼 제출 (이미지 생성 후 바로 호출)

생성한 `visitorId`를 포함하여 폼을 제출합니다.

```javascript
const response = await fetch('https://public.api.recatch.cc/public/form-submit/qwafzprnzq', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    visitor_id: visitorId,
    form_answers: {
      name: '테스트',
      email: 'test@example.com',
      phone: '01000000000',
      company: '테스트회사',
      transport_type: 'regular',
      vehicle_type: 'cargo',
      tonnage: 't5',
      origin: '서울',
      destination: '부산',
      recommended_price: '100000',
      estimated_annual_fare: '50000000',
      current_annual_fare: '60000000',
      savings_status: 'down',
      marketing_consent: 'true'
    }
  })
});

console.log('Status:', response.status);  // 204
```

### 3단계: 리드 업데이트 (견적 상담 버튼 클릭시 호출)

1단계에서 생성한 동일한 `visitorId`로 업데이트 API를 호출합니다.

```javascript
const updateResponse = await fetch(
  `https://public.api.recatch.cc/public/form-submit/qwafzprnzq/${visitorId}`,
  {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      consultation: true,
      current_annual_fare: 17000000,
      savings_status: 'down'
    })
  }
);

console.log('Update Status:', updateResponse.status);  // 204
```

### 확인 포인트

| 확인 항목                                    | 기대 결과                                |
|------------------------------------------|------------------------------------------|
| 폼 제출 응답 코드                               | `204 No Content`                         |
| 업데이트 응답 코드                               | `204 No Content`                         |
| 리캐치 CRM에서 리드 확인 (리드 페이지에서 폼 제출 테스트 뷰 확인) | 커스텀 필드에 업데이트된 값 반영           |

### 주의사항

- 폼 제출과 업데이트 API에서 **동일한 `visitorId`**를 사용해야 합니다.
- `visitorId`는 FingerprintJS가 브라우저/디바이스 기반으로 생성하므로, 동일 환경에서는 항상 같은 값입니다.
- 리드 생성이 비동기로 처리되므로, 폼 제출 직후 바로 업데이트를 호출해도 서버에서 자동으로 대기 후 처리합니다.
