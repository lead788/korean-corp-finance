# korean-corp-finance — 기업 재무정보 조회 (Korean corporate financials lookup)

[![npm](https://img.shields.io/npm/v/korean-corp-finance.svg)](https://www.npmjs.com/package/korean-corp-finance) [![license](https://img.shields.io/npm/l/korean-corp-finance.svg)](LICENSE)

**법인등록번호로 기업 재무정보를 조회하는 Node.js 라이브러리.** Look up Korean corporate financial statements by corporate registration number.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-corp-finance
```

```js
const { lookupCorpFinance } = require('korean-corp-finance');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await lookupCorpFinance({ crno: 'sample-crno', bizYear: 'sample-bizYear' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-finance)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await lookupCorpFinance({ crno: 'sample-crno', bizYear: 'sample-bizYear' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `lookupCorpFinance()` | 기업 재무정보 조회 | 50P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `lookupCorpFinance(input, options?)` — 기업 재무정보 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `crno` | string | 선택 | 법인등록번호 13자리입니다. 하이픈(`110111-1234567`)을 넣어도 숫자만 남겨 처리합니다. 숫자가 13자리가 아니면 조회 전에 실패합니다. 예: `1100000000001` |
| `bizYear` | string | 선택 | 사업연도 4자리(`YYYY`)입니다. 1900년부터 내년까지 받습니다. 생략하면 가장 최근 연도를 자동으로 고릅니다. 예: `2024` |
| `type` | string | 선택 | 받을 재무제표입니다. 기본 `all`입니다. 아래 type 허용값 표의 값을 씁니다. |
| `scope` | string | 선택 | 연결·별도 구분입니다. 기본 `all`입니다. 아래 scope 허용값 표의 값을 씁니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**개인사업자도 되나요?**

법인(법인등록번호)이 대상입니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-biz-detail | [npm](https://www.npmjs.com/package/korean-biz-detail) | [GitHub](https://github.com/lead788/korean-biz-detail) |
| korean-venture-check | [npm](https://www.npmjs.com/package/korean-venture-check) | [GitHub](https://github.com/lead788/korean-venture-check) |

## 링크

- [개발가이드](https://apick.app/dev_guide/corp_finance?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-finance)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-finance)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
